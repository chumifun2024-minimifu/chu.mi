/**
 * 老犬照護日記 — 頁面互動、分類篩選與文章內頁渲染邏輯
 */
(function () {
  const articles = Array.isArray(window.DIARY_ARTICLES) ? window.DIARY_ARTICLES : [];

  const gridEl = document.getElementById('articles-grid');
  const countPillEl = document.getElementById('articles-count-pill');
  const navPills = document.querySelectorAll('.nav-pill');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');

  const modalEl = document.getElementById('article-modal');
  const modalContentEl = document.getElementById('modal-article-content');
  const modalCloseTopBtn = document.getElementById('modal-close-top');
  const modalCloseXBtn = document.getElementById('modal-close-x');
  const toastEl = document.getElementById('toast-banner');

  let activeCategory = 'all';
  let activeArticleId = null;
  let lastFocusedEl = null;
  let toastTimer = null;

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function renderPhotoPlaceholder(label, hint) {
    return `
      <div class="photo-placeholder-box">
        <div class="photo-placeholder-inner">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="#7A543E" stroke-width="1.4"/>
            <circle cx="8.5" cy="10" r="1.5" stroke="#7A543E" stroke-width="1.3"/>
            <path d="M5 17L10 12.5L13.5 15.5L16.5 13L19 16.5" stroke="#7A543E" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="photo-placeholder-tag">${escapeHtml(label || 'PHOTO PLACEHOLDER')}</span>
          <span class="photo-placeholder-hint">${escapeHtml(hint || '圖片預留框｜後續可於 articles.js 補上實拍圖')}</span>
        </div>
      </div>
    `;
  }

  function renderCoverVisual(article) {
    if (article.coverImageUrl && article.coverImageUrl.trim() !== '') {
      return `<img src="${escapeHtml(article.coverImageUrl)}" alt="${escapeHtml(article.title)}" loading="lazy">`;
    }
    return renderPhotoPlaceholder(
      article.placeholderLabel || 'PHOTO PLACEHOLDER',
      '圖片預留框｜後續可於 articles.js 填入照片路徑'
    );
  }

  function renderProductVisual(rec, altTitle) {
    if (rec.productImageUrl && rec.productImageUrl.trim() !== '') {
      return `<img src="${escapeHtml(rec.productImageUrl)}" alt="${escapeHtml(altTitle)}" loading="lazy">`;
    }
    return renderPhotoPlaceholder('PRODUCT PHOTO', '商品實拍預留框');
  }

  function renderRecommendationBox(rec) {
    if (!rec) return '';

    const recType = rec.type || (rec.productUrl ? 'dealer' : 'share');

    if (recType === 'dealer') {
      const productUrl = rec.productUrl || 'https://bits-things.minimifu.chatgpt.site/';
      const buttonText = rec.buttonText || '前往選物總店看看 ↗';
      return `
        <aside class="recommendation-box" aria-label="選物推薦">
          <span class="rec-badge">${escapeHtml(rec.badge || '經銷嚴選｜飼主好物推薦')}</span>
          <div class="rec-grid">
            <div class="rec-image-wrap">
              ${renderProductVisual(rec, rec.productName || '推薦好物')}
            </div>
            <div class="rec-details">
              <h3 class="rec-product-name">${escapeHtml(rec.productName || '')}</h3>
              <span class="rec-review-label">雙犬實測心得</span>
              <p class="rec-review-text">${escapeHtml(rec.review || '')}</p>
              <a href="${escapeHtml(productUrl)}" target="_blank" rel="noopener noreferrer" class="rec-cta-btn">
                ${escapeHtml(buttonText)}
              </a>
            </div>
          </div>
        </aside>
      `;
    }

    if (recType === 'pending') {
      return `
        <aside class="recommendation-box recommendation-box--note" aria-label="選品測試備註">
          <span class="rec-badge">${escapeHtml(rec.badge || '選品測試中｜敬請期待')}</span>
          <div class="rec-grid rec-grid--full">
            <div class="rec-details">
              <h3 class="rec-product-name">${escapeHtml(rec.productName || '')}</h3>
              <p class="rec-review-text">${escapeHtml(rec.review || '')}</p>
              <span class="rec-pending-note">選品嚴選測試中，敬請期待後續上架推薦</span>
            </div>
          </div>
        </aside>
      `;
    }

    return `
      <aside class="recommendation-box recommendation-box--note" aria-label="飼主實測分享備註">
        <span class="rec-badge">${escapeHtml(rec.badge || '純粹分享｜無販售')}</span>
        <div class="rec-grid rec-grid--full">
          <div class="rec-details">
            <h3 class="rec-product-name">${escapeHtml(rec.productName || '')}</h3>
            <p class="rec-review-text">${escapeHtml(rec.review || '')}</p>
            ${rec.noteText ? `<span class="rec-pending-note">${escapeHtml(rec.noteText)}</span>` : ''}
          </div>
        </div>
      </aside>
    `;
  }

  function getFilteredArticles() {
    if (activeCategory === 'all') {
      return articles;
    }
    return articles.filter((item) => item.category === activeCategory);
  }

  function syncCategoryButtons(category) {
    navPills.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    filterTabs.forEach((btn) => {
      const isMatch = btn.dataset.category === category;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
  }

  function renderArticlesGrid() {
    const filtered = getFilteredArticles();

    if (countPillEl) {
      const label = activeCategory === 'all' ? '全部專欄' : activeCategory;
      countPillEl.textContent = `${label} · 共 ${filtered.length} 篇`;
    }

    if (!gridEl) return;

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="article-card" style="grid-column: 1 / -1; text-align: center; cursor: default; padding: 36px;">
          <p style="margin: 0; color: var(--ink-muted);">此分類目前尚無文章，歡迎瀏覽其他照護專欄。</p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (article) => `
      <article class="article-card" tabindex="0" role="button" data-article-id="${escapeHtml(article.id)}" aria-label="閱讀文章：${escapeHtml(article.title)}">
        <div class="card-cover">
          ${renderCoverVisual(article)}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <div class="card-badge-group">
              <span class="card-category-tag">${escapeHtml(article.category)}</span>
              ${article.isDealerPick ? '<span class="card-dealer-tag">經銷嚴選</span>' : ''}
            </div>
            <time class="card-date" datetime="${escapeHtml(article.date.replace(/\./g, '-'))}">${escapeHtml(article.date)}</time>
          </div>
          <h3 class="card-title">${escapeHtml(article.title)}</h3>
          <p class="card-summary">${escapeHtml(article.summary)}</p>
          <div class="card-footer">
            <span class="card-read-time">${escapeHtml(article.readTime)}</span>
            <span class="card-read-link">閱讀全文 →</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function openArticleModal(articleId) {
    const index = articles.findIndex((item) => item.id === articleId);
    if (index === -1 || !modalEl || !modalContentEl) return;

    const article = articles[index];
    const prevArticle = index > 0 ? articles[index - 1] : null;
    const nextArticle = index < articles.length - 1 ? articles[index + 1] : null;

    activeArticleId = article.id;
    lastFocusedEl = document.activeElement;

    modalContentEl.innerHTML = `
      <div class="modal-article-meta">
        <span class="card-category-tag">${escapeHtml(article.category)}</span>
        ${article.isDealerPick ? '<span class="card-dealer-tag">經銷嚴選</span>' : ''}
        <time class="card-date" datetime="${escapeHtml(article.date.replace(/\./g, '-'))}">${escapeHtml(article.date)}</time>
        <span class="card-read-time">${escapeHtml(article.readTime)}</span>
      </div>

      <h2 class="modal-article-title" id="modal-article-title">${escapeHtml(article.title)}</h2>

      <div class="modal-cover-box">
        ${renderCoverVisual(article)}
      </div>

      <div class="article-prose">
        ${article.content}
      </div>

      ${renderRecommendationBox(article.recommendation)}

      <div class="modal-nav-footer">
        <button type="button" class="modal-switch-btn" data-switch-id="${prevArticle ? escapeHtml(prevArticle.id) : ''}" ${prevArticle ? '' : 'disabled'}>
          ← 上一篇${prevArticle ? `：${escapeHtml(prevArticle.title)}` : ''}
        </button>
        <button type="button" class="modal-switch-btn" data-switch-id="${nextArticle ? escapeHtml(nextArticle.id) : ''}" ${nextArticle ? '' : 'disabled'}>
          下一篇${nextArticle ? `：${escapeHtml(nextArticle.title)}` : ''} →
        </button>
      </div>
    `;

    modalEl.hidden = false;
    modalEl.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    if (window.location.hash !== `#article=${article.id}`) {
      history.replaceState(null, '', `#article=${article.id}`);
    }

    if (modalCloseXBtn) {
      modalCloseXBtn.focus();
    }
  }

  function closeArticleModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    activeArticleId = null;

    if (window.location.hash.startsWith('#article=')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function handleCategorySelect(category, shouldScroll) {
    activeCategory = category;
    syncCategoryButtons(category);
    renderArticlesGrid();

    if (mainNav && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    }

    if (shouldScroll) {
      const section = document.getElementById('articles-section');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  navPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      handleCategorySelect(btn.dataset.category, true);
    });
  });

  filterTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      handleCategorySelect(btn.dataset.category, false);
    });
  });

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  if (gridEl) {
    gridEl.addEventListener('click', (event) => {
      const card = event.target.closest('.article-card[data-article-id]');
      if (!card) return;
      openArticleModal(card.dataset.articleId);
    });

    gridEl.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('.article-card[data-article-id]');
      if (!card) return;
      event.preventDefault();
      openArticleModal(card.dataset.articleId);
    });
  }

  if (modalEl) {
    modalEl.addEventListener('click', (event) => {
      if (event.target === modalEl) {
        closeArticleModal();
        return;
      }
      const switchBtn = event.target.closest('[data-switch-id]');
      if (switchBtn && switchBtn.dataset.switchId) {
        openArticleModal(switchBtn.dataset.switchId);
      }
    });
  }

  if (modalCloseTopBtn) {
    modalCloseTopBtn.addEventListener('click', closeArticleModal);
  }
  if (modalCloseXBtn) {
    modalCloseXBtn.addEventListener('click', closeArticleModal);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeArticleId) {
      closeArticleModal();
    }
  });

  const lineBtn = document.querySelector('[data-copy-id]');
  if (lineBtn) {
    lineBtn.addEventListener('click', () => {
      const lineId = lineBtn.dataset.copyId;
      if (navigator.clipboard && lineId) {
        navigator.clipboard.writeText(lineId).then(
          () => showToast(`已為您開啟官方 LINE，並複製 ID：${lineId}`),
          () => {}
        );
      }
    });
  }

  // 初次渲染
  renderArticlesGrid();

  // 若網址帶有 #article=... 則自動展開對應文章
  if (window.location.hash.startsWith('#article=')) {
    const targetId = window.location.hash.replace('#article=', '');
    if (targetId) {
      openArticleModal(targetId);
    }
  }
})();
