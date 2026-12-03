/**
 * 老犬照護日記 — 頁面互動、分類篩選與文章內頁渲染邏輯
 */
(function () {
  const articles = Array.isArray(window.DIARY_ARTICLES) ? window.DIARY_ARTICLES : [];

  const gridEl = document.getElementById('articles-grid');
  const countPillEl = document.getElementById('articles-count-pill');
  const navPills = document.querySelectorAll('.nav-pill');
  const filterStickers = document.querySelectorAll('.filter-sticker');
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

  function renderCoverVisual(article) {
    if (article.coverImageUrl && article.coverImageUrl.trim() !== '') {
      return `<img src="${escapeHtml(article.coverImageUrl)}" alt="${escapeHtml(article.title)}" loading="lazy">`;
    }
    return article.coverSvg || '';
  }

  function renderProductVisual(rec, altTitle) {
    if (rec.productImageUrl && rec.productImageUrl.trim() !== '') {
      return `<img src="${escapeHtml(rec.productImageUrl)}" alt="${escapeHtml(altTitle)}" loading="lazy">`;
    }
    return rec.productSvg || '';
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
    filterStickers.forEach((btn) => {
      const isMatch = btn.dataset.category === category;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
  }

  function renderArticlesGrid() {
    const filtered = getFilteredArticles();

    if (countPillEl) {
      const label = activeCategory === 'all' ? '全部日記' : activeCategory;
      countPillEl.textContent = `${label} · 共 ${filtered.length} 篇`;
    }

    if (!gridEl) return;

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="article-card" style="grid-column: 1 / -1; text-align: center; cursor: default;">
          <p style="margin: 12px 0; color: var(--ink-muted);">這個分類目前還沒有文章喔，先看看其他照護筆記吧 🐾</p>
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
        <div class="card-meta">
          <span class="card-category-sticker">
            <span aria-hidden="true">🏷️</span>
            ${escapeHtml(article.category)}
          </span>
          <time class="card-date" datetime="${escapeHtml(article.date.replace(/\./g, '-'))}">${escapeHtml(article.date)}</time>
        </div>
        <h3 class="card-title">${escapeHtml(article.title)}</h3>
        <p class="card-summary">${escapeHtml(article.summary)}</p>
        <div class="card-footer">
          <span class="card-read-time">📖 ${escapeHtml(article.readTime)}</span>
          <span class="card-read-btn">閱讀完整日記 →</span>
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

    const rec = article.recommendation || {};
    const productUrl = rec.productUrl || 'https://bits-things.minimifu.chatgpt.site/';
    const buttonText = rec.buttonText || '前往選物總店看看 ↗';

    modalContentEl.innerHTML = `
      <div class="modal-article-meta">
        <span class="card-category-sticker">🏷️ ${escapeHtml(article.category)}</span>
        <time class="card-date" datetime="${escapeHtml(article.date.replace(/\./g, '-'))}">${escapeHtml(article.date)}</time>
        <span class="card-read-time">📖 ${escapeHtml(article.readTime)}</span>
      </div>

      <h2 class="modal-article-title" id="modal-article-title">${escapeHtml(article.title)}</h2>

      <div class="modal-cover-box">
        ${renderCoverVisual(article)}
      </div>

      <div class="article-prose">
        ${article.content}
      </div>

      <!-- 飼主私心好物推薦框 -->
      <aside class="recommendation-box" aria-label="飼主私心好物推薦">
        <span class="rec-badge">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 20C12 20 4 14.5 4 8.8C4 6 6.2 4 8.8 4C10.4 4 11.5 4.8 12 6C12.5 4.8 13.6 4 15.2 4C17.8 4 20 6 20 8.8C20 14.5 12 20 12 20Z" fill="#E8985E"/>
          </svg>
          飼主私心好物推薦框
        </span>

        <div class="rec-grid">
          <div class="rec-image-wrap">
            ${renderProductVisual(rec, rec.productName || '推薦好物')}
          </div>

          <div class="rec-details">
            <h3 class="rec-product-name">${escapeHtml(rec.productName || '')}</h3>
            <span class="rec-review-label">✍️ 我的真實使用心得</span>
            <p class="rec-review-text">${escapeHtml(rec.review || '')}</p>
            <a href="${escapeHtml(productUrl)}" target="_blank" rel="noopener noreferrer" class="rec-cta-btn">
              ${escapeHtml(buttonText)}
            </a>
          </div>
        </div>
      </aside>

      <div class="modal-nav-footer">
        <button type="button" class="modal-switch-btn" data-switch-id="${prevArticle ? escapeHtml(prevArticle.id) : ''}" ${prevArticle ? '' : 'disabled'}>
          ← 上一篇日記
        </button>
        <button type="button" class="modal-switch-btn" data-switch-id="${nextArticle ? escapeHtml(nextArticle.id) : ''}" ${nextArticle ? '' : 'disabled'}>
          下一篇日記 →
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

  filterStickers.forEach((btn) => {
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
