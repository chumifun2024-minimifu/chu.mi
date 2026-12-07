/**
 * ============================================================================
 * 老犬照護日記 — 專欄文章與實測選物資料檔（共 15 篇）
 * ============================================================================
 * 【日後補圖與修改連結說明】
 * 1. 補上文章封面照片：
 *    把對應文章的 `coverImageUrl: ''` 改成照片路徑（例如 'images/my-photo.jpg'），
 *    網頁就會自動顯示實拍照片，取代預留框。
 *    （※ images 資料夾內另備有 paw-sticker-3.jpg 可供後續搭配使用）
 *
 * 2. 修改經銷商品連結或補上待上架商品連結：
 *    - `recommendation.type`:
 *        'dealer'  -> 顯示「經銷嚴選好物推薦」框與購買按鈕
 *        'share'   -> 顯示「純粹好物分享／無販售」筆記框
 *        'pending' -> 顯示「選品測試中／敬請期待」預留框
 *    - `recommendation.productUrl`: 目前總店為 'https://bits-things.minimifu.chatgpt.site/'，
 *      日後可直接換成單一商品頁網址；'pending' 文章補上網址並把 type 改為 'dealer' 即可開賣。
 * ============================================================================
 */

window.DIARY_ARTICLES = [
  /* ==================== 既有實測專欄（已置入實拍照片） ==================== */
  {
    id: 'non-slip-home-setup',
    title: '老狗居家防滑改造｜防滑腳貼與居家動線實測心得',
    category: '居家防滑與保暖',
    date: '2026.11.18',
    readTime: '約 5 分鐘閱讀',
    isDealerPick: true,
    summary:
      '看著 16 歲 芈倪 一點一滴變老，後腿漸漸沒力、在地板上打滑讓人好心疼也很擔心她會受傷。分享我們如何替她改造居家「打滑熱區」，以及有貼跟沒貼防滑腳貼的真實對比紀錄。',
    coverImageUrl: 'images/paw-sticker-1.jpg',
    content: `
      <p>
        陪伴 16 歲的 芈倪 一路走來，我們是一點一滴看著她慢慢變老的。以前那個在家裡玩著玩具開開心心跑來跑去的小女生，這幾年因為年紀大了、後腿肌力慢慢流失，加上視力退化，走起路來明顯吃力許多。最讓我們心頭一緊的畫面，就是她想走去喝水或低頭聞味道時，後腳卻在光滑木地板上突然往後、往兩側滑開——每次看到她努力想站穩卻使不上力的樣子，真的好心疼，也深怕一個不小心拉傷腰椎或關節，讓她心裡產生莫名害怕。
      </p>

      <h3>真實影片對比：16 歲 的 芈倪 後腿無力，有貼腳貼跟沒貼到底差多少？</h3>
      <p>
        為了芈倪找到最實際的幫助，我們決定先從「守住腳底抓地力」開始。很多朋友會問防滑腳貼到底有沒有用，我們直接拍了兩段奶奶在同一個木地板上甩動的真實對比。<strong>沒貼腳貼時</strong>，因為老犬活動力下降加上肉墊比較光滑，後腳一用力就像踩在冰上一樣往後滑掉；<strong>貼上防滑腳貼後</strong>，就算她低頭專注嗅聞、重心往前傾、甩動身體，後腳掌依然能穩穩抓住地面，是不是真的差的非常多！
      </p>

      <div class="article-video-compare" style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin: 24px 0;">
        <div style="flex: 1 1 280px; max-width: 340px; text-align: center; background: #FAF7F2; padding: 12px; border-radius: 12px; border: 1px solid #E8DFD5;">
          <p style="font-weight: bold; color: #8C4A32; margin-bottom: 8px; font-size: 0.95rem;">❌ Before｜沒貼防滑腳貼</p>
          <video 
            src="videos/paw-sticker-before.mp4" 
            autoplay
            loop
            muted
            playsinline
            style="width: 100%; border-radius: 8px;"
          >
            您的瀏覽器不支援影片播放。
          </video>
          <p style="font-size: 0.85rem; color: #5C4E44; margin-top: 8px; line-height: 1.5;">
            後腿肌力不足加上肉墊沒摩擦力，一施力腳掌就明顯往後滑開，站都站不穩
          </p>
        </div>

        <div style="flex: 1 1 280px; max-width: 340px; text-align: center; background: #FAF7F2; padding: 12px; border-radius: 12px; border: 1px solid #E8DFD5;">
          <p style="font-weight: bold; color: #4A6B53; margin-bottom: 8px; font-size: 0.95rem;">⭕ After｜貼上防滑腳貼後</p>
          <video 
            src="videos/paw-sticker-after.mp4" 
            autoplay
            loop
            muted
            playsinline
            style="width: 100%; border-radius: 8px;"
          >
            您的瀏覽器不支援影片播放。
          </video>
          <p style="font-size: 0.85rem; color: #5C4E44; margin-top: 8px; line-height: 1.5;">
            腳底有了止滑顆粒支撐，低頭聞嗅與跨步時後腳能穩穩撐住不打滑
          </p>
        </div>
      </div>

      <h3>不用整間屋子重鋪！先觀察毛孩的「打滑熱區」慢慢改</h3>
      <p>
        一開始我們也以為要把家裡地板全部鋪滿地墊，後來實際觀察奶奶每天的生活動線才發現，只要針對她最常經過、最容易重心不穩的幾個點加強，再搭配腳底防滑腳貼，不但好清潔，芈倪走起來也安心很多：
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">我們家優先改造的 3 個安心節點</p>
        <ul class="article-tip-list">
          <li><strong>睡窩起身的第一步：</strong>剛睡醒時老犬關節最僵硬，床邊 1 公尺內一定要讓她踩得穩、好借力。</li>
          <li><strong>飯碗與水碗站立區：</strong>低頭吃飯喝水時重心會往前壓，後腳如果沒支撐點很容易往後劈腿。</li>
          <li><strong>走廊轉彎與出入口：</strong>看不見的奶奶轉彎時容易側滑，用止滑墊幫她連成一條安全的散步小徑。</li>
        </ul>
      </div>

      <h3>飼主實測小叮嚀：這樣貼更服貼、更耐穿</h3>
      <p>
        有了防滑腳貼之後，不只是在家裡，連帶芈倪出門去按摩工作室、洗澡或動物醫院踏上木地板、磁磚地時，我們也放心很多。建議大家在貼之前，先幫毛孩把腳底縫隙的雜毛修剪乾淨、用濕紙巾擦掉肉墊上的灰塵與油脂並完全擦乾，貼上去後輕輕按壓 5～10 秒，服貼度會好非常多，也不容易捲邊喔！
      </p>

      <div class="article-photo-pair">
        <figure class="photo-card">
          <img src="images/paw-sticker-1.jpg" alt="老犬居家防滑腳貼實拍圖一">
          <figcaption>實拍紀錄 01｜修剪腳底雜毛後貼合肉墊，給老犬最直接的抓地力</figcaption>
        </figure>
        <figure class="photo-card">
          <img src="images/paw-sticker-2.jpg" alt="老犬居家防滑腳貼實拍圖二">
          <figcaption>實拍紀錄 02｜站立與轉身時腳掌著地更踏實，減少後腳打滑拉傷</figcaption>
        </figure>
      </div>
    `,
    recommendation: {
      type: 'dealer',
      badge: '經銷嚴選｜居家防滑推薦',
      productName: 'LOOBANI 透氣防滑腳貼（高齡犬友善止滑款）',
      productImageUrl: 'images/paw-sticker-2.jpg',
      review:
        '矽膠止滑顆粒抓地力非常穩，背膠溫和不傷肉墊、撕下來也不容易殘膠，加上透氣網布設計不會悶住腳掌散熱。芈倪其實是很活潑的小女孩，看著 16 歲 芈倪 貼上後走路不再滑倒、願意多走幾步，真的是我們照顧高齡犬最離不開的必備好物。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'winter-heating-pad-guide',
    title: '冬季關節保暖與熱敷墊挑選｜從成犬日常保養到高齡犬暖墊指南',
    category: '居家防滑與保暖',
    date: '2026.11.25',
    readTime: '約 6 分鐘閱讀',
    isDealerPick: true,
    summary:
      '身體保養與關節照護其實從「成犬時期」就該開始！分享 4 歲羋芙穿著包覆款日常保養，以及 16 歲芈倪不喜歡束縛感、改用大型款當小被子鋪蓋的真實熱敷對比與安全適應守則。',
    coverImageUrl: 'images/heatpad-sisters.jpg',
    content: `
      <p>
        很多飼主會以為「關節保養與熱敷」是等狗狗老了、走路沒力才需要做的事，但這幾年同時照顧 <strong>4 歲的羋芙</strong>與 <strong>16 歲的芈倪</strong>，我們深刻體會到：<strong>身體保養應該從成犬時期就開始一點一滴累積</strong>，而不是等到退化了才補救！
      </p>
      <p>
        尤其是像臘腸犬這樣長身形、脊椎與四肢負擔較大的犬種，年輕成犬時期活動量大，日常回家後的肌肉放鬆與循環保養非常重要；而陪伴 16 歲的芈倪慢慢變老的這幾年，更明顯發現她的體溫調節能力跟年輕時差了好多，只要氣溫稍微降一點或冷氣房待久了，半夜耳朵與腳掌總是冰冰涼涼的，甚至會微微發抖、睡醒時特別僵硬。
      </p>

      <figure class="article-photo-single" style="text-align: center; margin: 20px 0;">
        <img src="images/heatpad-sisters.jpg" alt="4歲羋芙穿著韓國Cirius Pet熱敷墊與16歲芈倪依偎休息" style="width: 100%; max-width: 480px; border-radius: 12px;">
        <figcaption>日常照護實拍｜4 歲羋芙（右）從成犬就開始穿戴保養，16 歲芈倪（左）在旁安心依偎</figcaption>
      </figure>

      <h3>一般電熱毯與遠紅外線熱敷墊差在哪？</h3>
      <p>
        一開始我們也買過一般發熱絲電熱毯，但那種主要是讓表面變燙，鋪久了容易覺得燥熱、甚至有局部過熱的疑慮；後來換成韓國 Cirius Pet 的遠紅外線熱敷墊才發現，它的溫熱感是均勻、柔和且慢慢滲透進去的，敷起來溫溫潤潤非常舒服，不會讓毛孩覺得燙或想逃跑。
      </p>

      <h3>雙犬實測對比：4 歲羋芙「穿戴式保養」 vs. 16 歲芈倪「蓋被式熱敷」</h3>
      <p>
        因為兩姊妹的年齡跟個性完全不同，我們替她們搭配了不同的使用方式：<strong>4 歲的羋芙</strong>從小習慣穿戴，直接幫她穿上貼合腰背與髖關節的包覆款，每次一開機沒多久，她就會舒服到自己趴下來準備睡覺；而 <strong>16 歲的芈倪</strong>年紀大了，比較不喜歡身上被束縛住的感覺，所以我們改用<strong>大型款（毯狀／大面積款）</strong>，像蓋小被子一樣直接輕輕鋪蓋在她想加強的腰背與後腿上，完全零束縛感，她每次都直接睡到翻過去！
      </p>

      <div class="article-video-compare" style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin: 24px 0;">
        <div style="flex: 1 1 280px; max-width: 340px; text-align: center; background: #FAF7F2; padding: 12px; border-radius: 12px; border: 1px solid #E8DFD5;">
          <p style="font-weight: bold; color: #7A543E; margin-bottom: 8px; font-size: 0.95rem;">🐶 4 歲羋芙｜包覆款日常保養</p>
          <video 
            src="videos/heatpad-mifu.mp4" 
            autoplay
            loop
            muted
            playsinline
            style="width: 100%; border-radius: 8px;"
          >
            您的瀏覽器不支援影片播放。
          </video>
          <p style="font-size: 0.85rem; color: #5C4E44; margin-top: 8px; line-height: 1.5;">
            貼合腰背與後腿關節，遠紅外線溫熱感一上來，羋芙立刻放鬆趴下打盹
          </p>
        </div>

        <div style="flex: 1 1 280px; max-width: 340px; text-align: center; background: #FAF7F2; padding: 12px; border-radius: 12px; border: 1px solid #E8DFD5;">
          <p style="font-weight: bold; color: #7A543E; margin-bottom: 8px; font-size: 0.95rem;">🐾 16 歲芈倪｜大型款當被子鋪蓋</p>
          <video 
            src="videos/heatpad-mini.mp4" 
            autoplay
            loop
            muted
            playsinline
            style="width: 100%; border-radius: 8px;"
          >
            您的瀏覽器不支援影片播放。
          </video>
          <p style="font-size: 0.85rem; color: #5C4E44; margin-top: 8px; line-height: 1.5;">
            考量芈倪不喜歡束縛感，直接像蓋小毯子一樣鋪在加強部位，舒服到熟睡不動
          </p>
        </div>
      </div>

      <div class="article-photo-pair">
        <figure class="photo-card">
          <img src="images/heatpad-mifu-back.jpg" alt="羋芙穿戴韓國Cirius Pet熱敷墊背部與線控實拍">
          <figcaption>實拍紀錄 01｜服貼設計不影響活動，多段定時溫控操作很直覺</figcaption>
        </figure>
        <figure class="photo-card">
          <img src="images/heatpad-mifu-lie.jpg" alt="羋芙穿著熱敷墊側躺放鬆看鏡頭">
          <figcaption>實拍紀錄 02｜成犬時期就建立每天 15 分鐘的放鬆保養習慣</figcaption>
        </figure>
      </div>

      <h3>飼主實測小叮嚀：剛開始務必從「最低溫度、最短時間」慢慢適應</h3>
      <p>
        很多家長剛買熱敷墊回家，會想說天氣這麼冷、直接開中高溫幫毛孩暖身，但其實無論成犬或老犬，<strong>初次接觸熱敷產品時，千萬不要一開始就開高溫或敷太久</strong>。我們自己的習慣是：剛開始一定先從<strong>「最低溫度」</strong>與<strong>「最短時間（約 10～15 分鐘）」</strong>開始，在旁邊陪著她們、用手背摸摸內側確認溫度剛好微溫，讓毛孩的身體與心情慢慢習慣這份暖意，既安全又能達到最放鬆的保養效果。
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">熱敷墊安全挑選與使用 4 原則</p>
        <ul class="article-tip-list">
          <li><strong>循序漸進控溫定時：</strong>初次使用從最低溫、最短時間開始適應，選擇有精準多段控溫與自動斷電設計的款式，預防低溫燙傷。</li>
          <li><strong>依毛孩個性選款式：</strong>習慣穿戴的成犬可選包覆款貼合關節；不喜歡束縛感的高齡犬，改用大型款直接當小被子鋪蓋最自在。</li>
          <li><strong>親膚好清潔外層：</strong>選擇透氣網套與親膚材質，日常毛髮沾附或清潔保養都會輕鬆很多。</li>
          <li><strong>陪伴使用與電線收納：</strong>熱敷時建議飼主在旁陪伴觀察毛孩反應，使用完畢將電源線收納整齊，雙犬家庭更安心。</li>
        </ul>
      </div>
    `,
    recommendation: {
      type: 'dealer',
      badge: '經銷嚴選｜保暖照護推薦',
      productName: '韓國 Cirius Pet 近紅外線寵物熱敷墊（標準款／Pro加長款／大型愛心款）',
      productImageUrl: 'images/heatpad-sisters.jpg',
      review:
        '韓國專利近紅外線溫熱技術加上精準多段控溫與柔軟網套設計，4 歲羋芙穿著做日常保養、16 歲芈倪用大型款當被子蓋著熟睡，從最低溫開始每天 15 分鐘，是我們家兩姊妹都離不開的必備好物。因為自己實測太有感，我們也正式取得台灣總代理授權經銷。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/products/ce9f635e-ab6b-422c-ad90-3377211794a8',
      buttonText: '前往選物總店看看 ↗'
    }
  },

  {
    id: 'nosework-dementia-prevention',
    title: '預防老犬失智！每天 15 分鐘嗅聞玩具陪玩日記：陪 16 歲芈倪安定情緒的真實紀錄',
    category: '嗅聞與防失智',
    date: '2026.11.28',
    readTime: '約 5 分鐘閱讀',
    isDealerPick: false,
    summary:
      '當視力退化、散步時間縮短，「鼻子」就是 16 歲芈倪探索世界最後也最敏銳的感官。分享我們遇到老犬焦慮繞圈、發呆或淺眠時，如何透過每天晚飯後 15 分鐘的溫柔嗅聞陪玩來緩解並活化大腦。',
    coverImageUrl: 'images/nosework-cover.jpg',
    content: `
      <p>
        照顧 <strong>16 歲的芈倪</strong>這幾年，隨著她的視力慢慢看不見、後腿體力也不像年輕時能出門走很久，我們曾遇過一段讓全家人很揪心的時期——有時候她會對著牆角發呆、在客廳無目的地走著，甚至到了半夜時間錯亂不睡覺。
      </p>
      <p>
        後來請教獸醫與照護專家才知道，許多高齡犬出現這類早期認知退化（俗稱老犬失智）的徵兆，並不全是因為生病，很多時候是因為<strong>眼睛看不見、散步與探索的時間大幅縮短，日常感官刺激變少，讓大腦提早「無聊到進入休眠」</strong>，加上看不見環境而產生了不安感。
        不過我覺得羋倪還沒有失智，所以我要先預防預防!!!
      </p>

      <div class="article-video-compare" style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin: 24px 0;">
        <div style="flex: 1 1 280px; max-width: 340px; text-align: center; background: #FAF7F2; padding: 12px; border-radius: 12px; border: 1px solid #E8DFD5;">
          <p style="font-weight: bold; color: #7A543E; margin-bottom: 8px; font-size: 0.95rem;">👃 嗅聞陪玩日常｜用鼻子重新認識世界</p>
          <video 
            src="videos/nosework-play.mp4" 
            autoplay
            loop
            muted
            playsinline
            style="width: 100%; border-radius: 8px;"
          >
            您的瀏覽器不支援影片播放。
          </video>
          <p style="font-size: 0.85rem; color: #5C4E44; margin-top: 8px; line-height: 1.5;">
            不用劇烈跑跳，專注用鼻子嗅聞翻找零食，就是老犬最溫和的大腦體操
          </p>
        </div>

        <div style="flex: 1 1 280px; max-width: 340px; text-align: center; background: #FAF7F2; padding: 12px; border-radius: 12px; border: 1px solid #E8DFD5;">
          <p style="font-weight: bold; color: #7A543E; margin-bottom: 8px; font-size: 0.95rem;">🐶 雙犬溫馨互動｜4 歲羋芙陪著一起玩</p>
          <video 
            src="videos/pawzler-sisters.mp4" 
            autoplay
            loop
            muted
            playsinline
            style="width: 100%; border-radius: 8px;"
          >
            您的瀏覽器不支援影片播放。
          </video>
          <p style="font-size: 0.85rem; color: #5C4E44; margin-top: 8px; line-height: 1.5;">
            晚飯後陪芈倪跟羋芙一起玩 15 分鐘，動動腦之後晚上睡得特別沉穩
          </p>
        </div>
      </div>

      <h3>我們怎麼改善？把「每天晚飯後 15 分鐘」變成專屬嗅聞時光</h3>
      <p>
        既然關節已經不適合長時間奔跑跳躍，我們就改用她最敏銳的「嗅覺」來替大腦做運動！<strong>「嗅聞」對高齡犬來說，是零關節衝擊、卻能高效率活化神經迴路的大腦體操</strong>。當芈倪專注聞著零食氣味、思考怎麼用鼻頭與前腳把食物撥出來時，大腦必須同時動用判斷力與記憶力，專注力一集中，原本焦慮繞圈的情緒就會自然安定下來。
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">陪伴高齡犬嗅聞互動的 3 個溫柔技巧</p>
        <ul class="article-tip-list">
          <li><strong>難度從「一聞就找得到」開始：</strong>看不見的老犬最怕挫折感！剛開始可以把零食放在最淺層、氣味最明顯的地方，先讓她輕鬆成功、建立自信，再慢慢增加一點點小機關。</li>
          <li><strong>選擇柔軟、圓滑不磨鼻的材質：</strong>高齡犬的鼻頭比較乾燥敏感，建議挑選柔軟布料嗅聞墊，或是邊角圓潤光滑的益智玩具，避免反覆摩擦受傷。</li>
          <li><strong>每天 10～15 分鐘剛剛好：</strong>老犬專注思考其實很耗精神，不需要玩太久；在情緒最開心、剛找到零食最有成就感的時候結束，並給她大大的口頭稱讚與溫柔撫摸。</li>
        </ul>
      </div>
    `,
    recommendation: {
      type: 'share',
      badge: '飼主日常筆記｜純粹分享',
      productName: '每天 15 分鐘低挫折嗅聞互動練習',
      review:
        '持續每天晚飯後花 15 分鐘陪 16 歲芈倪玩嗅聞遊戲後，我們明顯感覺到她白天精神變好了、半夜睡得更沉穩，原本焦慮繞圈與嗚咽的次數也減少非常多，是最溫暖也最實用的居家陪伴方式。',
      noteText: '本篇為日常照護方法分享，文內無特定販售商品。'
    }
  },
  {
    id: 'adult-dog-safe-chew-toys',
    title: '從成犬開始存老本：耐咬舒壓玩具怎麼挑才不傷牙？材質安全全解析',
    category: '飲食與日常保養',
    date: '2026.11.30',
    readTime: '約 5 分鐘閱讀',
    isDealerPick: false,
    summary:
      '照顧過高齡犬才深刻體會，老年的口腔健康真的是從成犬時期一點一滴存下來的！分享不傷琺瑯質的「2 個硬度測試法」，以及為什麼我們幫 4 歲羋芙挑玩具時，一定堅持安全無毒與環保材質。',
    coverImageUrl: 'images/mifu-toy.jpg',
    content: `
      <p>
        這幾年同時照顧 16 歲的芈倪跟 4 歲的羋芙，我們最有感的一件事就是：<strong>「狗狗老年的口腔健康，真的是從成犬時期就開始存老本的！」</strong>很多毛孩到了高齡才出現牙齒斷裂、牙齦發炎甚至沒辦法好好咬飼料，追根究底，往往跟年輕時長期啃咬過硬骨頭、硬塑膠，或是接觸到劣質玩具材質有關。
      </p>

      <figure class="article-photo-single" style="text-align: center; margin: 20px 0;">
        <img src="images/mifu-toy-1.jpg" alt="4歲奶油長毛臘腸羋芙叼著柔軟絨毛玩具實拍" style="width: 100%; max-width: 460px; border-radius: 12px;">
        <figcaption>日常陪伴實拍｜4 歲的羋芙最喜歡叼著柔軟有彈性的布偶舒壓，既療癒又能安心保護牙齒</figcaption>
      </figure>

      <h3>不是越硬越耐咬就好！不傷牙的「2 個快速硬度測試」</h3>
      <p>
        以前我們也以為牛骨、鹿角或硬邦邦的尼龍骨最耐咬，但獸醫提醒我們，當玩具的硬度超過犬齒琺瑯質所能承受的極限時，每一次用力咬合都是在跟牙齒「硬碰硬」，非常容易在不知不覺中造成臼齒隱裂或裂齒。現在我們幫羋芙挑玩具前，一定會先做這兩個小測試：
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">幫毛孩挑不傷牙玩具的 2 個小撇步</p>
        <ul class="article-tip-list">
          <li><strong>大拇指指甲按壓測試：</strong>用指甲用力按壓玩具表面，如果完全壓不出任何一丁點微小的痕跡，代表對狗狗的牙齒來說太硬了。</li>
          <li><strong>膝蓋骨輕敲測試：</strong>拿玩具輕輕敲一下自己的膝蓋骨，如果連你都覺得會痛，就千萬不要讓毛孩拿去用力啃咬。</li>
        </ul>
      </div>

      <h3>為什麼我們堅持選擇「安全無毒與環保材質」的玩具？</h3>
      <p>
        除了軟硬度之外，<strong>「材質安不安全」</strong>更是很多飼主容易忽略的大關鍵！狗狗不像人類只是用手拿玩具，牠們是用嘴巴咬、用舌頭舔，玩具天天跟唾液接觸，甚至在玩耍過程中難免會吞進微小的纖維或碎屑。如果買到來路不明的廉價塑膠或染色布偶，長期下來對身體的負擔其實非常大：
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">選擇安全環保材質的 3 個專業關鍵</p>
        <ul class="article-tip-list">
          <li><strong>拒絕環境荷爾蒙與重金屬：</strong>合格的食品級天然橡膠、無毒矽膠或安全環保布料，堅持不含雙酚A（BPA）、鄰苯二甲酸酯（塑化劑）與重金屬染料，避免化學物質隨唾液溶出、長期累積干擾內分泌與肝腎代謝。</li>
          <li><strong>無螢光劑、低敏更安心：</strong>像羋芙這類長毛臘腸犬，玩玩具時嘴巴與下巴毛髮會長時間貼著玩具表面；無螢光增白劑、低致敏的天然材質，能大幅減少口周皮膚泛紅與刺激的機率。</li>
          <li><strong>結構韌性佳、不易脆化碎裂：</strong>優質天然彈性材質在被啃咬時能提供適度回彈力，不會像劣質回收塑膠一樣容易脆化、裂成尖銳碎片，降低誤食割傷食道與腸胃的風險。</li>
        </ul>
      </div>

      <h3>成犬日常舒壓這樣玩：用「彈性咀嚼＋嗅聞布偶」取代硬碰硬</h3>
      <p>
        現在對 4 歲正值精力旺盛的羋芙，我們會準備像照片裡這種車縫紮實、材質柔軟親膚的絨毛布偶讓她叼著走、甩一甩釋放精力，再搭配有彈性的食品級天然橡膠玩具（裡面塞一點肉泥或小零食），讓她透過「舔食＋溫和咀嚼」獲得滿滿成就感。從年輕成犬時期就把一口好牙跟健康身體顧好，未來邁入高齡才能繼續開開心心享受每一餐！
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '飼主日常筆記｜純粹分享',
      productName: '護齒與選物標準：彈性優於過硬、無毒環保材質最安心',
      review:
        '看著 4 歲羋芙每天開心地叼著娃娃跟我們互動，更提醒我們從成犬階段就要替她把關入口的每一樣材質，把健康的好牙一路留到老年。',
      noteText: '本篇為成犬口腔與玩具材質保養觀念分享，無販售特定玩具商品。'
    }
  },

  /* ==================== 新增 11 篇照護專欄（保留圖片預留框） ==================== */
  {
    id: 'pawzler-nosework-puzzle',
    title: '【益智嗅聞】不只是消耗體力！4 歲成犬與 16 歲老犬能一起玩的嗅聞拼圖（PAWZLER 實測）',
    category: '嗅聞與防失智',
    date: '2026.12.01',
    readTime: '約 5 分鐘閱讀',
    isDealerPick: false,
    summary:
      '家裡同時有 4 歲活力旺盛的羋芙跟 16 歲行動慢半拍的芈倪，玩具很難一起玩？分享我們為什麼選擇「可以無限加長」的 PAWZLER 模組化益智拼圖，讓兩姊妹並肩動腦、各自破解專屬關卡！',
    coverImageUrl: 'images/pawzler-sisters.jpg',
    content: `
      <p>
        家裡同時養了 <strong>4 歲的羋芙</strong>跟 <strong>16 歲的芈倪</strong>，以前羋倪還可以跟羋芙搶玩具，誰都不讓誰的，現在因為有了年紀無法像以前一樣可以一起玩玩具，所以我們選擇了PAWZLER 益智拼圖!!!在挑益智玩具時我們其實遇到一個很大的困擾：一般的益智玩具尺寸固定、機關又都擠在一起，年輕動作快的羋芙三兩下就把零食掃光了，動作慢半拍、視力又退化的芈倪根本還沒聞到味道就沒得玩，久了老犬很容易有挫敗感，甚至會不小心發生護食或搶食的緊張狀況。
      </p>

      <h3>為什麼我們會選擇 PAWZLER？「可以無限加長」是最大關鍵！</h3>
      <p>
        後來我們發現了 <strong>PAWZLER 模組化益智拼圖</strong>，它的底座就像積木一樣<strong>可以自由拼接、無限一直加長</strong>！這個設計完全解決了雙犬家庭的痛點——我們直接幫兩姊妹拼出一條長長的專屬遊戲道，一人一邊拉開安全距離，<strong>羋芙跟芈倪可以同時並肩一起玩</strong>，誰也不會干擾誰！
      </p>

      <div class="article-video-compare" style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin: 24px 0;">
        <div style="flex: 1 1 280px; max-width: 340px; text-align: center; background: #FAF7F2; padding: 12px; border-radius: 12px; border: 1px solid #E8DFD5;">
          <p style="font-weight: bold; color: #7A543E; margin-bottom: 8px; font-size: 0.95rem;">🐶 雙犬並肩實測｜無限加長不搶食</p>
          <video 
            src="videos/pawzler-sisters.mp4" 
            autoplay
            loop
            muted
            playsinline
            style="width: 100%; border-radius: 8px;"
          >
            您的瀏覽器不支援影片播放。
          </video>
          <p style="font-size: 0.85rem; color: #5C4E44; margin-top: 8px; line-height: 1.5;">
            拼成長條型後，4 歲羋芙（前）跟 16 歲芈倪（後）各有各的領域，安心一起玩超和諧
          </p>
        </div>

        <div style="flex: 1 1 280px; max-width: 340px; text-align: center; background: #FAF7F2; padding: 12px; border-radius: 12px; border: 1px solid #E8DFD5;">
          <p style="font-weight: bold; color: #7A543E; margin-bottom: 8px; font-size: 0.95rem;">🧩 機關特寫｜用鼻子與小腳動腦解鎖</p>
          <video 
            src="videos/pawzler-detail.mp4" 
            autoplay
            loop
            muted
            playsinline
            style="width: 100%; border-radius: 8px;"
          >
            您的瀏覽器不支援影片播放。
          </video>
          <p style="font-size: 0.85rem; color: #5C4E44; margin-top: 8px; line-height: 1.5;">
            推開滑蓋、掀開蓋子才能吃到零食，溫和刺激嗅覺與大腦神經迴路，羋倪蝦是很厲害的呢!!!
          </p>
        </div>
      </div>

      <h3>從成犬到高齡犬，嗅聞益智玩具的 4 大真實優勢</h3>
      <p>
        很多人以為帶狗狗出門散步跑一跑就夠了，但其實「用鼻子嗅聞＋動腦思考」消耗的精神能量，比單純跑步還要高出許多！這也是我們每天都會陪兩姊妹玩嗅聞拼圖的原因：
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">飼主實測有感的 4 個嗅聞玩具優勢</p>
        <ul class="article-tip-list">
          <li><strong>活化大腦、延緩高齡犬退化：</strong>16 歲的芈倪雖然體力大不如前、視力也看不見了，但嗅覺依然非常敏銳；不用劇烈跑跳，只要趴在防滑墊上動動鼻子跟前腳推開機關，就能持續刺激大腦神經迴路，是陪伴老犬預防失智最溫柔的日常訓練。</li>
          <li><strong>幫成犬健康放電、穩定情緒：</strong>4 歲正值精力旺盛的羋芙，透過尋找、撥動與推開機關獲得零食，能滿足天生的狩獵與覓食本能；尤其遇到下雨天不能出門散步時，玩一輪下來就像跑了一趟公園一樣滿足，情緒也會穩定很多。</li>
          <li><strong>客製化難度，老犬成犬都能玩：</strong>因為每塊模組的機關設計不同，我們可以幫羋芙安排需要多步驟推拉的進階關卡，幫芈倪配置輕輕用鼻子一推就能打開的簡單機關，讓高齡犬也能輕鬆獲得滿滿成就感。</li>
          <li><strong>可擴充、好拆洗更耐用：</strong>隨著毛孩越來越聰明，隨時都能再買新的擴充模組接上去保持新鮮感；而且整組都能拆開水洗清潔，不用擔心口水與零食碎屑殘留滋生細菌。</li>
        </ul>
      </div>
    `,
    recommendation: {
      type: 'share',
      badge: '好物推薦參考｜純粹分享',
      productName: 'PAWZLER 模組化益智拼圖玩具（可無限擴充加長款）',
      review:
        '可以自由拼接加長、隨時調整關卡難度的設計真的太貼心！看著 4 歲羋芙專注破解難關、16 歲芈倪也開心地用鼻子拱開蓋子找零食，兩姊妹並肩一起玩的畫面，就是我們每天最療癒的時刻。',
      noteText: '好物推薦參考 PAWZLER 益智玩具，純粹好物分享（本館無販售）。'
    }
  },
  {
    id: 'pet-massage-rehab',
    title: '【老犬照護】用雙手傾聽身體的聲音：定期寵物按摩與復健的溫柔力量',
    category: '關節復健與運動',
    date: '2026.12.01',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: false,
    summary:
      '臘腸犬因身形較長，脊椎與四肢保養是一輩子的課題。分享帶 4 歲羋芙與 16 歲 Mini 奶奶定期進行專業寵物按摩與體態照護的真實日常。',
    coverImageUrl: 'images/massage-rehab-1.jpg',
    placeholderLabel: 'PHOTO PLACEHOLDER · 按摩與復健照護預留框',
    content: `
      <h3>為什麼我們開始重視定期按摩？</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>深層放鬆因長期跑跳或老齡代償而緊繃的肌群。</li>
          <li>促進末梢血液循環，舒緩手腳冰冷與關節僵硬。</li>
          <li>減輕脊椎與四肢關節的代償壓力，維持活動舒適度。</li>
          <li>透過專業老師的觸診，及早察覺肌肉或關節的微小異狀。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        養過臘腸犬的飼主都知道，因為牠們身形長、底盤低，脊椎與四肢關節的保養幾乎是一輩子的功課。為了讓兩姊妹都能走得更長遠、更舒服，我們固定會帶牠們到專業的寵物按摩與體態工作室（IG：<strong>@little_tail_2024 小尾巴</strong>）報到。
      </p>
      <p>
        4 歲的妹妹「羋芙」平時活力充沛、愛跑愛跳，定期做深層肌肉放鬆，可以把累積在肩頸與後腿的緊繃釋放掉，預防運動傷害；而 16 歲的「Mini 奶奶」年紀大了，肌力難免流失，加上關節容易僵硬，更需要仰賴老師輕柔的復健手法來幫她舒緩不適。
      </p>

      <div class="article-photo-box" style="margin: 20px 0; text-align: center;">
        <img 
          src="images/massage-rehab-2.jpg" 
          alt="16 歲長毛奶油臘腸 Mini 奶奶進行寵物按摩與體態放鬆" 
          style="width: 100%; max-width: 360px; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
        />
        <p style="font-size: 0.9rem; color: #7A543E; margin-top: 8px;">老師用溫柔的力道幫 Mini 奶奶舒緩肩頸與前肢的緊繃肌群</p>
      </div>

      <h3>影片小紀錄：看不見卻依然熱愛探索的奶奶</h3>
      <p>
        很多朋友看到影片可能會好奇，為什麼奶奶在墊子上一直張著嘴「嘿嘿嘿」地喘氣？其實是因為 16 歲的她現在視力退化、已經看不見了，每次離開熟悉的家中來到外面，環境的聲音與氣味都會讓她有點小緊張。
      </p>
      <p>
        但很可愛的是，她雖然緊張，卻又超級喜歡出門透氣！只要老師溫柔地撫摸、慢慢幫她把緊繃的肌肉推開，她很快就會安定下來、露出一臉享受的笑容。每次按摩完回家，都能看到奶奶睡得特別沉穩香甜，這就是我們堅持定期帶她保養的最大動力。
      </p>

      <div class="article-video-box" style="margin: 20px 0; text-align: center;">
        <video 
          src="videos/massage-rehab.mp4" 
          controls 
          playsinline 
          muted
          style="width: 100%; max-width: 360px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
        >
          您的瀏覽器不支援影片播放。
        </video>
        <p style="font-size: 0.9rem; color: #7A543E; margin-top: 8px;">出門雖然會緊張「嘿嘿嘿」，但被老師按一按就超享受的 Mini 奶奶</p>
      </div>
    `,
    recommendation: {
      type: 'share',
      badge: '專業照護紀錄｜純粹分享',
      productName: '寵物按摩與體態工作室｜IG：@little_tail_2024 小尾巴',
      review:
        '定期讓專業老師評估肌肉張力與關節活動度，再搭配居家的日常輕柔撫觸，看著奶奶按完回家安穩熟睡的模樣，真的覺得一切都很值得。',
      noteText: '純粹實際體驗心得分享，可於 Instagram 搜尋 @little_tail_2024 了解。'
    }
  },
  {
    id: 'dog-swimming-hydrotherapy',
    title: '【低衝擊運動】在水裡找回輕盈的步伐：狗狗游泳與水療的五大優勢',
    category: '關節復健與運動',
    date: '2026.12.01',
    readTime: '約 5 分鐘閱讀',
    isDealerPick: false,
    summary:
      '陸地跑跳對臘腸犬腰椎負擔不小，游泳卻能利用浮力與水阻，讓 4 歲羋芙在無重力下盡情放電、鍛鍊核心肌群，同時分享我們評估高齡犬是否適合下水的真實考量。',
    coverImageUrl: 'images/swimming-1.jpg',
    placeholderLabel: 'PHOTO PLACEHOLDER · 羋芙游泳放電實拍預留框',
    content: `
      <h3>為什麼臘腸犬特別適合游泳？</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>水的浮力能大幅減輕關節與脊椎負重，避免地面撞擊傷害。</li>
          <li>水的阻力能溫和而均勻地訓練背部與核心肌群。</li>
          <li>提升心肺耐力與基礎代謝率，維持理想體態。</li>
          <li>水中的專注划水能消耗過剩精力，回家後情緒更穩定。</li>
          <li>溫水環境有助於放鬆緊繃筋骨，減少運動後痠痛。</li>
        </ul>
      </div>

      <h3>4 歲羋芙實測心得：在水裡盡情放電、不傷腰椎的秘密武器</h3>
      <p>
        身為臘腸犬的家長，最擔心的永遠是牠們長長的脊椎和四肢關節。平時在陸地上追逐、急煞車，其實對腰椎都是不小的負擔，所以「游泳」一直是我們幫 4 歲妹妹「羋芙」安排的低衝擊運動首選。
      </p>
      <p>
        羋芙正值精力最旺盛的年紀，每次一進到泳池就像打開開關一樣，四隻小短腿在水裡拼命划水、追著最愛的發聲小玩具跑！因為有水的浮力把身體撐住，完全不用擔心像在陸地跑跳那樣衝擊到腰椎，就能幫她把背部與核心肌群練得結結實實。
      </p>

      <div class="article-video-box" style="margin: 20px 0; text-align: center;">
        <video 
          src="videos/swimming-play.mp4" 
          controls 
          playsinline 
          muted
          style="width: 100%; max-width: 360px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
        >
          您的瀏覽器不支援影片播放。
        </video>
        <p style="font-size: 0.9rem; color: #7A543E; margin-top: 8px;">看到鏡頭就立刻鎖定目標！羋芙穿著救生衣一路奮力划水游過來，小短腿在水裡踢水的樣子超療癒</p>
      </div>

      <div class="article-photo-box" style="margin: 20px 0; text-align: center;">
        <img 
          src="images/swimming-3.jpg" 
          alt="穿著救生衣在泳池裡努力划水的 4 歲長毛臘腸羋芙" 
          style="width: 100%; max-width: 360px; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
        />
        <p style="font-size: 0.9rem; color: #7A543E; margin-top: 8px;">穿上合身的救生衣，雙手輕輕托著腹部就能讓羋芙安心練習划水</p>
      </div>

      <div class="article-photo-box" style="margin: 20px 0; text-align: center;">
        <img 
          src="images/swimming-4.jpg" 
          alt="專注游向鏡頭的長毛奶油臘腸羋芙" 
          style="width: 100%; max-width: 360px; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
        />
        <p style="font-size: 0.9rem; color: #7A543E; margin-top: 8px;">耳朵隨水波飄起來的樣子超可愛，眼神超級專注！</p>
      </div>

      <h3>給多犬家庭的真心話：為什麼這次沒讓 16 歲 Mini 奶奶下水？</h3>
      <p>
        很多朋友會問：「那 16 歲的 Mini 奶奶有一起游嗎？」其實這次我們<strong>沒有讓奶奶參與游泳</strong>。因為奶奶年紀大了、視力也已經退化，對陌生水域容易感到緊張，體力負荷也跟年輕成犬完全不同。
      </p>
      <p>
        照顧不同年齡層的毛孩，最重要的就是「量力而為、不勉強」。讓體力充沛的羋芙在泳池裡快樂放電、老師在水中全程面對面護著她；而高齡的 Mini 奶奶則留在家裡吹冷氣睡午覺，平時改用更溫和的「專業寵物按摩」與「居家嗅聞遊戲」來保養，各自用最適合自己的步調保持健康！
      </p>

      <div class="article-photo-box" style="margin: 20px 0; text-align: center;">
        <img 
          src="images/swimming-6.jpg" 
          alt="飼主在水中面對面護著羋芙游向漂浮玩具" 
          style="width: 100%; max-width: 360px; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
        />
        <p style="font-size: 0.9rem; color: #7A543E; margin-top: 8px;">老師在水中面對面引導，羋芙游得超起勁，玩具搶鏡頭!!!</p>
      </div>

      <div class="article-photo-box" style="margin: 20px 0; text-align: center;">
        <img 
          src="images/swimming-5.jpg" 
          alt="陽光灑在藍色泳池水面上的羋芙游泳照" 
          style="width: 100%; max-width: 360px; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
        />
        <p style="font-size: 0.9rem; color: #7A543E; margin-top: 8px;">陽光灑在水面上閃閃發亮，從小開始建立核心肌力對臘腸犬超重要</p>
      </div>

      <div class="article-photo-box" style="margin: 20px 0; text-align: center;">
        <img 
          src="images/swimming-2.jpg" 
          alt="穿著救生衣坐在紫色 SUP 立槳板上休息的羋芙" 
          style="width: 100%; max-width: 360px; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
        />
        <p style="font-size: 0.9rem; color: #7A543E; margin-top: 8px;">游累了就上 SUP 板休息喘口氣，連最愛的小玩具也要一起帶上船！</p>
      </div>
    `,
    recommendation: {
      type: 'share',
      badge: '低衝擊運動筆記｜純粹分享',
      productName: '狗狗游泳安全提醒：穿戴救生衣與分段休息',
      review:
        '即使是體力好的成犬，下水也務必穿戴合身、腹部支撐性佳的寵物救生衣，並採「游 5～10 分鐘就上岸或上浮板休息」的分段方式，避免過度疲勞或嗆水；高齡犬則建議先評估心肺與情緒狀況，不勉強下水。',
      noteText: '本篇為運動照護經驗分享，無特定商品銷售。'
    }
  },
  {
    id: 'dachshund-posture-care',
    title: '【體態管理】預防勝於治療！臘腸犬的體態修飾與日常姿勢校正',
    category: '關節復健與運動',
    date: '2026.12.02',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: false,
    summary:
      '年輕時地板打滑或不良姿勢常埋下骨盆歪斜與重心前傾的隱憂。分享從 4 歲羋芙建立正確發力習慣，到 16 歲奶奶的溫和步態引導。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · 體態與姿勢校正預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>改善走路外八、內八或習慣性重心偏移。</li>
          <li>減少單側關節過度磨損與代償性緊繃。</li>
          <li>強化深層核心穩定度，保護長形脊椎。</li>
          <li>延長毛孩自主行走的年限，維持老年生活尊嚴。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        很多毛孩在年輕時因為地板滑或習慣不良，會出現重心前傾或骨盆歪斜的狀況。我們在專業工作室（<strong>@little_tail_2024</strong>）學到很多日常姿勢校正的觀念：
      </p>
      <p>
        從 4 歲羋芙就開始建立正確的站姿與核心發力習慣，預防未來椎間盤問題；而 16 歲的 Mini 奶奶則透過溫和的被動伸展與輔助引導，讓步態更穩健，減少因姿勢代償引發的痠痛。
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '體態照護筆記｜純粹分享',
      productName: '日常觀察重點：站姿四腳平均受力',
      review:
        '平時可以從正後方與側面觀察狗狗站立時的重心是否對稱，結合防滑地板環境與專業評估（@little_tail_2024），及早微調效果最好。',
      noteText: '本篇為體態管理觀念分享，無特定販售商品。'
    }
  },
  {
    id: 'idog-icat-unage-wear',
    title: '【機能穿搭】給毛孩的第二層溫暖防護：日本 iDog & iCat 循環衣實穿心得',
    category: '居家防滑與保暖',
    date: '2026.12.02',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: false,
    summary:
      '不喜歡厚重冬衣束縛臘腸犬的關節活動？分享日本 iDog & iCat（UNAGE 系列）輕薄機能循環衣在冷氣房與換季時的實穿溫度感。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · iDog & iCat 循環衣預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>採用遠紅外線／特殊機能纖維蓄熱保暖。</li>
          <li>輕柔貼身包覆軀幹，協助維持末梢與核心循環。</li>
          <li>布料輕盈富彈性，不限制臘腸犬肩頸與前肢活動。</li>
          <li>適合室內冷氣房、換季早晚溫差與外出穿搭穩定體溫。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        日本品牌 iDog &amp; iCat 的循環衣（如 UNAGE 系列機能衣）是我們換季與冷氣房的必備單品。它不像厚重冬衣會限制臘腸犬的活動，輕薄貼身的剪裁能溫和包覆 16 歲 Mini 奶奶的腰背與關節，幫助維持體溫與血液循環，減少清晨起床時的僵硬感。
      </p>
      <p>
        而 4 歲的羋芙在秋冬外出散步時穿著，也能有效保暖並保護貼近地面的腹部不著涼。
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '實穿分享｜純粹推薦',
      productName: '日本 iDog & iCat（UNAGE 系列機能循環衣）',
      review:
        '長身臘腸專用版型（DS / DM / DL 等尺碼）非常合身不卡胯下，布料柔軟耐洗，對不愛穿厚衣服的高齡犬接受度極高。',
      noteText: '純粹自家實穿心得分享，本館目前無販售此服飾商品。'
    }
  },
  {
    id: 'cirius-pet-heating-pad',
    title: '【居家保暖】遠紅外線深層呵護：韓國 Cirius Pet 寵物電熱毯照護實錄（經銷嚴選）',
    category: '居家防滑與保暖',
    date: '2026.12.02',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: true,
    summary:
      'Mini 奶奶每天離不開的專屬保養床！深入分享韓國專利遠紅外線溫熱技術、精準控溫不燙傷與可水洗設計如何成為我們決定正式取得授權經銷的理由。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · Cirius Pet 照護實錄預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>韓國專利遠紅外線溫熱技術，溫和滲透不燥熱。</li>
          <li>精準控溫設計，避免過高溫度造成低溫燙傷。</li>
          <li>柔軟親膚表布且可水洗，日常清潔整理毫不費力。</li>
          <li>低電磁波安全結構，適合長時段陪伴熟睡。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        16 歲的 Mini 奶奶體溫調節能力變差，一到秋冬或冷氣房就容易手腳冰冷、關節痠痛。韓國 Cirius Pet 電熱毯是奶奶每天離不開的「專屬保養床」，它散發的溫熱感能深層舒緩老犬緊繃的腰背，連 4 歲的羋芙也常常跑去跟姊姊擠在一起取暖。
      </p>
      <p>
        因為自己家兩寶用得太有感，我們也正式取得<strong>台灣總代理授權經銷</strong>，希望能把這份安心的溫暖分享給更多毛孩家庭。
      </p>
    `,
    recommendation: {
      type: 'dealer',
      badge: '台灣總代理授權經銷｜經銷嚴選',
      productName: '韓國 Cirius Pet 遠紅外線寵物電熱毯',
      productImageUrl: '',
      review:
        '親膚柔軟、溫控穩定、低電磁波且可水洗，連挑剔睡眠環境的 16 歲 Mini 奶奶都會主動走上去窩著熟睡，冬天與冷氣房必備。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'loobani-paw-pads',
    title: '【居家防滑】守住老狗最後一道防線：LOOBANI 八爪防滑腳貼使用指南（經銷嚴選）',
    category: '居家防滑與保暖',
    date: '2026.12.02',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: true,
    summary:
      '磁磚與木地板是長輩犬的隱形殺手。實測 LOOBANI 八爪防滑腳貼如何讓 16 歲 Mini 奶奶起身踏實、讓 4 歲羋芙居家急轉彎更安全。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · LOOBANI 八爪腳貼預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>高密度矽膠止滑顆粒，提供磁磚與木地板強勁抓地力。</li>
          <li>透氣薄型設計不悶熱，不影響腳掌散熱與地面觸覺。</li>
          <li>八爪剪裁能更服貼各犬種肉墊弧度，不易翹邊。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        磁磚與木地板是長輩犬的隱形殺手，滑倒一次就可能造成不可逆的傷害。我們幫 16 歲的 Mini 奶奶貼上 LOOBANI 防滑腳貼後，明顯感受到她站立與起身時腳步踏實許多，不再因為打滑而害怕走路。
      </p>
      <p>
        連活潑的 4 歲羋芙在家衝刺急轉彎時，抓地力也大幅提升。這款高 CP 值的居家防滑神器我們同樣提供經銷優惠，推薦給所有重視居家安全的飼主。
      </p>
    `,
    recommendation: {
      type: 'dealer',
      badge: '本館經銷優惠｜經銷嚴選',
      productName: 'LOOBANI 八爪防滑腳貼',
      productImageUrl: '',
      review:
        '八爪造型可以完美包覆主要掌墊與趾墊，不易因走路摩擦整片捲起；對於剛開始練習腳底防滑的老犬適應非常快速。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'pehom-slow-feeder-bowl',
    title: '【慢食美學】告別狼吞虎嚥與脹氣危機：PEHOM 慢食陶瓷碗使用評價（經銷嚴選）',
    category: '飲食與日常保養',
    date: '2026.12.03',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: true,
    summary:
      '讓 4 歲羋芙從 30 秒掃光飼料延長到 5 分鐘慢食，也讓 16 歲 Mini 奶奶安穩舔食鮮食不滑動！高顏值與重磅衛生兼備的 PEHOM 陶瓷碗實測。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · PEHOM 慢食陶瓷碗預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>高溫燒製重磅陶瓷，穩重不易被推翻或滑動。</li>
          <li>緻密釉面光滑不卡油垢，遠離細菌滋生與黑下巴困擾。</li>
          <li>科學化緩食阻隔凸起設計，自然延長進食時間、減少脹氣與嘔吐。</li>
          <li>溫潤日系質感外型，輕鬆融入居家餐桌美學。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        4 歲的羋芙以前吃飯像吸塵器，不到 30 秒就掃光，常導致打嗝甚至吐出未消化的飼料；換了 PEHOM 慢食陶瓷碗後，進食時間拉長到 5 分鐘以上，消化順暢許多。
      </p>
      <p>
        而 16 歲的 Mini 奶奶搭配鮮食與肉泥使用，陶瓷材質好清洗、不滋生細菌，穩重的碗身不會在舔食時到處滑動，是兼具美感與實用性的餐具（本館亦有經銷服務）。
      </p>
    `,
    recommendation: {
      type: 'dealer',
      badge: '本館經銷選品｜經銷嚴選',
      productName: 'PEHOM 慢食陶瓷碗',
      productImageUrl: '',
      review:
        '有別於一般塑膠慢食碗容易產生咬痕刮傷與殘留油脂，重磅陶瓷一沖即淨，份量感十足，舔食鮮食或吃乾糧都非常穩定。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'ideal-water-bowl-guide',
    title: '【飲水照護】讓毛孩愛上喝水的秘密：高齡犬與成犬的理想水碗挑選指南',
    category: '飲食與日常保養',
    date: '2026.12.03',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: false,
    summary:
      '對 16 歲高齡犬來說，每天攝取足夠水分對腎臟與代謝至關重要。整理我們挑選理想水碗時最在意的高度、口徑與穩定度標準。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · 理想水碗測試預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>適當飲水高度能減輕高齡犬頸椎、氣管與前肢關節壓力。</li>
          <li>大口徑與穩固防滑底座，不容易在走動或喝水時打翻。</li>
          <li>安全無毒且表面不易卡生物膜（黏液）的材質，清潔更安心。</li>
          <li>提升日常主動喝水意願，協助維持腎臟與泌尿道健康。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        隨著 Mini 奶奶邁入 16 歲高齡，每天攝取足夠的水分對腎臟與代謝至關重要。我們在挑選水碗時，特別注重「高度」與「穩定度」，避免老犬低頭喝水時壓迫頸椎與氣管，同時確保 4 歲羋芙喝水時不會輕易撞翻。
      </p>
      <p>
        我們目前也正在為大家嚴選測試最理想的款式，敬請期待後續上架推薦。
      </p>
    `,
    recommendation: {
      type: 'pending',
      badge: '選品測試中｜敬請期待',
      productName: '理想高齡犬友善水碗（嚴選測試中）',
      review:
        '我們堅持自己與兩寶長期實測滿意後才上架推薦，待找到最兼顧高度、清潔度與穩固度的水碗品牌後，將第一時間於此更新產品連結。',
      // 待未來找到合適水碗品牌後，填入 productUrl 並將上方 type 改為 'dealer' 即可顯示按鈕
      productUrl: ''
    }
  },
  {
    id: 'biotac-ar78-hyaluronic',
    title: '【關節潤滑】為退化關節注入關鍵保養：韓國 Signatureby BiotaC AR-78 狗狗玻尿酸保養液心得',
    category: '關節復健與運動',
    date: '2026.12.03',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: false,
    summary:
      '高齡犬關節液隨年紀流失、走路偶爾卡卡時，液態口服玻尿酸如何方便混入主食輕鬆完食？分享 Mini 奶奶日常補充 BiotaC AR-78 的真實記錄。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · AR-78 玻尿酸保養預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>採用美國專利口服玻尿酸，分子設計有利日常吸收。</li>
          <li>液態滴劑適口性佳，免去強迫吞嚥藥丸的壓力。</li>
          <li>針對高齡關節軟骨潤滑與日常不適舒緩提供營養支持。</li>
          <li>可直接混入鮮食、罐頭或乾糧中，餵食極為便利。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：16 歲 Mini 奶奶長期保養紀錄</h3>
      <p>
        16 歲的 Mini 奶奶關節液早已隨著年紀流失，走路偶爾會卡卡的。我們在日常保養中加入了韓國 Signatureby BiotaC AR-78 玻尿酸保養液，液態劑型直接滴在奶奶的餐食裡就能輕鬆完食，不用像餵藥丸一樣大費周章。
      </p>
      <p>
        持續補充下來，感覺奶奶在起身與散步時的順暢度維持得很不錯。
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '自家保養心得｜純粹分享',
      productName: '韓國 Signatureby BiotaC AR-78 狗狗玻尿酸保養液',
      review:
        '對挑食或吞嚥錠劑較吃力的高齡小型犬來說，滴入食物即可完食的液態設計非常友善，能把每天的關節保養變成毫無壓力的日常習慣。',
      noteText: '純屬自家毛孩日常保養心得分享，無販售此商品，有興趣的毛爸媽可自行搜尋「毛樂主意」了解。'
    }
  },
  {
    id: 'antinol-joint-care',
    title: '【頂級脂肪酸】陪伴 16 歲奶奶走得更穩更遠：紐西蘭 Antinol 安適得長期食用分享',
    category: '關節復健與運動',
    date: '2026.12.03',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: false,
    summary:
      '談到 16 歲 Mini 奶奶的高齡關節保健固定班底，絕對少不了 100% 天然綠唇貝萃取脂肪酸 Antinol 安適得！小膠囊餵食技巧與長期觀察分享。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · Antinol 安適得預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>100% 天然紐西蘭綠唇貝萃取脂肪酸（EAB-277），成分純淨無負擔。</li>
          <li>超小顆軟膠囊設計對小型犬友善，亦可剪開擠出混入食物。</li>
          <li>涵蓋關節靈活、心血管與皮膚毛髮的全方位高齡營養保養。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：16 歲 Mini 奶奶長期固定班底</h3>
      <p>
        說到高齡犬的關節保健，紐西蘭安適得（Antinol）是我們家 16 歲 Mini 奶奶的長期固定班底。它的膠囊非常小顆，對小型臘腸犬非常友善，有時候奶奶胃口比較挑，我們會直接把膠囊剪開擠在肉泥裡，適口性極佳。
      </p>
      <p>
        長期吃下來，即使已經 16 歲高齡，奶奶每天依然保有散步與討吃的好精神，是我們非常信賴的高齡犬日常營養後盾。
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '自家餵食心得｜純粹分享',
      productName: '紐西蘭 Antinol 安適得（EAB-277 綠唇貝萃取）',
      review:
        '迷你膠囊好餵食，剪開擠入肉泥也接受度很高，是我們陪伴 16 歲奶奶維持每日散步意願的重要營養支持。',
      noteText: '純屬自家真實餵食心得分享，建議可至官方通路「毛毛動動」或特約動物醫院洽詢購買。'
    }
  }
];
