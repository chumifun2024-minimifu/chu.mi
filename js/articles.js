/**
 * ============================================================================
 * 老犬照護日記 — 文章與推薦好物資料檔
 * ============================================================================
 * 【日後替換圖片與單一商品連結說明】
 * 1. 更換文章封面圖：
 *    將對應文章的 `coverImageUrl` 從 "" 改成圖片路徑或網址（例如 "images/article-1.jpg"），
 *    網頁就會自動顯示您的真實照片，取代預設的手繪風插畫。
 *
 * 2. 更換「飼主私心好物推薦框」商品圖片與商品網址：
 *    - `productImageUrl`：填入商品照片路徑或網址即可取代手繪商品圖。
 *    - `productUrl`：目前預設為總店網址 'https://bits-things.minimifu.chatgpt.site/'，
 *      日後可直接改成單一商品頁網址（例如 'https://bits-things.minimifu.chatgpt.site/products/paw-pad'）。
 * ============================================================================
 */

window.DIARY_ARTICLES = [
  {
    id: 'non-slip-home-setup',
    title: '老狗地板打滑怎麼辦？防滑腳貼與居家動線改造心得',
    category: '居家防滑與保暖',
    date: '2026.11.18',
    readTime: '約 4 分鐘閱讀',
    summary:
      '後腳突然像劈腿一樣滑開，其實不是狗狗偷懶，而是肌肉流失加上磁磚太滑。分享我家把「打滑熱區」變成安心步道的實測順序，與防滑腳貼怎麼貼才不咬毛！',
    coverImageUrl: '',
    coverSvg: `
      <svg viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="居家防滑地板與腳掌貼插畫">
        <rect width="480" height="270" fill="#FDF5EA"/>
        <!-- 溫暖木地板線條 -->
        <path d="M0 195H480M0 232H480" stroke="#E8D2BA" stroke-width="2"/>
        <path d="M90 195V232M240 195V232M380 195V232M160 232V270M310 232V270" stroke="#E8D2BA" stroke-width="1.8"/>
        <!-- 圓弧防滑地墊 -->
        <ellipse cx="240" cy="202" rx="165" ry="42" fill="#F6D8B8" stroke="#8C5A3C" stroke-width="2.5"/>
        <ellipse cx="240" cy="200" rx="144" ry="30" fill="#FFFDF8" stroke="#E8985E" stroke-width="2" stroke-dasharray="6 6"/>
        <!-- 可愛站立小老狗背面與側身 -->
        <path d="M170 155C170 120 202 104 242 108C276 112 292 134 292 162L292 192C292 199 282 200 280 192L278 172H194L190 194C188 201 178 201 176 193L170 155Z" fill="#F0C69B" stroke="#8C5A3C" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- 尾巴 -->
        <path d="M290 138C310 128 322 114 316 102C312 94 300 98 302 110" stroke="#8C5A3C" stroke-width="2.5" stroke-linecap="round"/>
        <!-- 頭部 -->
        <circle cx="164" cy="116" r="32" fill="#F2C89E" stroke="#8C5A3C" stroke-width="2.5"/>
        <path d="M142 96C134 74 146 66 158 84" fill="#D99B66" stroke="#8C5A3C" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M180 88C190 68 202 74 194 96" fill="#D99B66" stroke="#8C5A3C" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- 白臉頰與微笑 -->
        <ellipse cx="152" cy="124" rx="16" ry="12" fill="#FFFDF9"/>
        <circle cx="149" cy="112" r="2.6" fill="#8C5A3C"/>
        <circle cx="171" cy="112" r="2.6" fill="#8C5A3C"/>
        <ellipse cx="144" cy="122" rx="4.5" ry="3.2" fill="#8C5A3C"/>
        <path d="M148 128C152 132 158 131 160 127" stroke="#8C5A3C" stroke-width="2" stroke-linecap="round"/>
        <!-- 腳底貼示範放大氣泡 -->
        <circle cx="372" cy="96" r="52" fill="#FFFDF9" stroke="#8C5A3C" stroke-width="2.4"/>
        <path d="M322 122L302 146" stroke="#8C5A3C" stroke-width="2" stroke-dasharray="4 4"/>
        <ellipse cx="372" cy="106" rx="18" ry="15" fill="#E8985E" opacity="0.35" stroke="#8C5A3C" stroke-width="2"/>
        <circle cx="352" cy="83" r="6" fill="#E8985E" opacity="0.45" stroke="#8C5A3C" stroke-width="1.8"/>
        <circle cx="366" cy="74" r="6" fill="#E8985E" opacity="0.45" stroke="#8C5A3C" stroke-width="1.8"/>
        <circle cx="381" cy="74" r="6" fill="#E8985E" opacity="0.45" stroke="#8C5A3C" stroke-width="1.8"/>
        <circle cx="394" cy="84" r="6" fill="#E8985E" opacity="0.45" stroke="#8C5A3C" stroke-width="1.8"/>
        <!-- 愛心點綴 -->
        <path d="M90 78C90 78 78 70 78 62C78 58 81 55 85 55C87.5 55 89 56.5 90 58C91 56.5 92.5 55 95 55C99 55 102 58 102 62C102 70 90 78 90 78Z" fill="#E8985E"/>
      </svg>
    `,
    content: `
      <p>
        大概從家裡老寶貝 11 歲那年秋天開始，我第一次注意到他站起來時後腳會微微發抖。剛開始以為只是睡麻了，直到某天晚上他想走去喝水，在拋光石英磚上突然像「劈腿」一樣往兩側滑開，抬起頭用有點慌張的眼神看我，那一刻真的好心疼。
      </p>
      <p>
        獸醫提醒我，老犬後肢肌力下降之後，每次在光滑地板打滑，都會對髖關節、膝蓋與腰椎造成二次拉傷；久了甚至會讓狗狗因為「害怕站起來」而不敢走去喝水或上廁所。
      </p>

      <h3>先做「動線健檢」，不用一次鋪滿整間屋子</h3>
      <p>
        一開始我也曾想過把客廳全部鋪滿巧拼，但實際住起來才發現縫隙卡毛又難清潔。後來我改用<strong>「熱區鋪墊＋局部腳底防滑」</strong>的雙軌策略，效果反而更穩定也更好維持：
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">📝 我家優先改造的 3 個黃金動線</p>
        <ul class="article-tip-list">
          <li><strong>睡窩起身處：</strong>睡醒關節最僵硬，床邊 1 公尺內一定要有踩得穩的止滑地墊。</li>
          <li><strong>飯碗與水碗下方：</strong>低頭吃飯時重心往前、後腳需要出力支撐，放一塊防潑水止滑墊差很多。</li>
          <li><strong>走廊轉彎處與門檻：</strong>轉彎最容易側滑，用條狀止滑墊串成「安心步道」。</li>
        </ul>
      </div>

      <h3>防滑腳貼怎麼選、怎麼貼才不咬毛？</h3>
      <p>
        地墊能照顧到室內主要路徑，但走出門搭電梯、去醫院看診的亮面磁磚還是很滑。這時候<strong>「低敏矽膠防滑腳貼」</strong>就是很好的輔助！
      </p>
      <p>
        貼之前有兩個小秘訣：第一，一定要先把腳底多餘的雜毛修剪乾淨，再用乾布擦掉腳掌油脂，這樣貼片才會服貼在肉墊上、不會扯到毛髮；第二，建議從「兩隻後腳」開始貼起，讓狗狗先適應腳底踏實的感覺。現在每次看到他能穩穩走到玄關迎接我，就覺得這一點小改變太值得了。
      </p>
    `,
    recommendation: {
      productName: '低敏透氣老犬止滑腳貼（48片裝／溫和醫用背膠）',
      productImageUrl: '',
      productSvg: `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="24" width="144" height="132" rx="22" fill="#FFF7EC" stroke="#8C5A3C" stroke-width="2.5"/>
          <circle cx="90" cy="96" r="46" fill="#FDEBD7" stroke="#E8985E" stroke-width="2" stroke-dasharray="5 5"/>
          <ellipse cx="90" cy="108" rx="21" ry="17" fill="#E8985E" stroke="#8C5A3C" stroke-width="2.4"/>
          <circle cx="66" cy="82" r="7.5" fill="#E8985E" stroke="#8C5A3C" stroke-width="2.2"/>
          <circle cx="82" cy="70" r="7.5" fill="#E8985E" stroke="#8C5A3C" stroke-width="2.2"/>
          <circle cx="99" cy="70" r="7.5" fill="#E8985E" stroke="#8C5A3C" stroke-width="2.2"/>
          <circle cx="114" cy="82" r="7.5" fill="#E8985E" stroke="#8C5A3C" stroke-width="2.2"/>
          <path d="M82 108H98M90 100V116" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `,
      review:
        '我最在意撕下來會不會黏痛肉墊！這款背膠撕除時溫和不殘膠，矽膠顆粒抓地力很夠，貼在後腳肉墊上大約可撐 4～5 天。去醫院滑溜溜的地板也能走得很穩。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'winter-heating-pad-guide',
    title: '冬天半夜不再發抖！寵物電熱毯與近紅外線熱敷墊挑選指南',
    category: '居家防滑與保暖',
    date: '2026.11.25',
    readTime: '約 5 分鐘閱讀',
    summary:
      '老狗體溫調節能力變弱，冷氣團一來常在半夜縮成一團發抖、關節僵硬。這篇整理了電熱毯與遠／近紅外線熱敷墊的溫差重點、防低溫燙傷安全守則！',
    coverImageUrl: '',
    coverSvg: `
      <svg viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="老狗在暖呼呼電熱毯上安心熟睡插畫">
        <rect width="480" height="270" fill="#FDF3E7"/>
        <!-- 夜晚窗外月亮星星 -->
        <rect x="44" y="34" width="94" height="94" rx="16" fill="#4A3224" opacity="0.1" stroke="#8C5A3C" stroke-width="2"/>
        <path d="M84 58C74 62 72 78 82 86C90 92 102 90 106 82C94 84 82 74 84 58Z" fill="#E8985E"/>
        <circle cx="112" cy="60" r="2.5" fill="#8C5A3C"/>
        <circle cx="68" cy="96" r="2" fill="#8C5A3C"/>
        <!-- 溫暖熱氣波紋 -->
        <path d="M180 72C186 62 174 52 180 42" stroke="#E8985E" stroke-width="3" stroke-linecap="round"/>
        <path d="M235 64C241 54 229 44 235 34" stroke="#E8985E" stroke-width="3" stroke-linecap="round"/>
        <path d="M290 72C296 62 284 52 290 42" stroke="#E8985E" stroke-width="3" stroke-linecap="round"/>
        <!-- 電熱墊本體 -->
        <rect x="115" y="168" width="275" height="66" rx="28" fill="#E8985E" opacity="0.88" stroke="#8C5A3C" stroke-width="2.6"/>
        <rect x="132" y="176" width="241" height="46" rx="20" fill="#FFF7EB" stroke="#8C5A3C" stroke-width="2" stroke-dasharray="6 5"/>
        <!-- 溫控器線 -->
        <path d="M390 202C418 202 426 226 446 226" stroke="#8C5A3C" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="406" y="182" width="32" height="22" rx="7" fill="#FFFDF9" stroke="#8C5A3C" stroke-width="2"/>
        <circle cx="422" cy="193" r="4" fill="#E8985E"/>
        <!-- 熟睡捲起來的老狗狗 -->
        <ellipse cx="250" cy="158" rx="84" ry="42" fill="#F2C89E" stroke="#8C5A3C" stroke-width="2.6"/>
        <circle cx="195" cy="144" r="30" fill="#F5D3AE" stroke="#8C5A3C" stroke-width="2.6"/>
        <!-- 垂耳 -->
        <path d="M174 128C164 140 166 158 176 160C184 162 188 148 186 136" fill="#D99B66" stroke="#8C5A3C" stroke-width="2.3"/>
        <!-- 熟睡閉眼與Zzz -->
        <path d="M188 143C192 147 199 147 203 143" stroke="#8C5A3C" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="182" cy="152" rx="4" ry="3" fill="#8C5A3C"/>
        <path d="M214 110H225L214 122H226" stroke="#8C5A3C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M232 95H240L232 104H241" stroke="#8C5A3C" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    content: `
      <p>
        以前年輕的時候，我家狗狗冬天總是喜歡趴在磁磚上散熱；但過了 12 歲之後，某天凌晨三點我起床上廁所，摸到他的耳朵跟肉墊冰冰涼涼的，身體還一抽一抽地微微發抖，才驚覺老犬的新陳代謝與末梢循環已經跟以前不一樣了。
      </p>
      <p>
        保暖做好了，不只是睡得安穩，對老犬晨起的關節僵硬、甚至腸胃舒適度都有很大的幫助。但市面上寵物電熱毯跟熱敷墊百百種，到底該怎麼挑才不會燙傷、又能暖到深處？
      </p>

      <h3>一般電熱毯 vs. 近紅外線溫敷墊的差別</h3>
      <p>
        <strong>傳統電熱毯</strong>主要是靠電熱絲加熱表布，表面很快就暖呼呼的，適合舖在睡窩裡當作全身恆溫保暖；而<strong>近紅外線熱敷墊</strong>則多了一層溫和滲透的熱傳導特性，很適合在冬天幫老狗局部熱敷後腰與髖關節，舒緩緊繃肌肉。
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">🛡️ 老犬用加熱墊必看的 4 個安全守則</p>
        <ul class="article-tip-list">
          <li><strong>恆溫與定時不可少：</strong>優先選「38°C～42°C 低溫段」＋「自動斷電定時」，避免睡沉後低溫燙傷。</li>
          <li><strong>一定要留「退熱區」：</strong>墊子只放睡床的 2/3 面積，狗狗覺得熱時能自己翻身挪到旁邊涼一點的地方。</li>
          <li><strong>防咬電線管與防水內層：</strong>老狗偶爾漏尿或舔拭，有防潑水可拆洗外罩才安全好清理。</li>
          <li><strong>鋪一層薄棉布：</strong>不要讓肚子皮膚直接貼著發熱面一整晚，多一層薄純棉毯最舒服。</li>
        </ul>
      </div>

      <h3>我的深夜暖窩小儀式</h3>
      <p>
        現在每天睡前，我會先開中溫預熱 15 分鐘，等他進去窩著之後再轉成 38°C 微溫定時 4 小時，外面再蓋一條輕柔的小被子。每次看他把下巴擱在暖暖的墊子上發出滿足的嘆氣聲，整個房間都跟著療癒起來。
      </p>
    `,
    recommendation: {
      productName: '安心恆溫防潑水寵物熱敷暖墊（含定時溫控／可拆洗羊羔絨套）',
      productImageUrl: '',
      productSvg: `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="24" width="144" height="132" rx="22" fill="#FFF7EC" stroke="#8C5A3C" stroke-width="2.5"/>
          <rect x="34" y="72" width="112" height="58" rx="18" fill="#E8985E" stroke="#8C5A3C" stroke-width="2.4"/>
          <rect x="44" y="80" width="92" height="42" rx="12" fill="#FFFDF9" stroke="#8C5A3C" stroke-width="1.8" stroke-dasharray="4 4"/>
          <path d="M68 58C72 50 64 44 68 36" stroke="#E8985E" stroke-width="3" stroke-linecap="round"/>
          <path d="M90 54C94 46 86 40 90 32" stroke="#E8985E" stroke-width="3" stroke-linecap="round"/>
          <path d="M112 58C116 50 108 44 112 36" stroke="#E8985E" stroke-width="3" stroke-linecap="round"/>
          <text x="90" y="106" text-anchor="middle" font-size="14" font-weight="bold" fill="#8C5A3C">38°C 暖呼呼</text>
        </svg>
      `,
      review:
        '這塊最棒的是有 6 段溫控跟 2/4/8 小時定時，外層絨毛套摸起來像雲朵一樣柔軟，內裡防水不怕老狗半夜漏尿。電線還有不鏽鋼防咬保護，睡過夜完全安心。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'nosework-dementia-prevention',
    title: '預防老犬失智！每天 15 分鐘嗅聞玩具陪玩日記',
    category: '嗅聞與防失智',
    date: '2026.12.01',
    readTime: '約 4 分鐘閱讀',
    summary:
      '視力與聽力慢慢退化時，「鼻子」往往是老犬最後依然敏銳的感官！分享我們每天晚餐後的 15 分鐘嗅聞小遊戲，怎麼讓大腦保持活力又睡得更香甜。',
    coverImageUrl: '',
    coverSvg: `
      <svg viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="老狗開心玩嗅聞墊尋找零食插畫">
        <rect width="480" height="270" fill="#FDF6EC"/>
        <!-- 花朵形狀嗅聞墊 -->
        <path d="M180 186C198 152 248 144 294 152C334 158 368 180 374 206C380 228 336 242 276 240C214 238 168 214 180 186Z" fill="#F4C08E" stroke="#8C5A3C" stroke-width="2.5"/>
        <!-- 布條皺褶裝飾 -->
        <path d="M214 188C222 172 242 172 250 188" fill="#FFF8EE" stroke="#8C5A3C" stroke-width="2" stroke-linecap="round"/>
        <path d="M254 196C264 176 286 176 294 196" fill="#E8985E" opacity="0.85" stroke="#8C5A3C" stroke-width="2" stroke-linecap="round"/>
        <path d="M296 188C306 172 326 174 334 190" fill="#FFF8EE" stroke="#8C5A3C" stroke-width="2" stroke-linecap="round"/>
        <path d="M236 212C246 196 266 196 274 212" fill="#FFF8EE" stroke="#8C5A3C" stroke-width="2" stroke-linecap="round"/>
        <!-- 藏在裡面的小肉乾 -->
        <circle cx="274" cy="186" r="6" fill="#8C5A3C"/>
        <circle cx="316" cy="184" r="5" fill="#8C5A3C"/>
        <!-- 專注低頭嗅聞的狗狗 -->
        <path d="M92 178C92 140 124 124 158 130C188 136 202 158 198 194L194 212H110L92 178Z" fill="#F0C69B" stroke="#8C5A3C" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="182" cy="146" r="30" fill="#F2C89E" stroke="#8C5A3C" stroke-width="2.5"/>
        <path d="M168 124C160 104 176 100 184 120" fill="#D99B66" stroke="#8C5A3C" stroke-width="2.3"/>
        <ellipse cx="206" cy="156" rx="14" ry="10" fill="#FFFDF9"/>
        <circle cx="216" cy="155" r="4.5" fill="#8C5A3C"/>
        <path d="M182 142C186 138 192 138 195 142" stroke="#8C5A3C" stroke-width="2.2" stroke-linecap="round"/>
        <!-- 嗅聞氣味波浪線 -->
        <path d="M226 156C236 150 242 162 252 156" stroke="#E8985E" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M230 168C240 162 246 174 256 168" stroke="#E8985E" stroke-width="2.4" stroke-linecap="round"/>
        <!-- 快樂音符 / 星星 -->
        <path d="M138 82L142 90L150 94L142 98L138 106L134 98L126 94L134 90L138 82Z" fill="#E8985E"/>
        <circle cx="348" cy="108" r="14" fill="#FDEBD7" stroke="#8C5A3C" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="348" y="113" text-anchor="middle" font-size="13" font-weight="bold" fill="#8C5A3C">15m</text>
      </svg>
    `,
    content: `
      <p>
        很多飼主跟我一樣，一開始聽到「犬類認知障礙（老犬失智）」都會有點緊張，尤其看到狗狗偶爾在角落發呆、或是日夜顛倒半夜嗚咽時，心裡總會慌一下。
      </p>
      <p>
        後來我發現，其實老狗只是活動量變少了、外界刺激不夠，大腦才容易「提早打瞌睡」。當散步沒辦法像年輕時一次走一小時，<strong>「嗅聞」就是成本最低、也最不傷關節的大腦體操！</strong>
      </p>

      <h3>為什麼嗅聞 15 分鐘，能讓老狗大腦重新亮起來？</h3>
      <p>
        狗狗大腦中負責處理氣味的區域比例非常大，專注聞味道、用鼻子和前腳翻找零食時，需要同時動用判斷力、記憶力與專注力。研究與實務經驗都顯示，15 分鐘專注的嗅聞消耗的精神能量，幾乎抵得上散步半小時，而且完全不會增加膝蓋負擔。
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">🌸 陪老犬玩嗅聞的溫柔三步驟</p>
        <ul class="article-tip-list">
          <li><strong>難度從「一眼看得到」開始：</strong>老犬如果找太久會挫折放棄，前幾天先把零食放在最表層，讓牠立刻有成就感！</li>
          <li><strong>選擇柔和刷毛布料：</strong>挑不刮鼻子、可丟洗衣機的搖粒絨嗅聞墊或立體布偶，保護老犬敏感的鼻頭。</li>
          <li><strong>控制在 10～15 分鐘：</strong>在牠還意猶未盡時就收起來並給予溫柔摸摸，留住「好好玩」的記憶。</li>
        </ul>
      </div>

      <h3>晚飯後的小小親子時間</h3>
      <p>
        現在每天晚上八點，只要我拿出那個向日葵造型的嗅聞墊，他原本垂垂的耳朵就會立刻豎起來，開心地搖著尾巴等我藏好凍乾。玩完喝點溫水，沒多久就安心去睡覺，半夜起來焦慮繞圈的次數也真的少了好多。
      </p>
    `,
    recommendation: {
      productName: '可機洗柔感立體向日葵嗅聞墊（老犬低挫折入門款）',
      productImageUrl: '',
      productSvg: `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="24" width="144" height="132" rx="22" fill="#FFF7EC" stroke="#8C5A3C" stroke-width="2.5"/>
          <circle cx="90" cy="90" r="44" fill="#FDEBD7" stroke="#8C5A3C" stroke-width="2.2"/>
          <circle cx="90" cy="54" r="14" fill="#E8985E" opacity="0.85" stroke="#8C5A3C" stroke-width="2"/>
          <circle cx="122" cy="72" r="14" fill="#F4B28C" stroke="#8C5A3C" stroke-width="2"/>
          <circle cx="122" cy="108" r="14" fill="#E8985E" opacity="0.85" stroke="#8C5A3C" stroke-width="2"/>
          <circle cx="90" cy="126" r="14" fill="#F4B28C" stroke="#8C5A3C" stroke-width="2"/>
          <circle cx="58" cy="108" r="14" fill="#E8985E" opacity="0.85" stroke="#8C5A3C" stroke-width="2"/>
          <circle cx="58" cy="72" r="14" fill="#F4B28C" stroke="#8C5A3C" stroke-width="2"/>
          <circle cx="90" cy="90" r="22" fill="#8C5A3C"/>
          <circle cx="84" cy="86" r="3" fill="#FFFDF9"/>
          <circle cx="97" cy="94" r="3" fill="#FFFDF9"/>
        </svg>
      `,
      review:
        '布料非常軟、完全不會磨傷鼻樑，底部有防滑點設計，老狗用鼻子推的時候墊子不會一直滑走！不同花瓣藏食深度不同，從入門到進階都能慢慢調整。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'adult-dog-safe-chew-toys',
    title: '從成犬開始存老本：耐咬舒壓玩具怎麼挑才不傷牙？',
    category: '成犬日常保養',
    date: '2026.12.02',
    readTime: '約 5 分鐘閱讀',
    summary:
      '很多狗狗到了老年才發現牙齒斷裂或嚴重磨損，往往跟成犬時期咬了過硬的骨頭與玩具大有關係！分享保護琺瑯質的「指甲測試法」與正確舒壓挑選技巧。',
    coverImageUrl: '',
    coverSvg: `
      <svg viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="成犬快樂玩安全耐咬橡膠玩具插畫">
        <rect width="480" height="270" fill="#FDF5EA"/>
        <!-- 柔和背景圓 -->
        <circle cx="240" cy="136" r="102" fill="#FBE8D3" opacity="0.7"/>
        <!-- 開心坐著的成犬 -->
        <path d="M150 220C152 174 176 144 206 144C236 144 256 174 256 220H150Z" fill="#F0C69B" stroke="#8C5A3C" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="204" cy="112" r="38" fill="#F2C89E" stroke="#8C5A3C" stroke-width="2.6"/>
        <!-- 精神的耳朵 -->
        <path d="M174 88L164 56L190 76" fill="#D99B66" stroke="#8C5A3C" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M234 88L244 56L218 76" fill="#D99B66" stroke="#8C5A3C" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- 亮晶晶眼睛與吐舌開心笑 -->
        <circle cx="190" cy="108" r="3.2" fill="#8C5A3C"/>
        <circle cx="218" cy="108" r="3.2" fill="#8C5A3C"/>
        <ellipse cx="204" cy="120" rx="5.5" ry="4" fill="#8C5A3C"/>
        <path d="M192 128C198 134 210 134 216 128" stroke="#8C5A3C" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M199 131C199 140 209 140 209 131" fill="#F48E78" stroke="#8C5A3C" stroke-width="1.8"/>
        <!-- 腳掌放在地面 -->
        <ellipse cx="174" cy="220" rx="14" ry="8" fill="#FFFDF9" stroke="#8C5A3C" stroke-width="2.3"/>
        <ellipse cx="232" cy="220" rx="14" ry="8" fill="#FFFDF9" stroke="#8C5A3C" stroke-width="2.3"/>
        <!-- 可愛安全橡膠骨頭玩具 -->
        <g transform="translate(274 176) rotate(-10)">
          <path d="M14 14C8 7 0 11 2 19C-1 23 2 32 10 31C15 31 18 27 23 25H66C71 27 74 31 79 31C87 32 90 23 87 19C89 11 81 7 75 14C71 18 70 18 65 18H24C19 18 18 18 14 14Z" fill="#E8985E" stroke="#8C5A3C" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="44" cy="22" r="4" fill="#FFFDF9" opacity="0.65"/>
        </g>
        <!-- 閃亮牙齒護盾小圖示 -->
        <g transform="translate(328 66)">
          <path d="M24 4L44 12V26C44 39 35 48 24 53C13 48 4 39 4 26V12L24 4Z" fill="#FFFDF9" stroke="#8C5A3C" stroke-width="2.3"/>
          <path d="M15 27L21 33L34 20" stroke="#E8985E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    `,
    content: `
      <p>
        照顧老狗這幾年，我最常跟身邊剛養中壯年狗狗的朋友聊的一句話就是：「<strong>老年的口腔健康，真的是從成犬時期開始存老本的！</strong>」
      </p>
      <p>
        以前我們總覺得狗狗愛啃東西，買超硬的牛骨、鹿角或硬塑膠給牠慢慢啃最划算。但後來聽牙科獸醫解釋才知道，很多 8～10 歲狗狗後臼齒出現「裂齒」或琺瑯質磨平，元凶往往就是咬了硬度超過牙齒承受範圍的東西。
      </p>

      <h3>超好用的「指甲按壓測試法」</h3>
      <p>
        挑選耐咬玩具時，不需要背誦複雜的材質名詞，記住獸醫教的兩個黃金判斷標準就好：
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">🦷 挑選不傷牙玩具的 2 個安全測試</p>
        <ul class="article-tip-list">
          <li><strong>指甲按壓測試：</strong>用大拇指指甲用力按壓玩具表面，如果完全按不出任何一點壓痕（像石頭或鹿角），代表對犬齒來說太硬了。</li>
          <li><strong>膝蓋輕敲測試：</strong>拿起來輕輕敲一下自己的膝蓋，如果覺得會痛，就不要給狗狗用力啃咬！</li>
          <li><strong>尺寸大於口腔寬度：</strong>避免過小造成誤吞，挑選有凹凸紋路或可塞入泥狀零食的天然橡膠最理想。</li>
        </ul>
      </div>

      <h3>用「舔食＋溫和咀嚼」取代硬碰硬</h3>
      <p>
        成犬需要透過啃咬來釋放壓力，換成<strong>「食品級天然彈性橡膠」</strong>或可填充優格、南瓜泥的益智玩具，一樣能滿足咀嚼慾望，還能順便按摩牙齦、減少牙菌斑堆積。從現在開始挑對玩具，才能讓毛孩到 15 歲都還有一口好牙，開心地享用最愛的肉肉！
      </p>
    `,
    recommendation: {
      productName: '食品級天然橡膠潔牙舒壓骨（Q彈不傷齒／可塞零食設計）',
      productImageUrl: '',
      productSvg: `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="24" width="144" height="132" rx="22" fill="#FFF7EC" stroke="#8C5A3C" stroke-width="2.5"/>
          <g transform="translate(36 66) rotate(-8)">
            <path d="M16 14C9 6 0 11 2 20C-1 25 2 35 12 34C18 34 22 29 27 27H77C82 29 86 34 92 34C102 35 105 25 102 20C104 11 95 6 88 14C83 19 82 19 76 19H28C22 19 21 19 16 14Z" fill="#E8985E" stroke="#8C5A3C" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M40 20V26M52 20V26M64 20V26" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <path d="M128 46L131 53L138 56L131 59L128 66L125 59L118 56L125 53L128 46Z" fill="#E8985E"/>
        </svg>
      `,
      review:
        '用指甲按壓會有微彈回饋感，不怕把牙齒咬裂，但又有足夠韌性可以讓成犬啃得很過癮！中間凹槽我都拿來抹一點點無糖花生醬或南瓜泥，狗狗每次都可以專心舔啃 20 分鐘。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  }
];
