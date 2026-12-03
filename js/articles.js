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
  /* ==================== 既有實測專欄（深度擴寫版） ==================== */
  {
    id: 'non-slip-home-setup',
    title: '老狗居家防滑改造｜從「半夜劈腿打滑」到安心走每一步，防滑腳貼與居家動線實測心得',
    category: '居家防滑與保暖',
    date: '2026.11.18',
    readTime: '約 6 分鐘閱讀',
    isDealerPick: true,
    summary:
      '後腳突然往兩側滑開，往往不是狗狗偷懶，而是肌力流失加上地板太滑。記錄我們陪伴 16 歲 Mini 奶奶改造居家「打滑熱區」的真實心路歷程，以及防滑腳貼的實測細節。',
    coverImageUrl: 'images/paw-sticker-1.jpg',
    content: `
      <p>
        養過高齡臘腸犬的飼主一定都懂那種「心臟漏一拍」的聲音。以前家裡鋪的是好清潔的拋光磁磚，年輕時無論 Mini 或 4 歲的羋芙在上面跑跳都沒什麼問題。直到這兩年 Mini 奶奶邁入 15、16 歲，有一天半夜我聽見客廳傳來一陣急促的「沙沙」聲，走出去一看，奶奶正想走去水碗喝水，後腳卻在光滑的磁磚上往兩側劈腿滑開，整隻狗趴在地上，眼神既驚慌又無助，試了兩次都站不起來。
      </p>
      <p>
        那一幕讓我自責了好久。後來帶去給復健科獸醫評估，醫生提醒我們：<strong>「老狗後肢肌力退化後，最怕的不是走得慢，而是每一次打滑時，為了抓穩地面而瞬間拉扯到腰椎與髖關節。」</strong>尤其臘腸犬本身就是脊椎高風險族群，滑倒一次的代償傷害，可能要花好幾週才能恢復；更令人心疼的是，狗狗會因為害怕再次跌倒，從此變得不敢走動、整天趴在窩裡，反而讓肌肉流失得更快。
      </p>

      <h3>不用整屋鋪滿地墊！先做「動線健檢」鎖定 3 個高危熱區</h3>
      <p>
        一開始我們也想過把全室鋪滿巧拼或地墊，但台灣天氣潮濕，加上老狗偶爾會漏尿或滴水，整屋鋪滿在清潔與除濕上實在太崩潰。後來我們觀察了 Mini 奶奶一整天的生活軌跡，改用<strong>「高危熱區鋪止滑墊 ＋ 腳底貼防滑腳貼」</strong>的雙重防護，既能維持居家整潔，又能做到無死角防滑：
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">我們家優先改造的 3 個居家動線節點</p>
        <ul class="article-tip-list">
          <li><strong>睡窩起身的第一步：</strong>剛睡醒時老狗的關節最僵硬，我們在奶奶睡床周圍 1 公尺內鋪上高密度止滑墊，確保牠撐起身體的第一秒就能踩穩。</li>
          <li><strong>飯碗與水碗正下方：</strong>低頭吃飯與喝水時，全身重心會往前傾，後腳必須像煞車一樣死死抓地。在碗架下方墊一塊防水止滑墊，奶奶喝水時再也不會邊喝邊往後滑。</li>
          <li><strong>走廊轉彎與進房間門檻：</strong>直線行走通常還好，但「轉彎」與「跨門檻」最容易重心不穩側滑，用長條防滑墊把睡窩到水碗的路徑串聯成一條安心步道。</li>
        </ul>
      </div>

      <h3>連去醫院診間都不再發抖：防滑腳貼的實測眉角</h3>
      <p>
        家裡的動線改好了，但只要帶去動物醫院、寵物美容，或是走到廚房這類沒鋪墊子的磁磚區，腳底本身的抓地力還是關鍵。我們試過不少防滑襪，但對臘腸犬來說，襪子很容易在走路時旋轉歪掉，反而變成絆腳石；後來改用直接貼在肉墊上的<strong>透氣防滑腳貼</strong>，才真正解決這個困擾。
      </p>
      <p>
        這段時間實際幫 Mini 奶奶和羋芙貼下來，我們也整理出幾個讓腳貼更服貼的小訣竅：長毛臘腸的腳底毛長得特別快，貼之前一定要<strong>先把肉墊縫隙的雜毛剃乾淨</strong>，接著用濕紙巾擦掉肉墊上的灰塵與油脂、完全吹乾後再貼上，並用手掌溫度輕壓 10 秒。這樣貼上去之後，奶奶連在醫院冰冷的不鏽鋼診療台或磁磚地上站立，腳掌都能牢牢吸住地面；而 4 歲的羋芙在家裡興奮暴衝、急轉彎時，也不再像以前那樣「甩尾打滑」了。
      </p>

      <div class="article-photo-pair">
        <figure class="photo-card">
          <img src="images/paw-sticker-1.jpg" alt="老犬居家防滑腳貼實拍圖一">
          <figcaption>實拍紀錄 01｜先修剪腳底雜毛並擦乾肉墊，矽膠顆粒能完整貼合掌心</figcaption>
        </figure>
        <figure class="photo-card">
          <img src="images/paw-sticker-2.jpg" alt="老犬居家防滑腳貼實拍圖二">
          <figcaption>實拍紀錄 02｜站立與轉身時腳掌著地更踏實，找回自己走去喝水的自信</figcaption>
        </figure>
      </div>
    `,
    recommendation: {
      type: 'dealer',
      badge: '經銷嚴選｜居家防滑推薦',
      productName: 'LOOBANI 透氣防滑腳貼（高齡犬友善止滑款）',
      productImageUrl: 'images/paw-sticker-2.jpg',
      review:
        '試過多款止滑產品後最滿意的一款！矽膠止滑顆粒抓地力非常穩固，背膠溫和不傷肉墊、洗澡或更換時撕除也不易殘膠，加上透氣布料設計不影響狗狗腳掌排汗散熱，是 16 歲 Mini 奶奶每天出門與居家的必備防護。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'winter-heating-pad-guide',
    title: '冬季關節保暖與熱敷墊挑選｜摸到奶奶冰冷耳朵的心疼，讓我們決定引進的遠紅外線暖墊指南',
    category: '居家防滑與保暖',
    date: '2026.11.25',
    readTime: '約 6 分鐘閱讀',
    isDealerPick: true,
    summary:
      '高齡犬體溫調節能力退化，冷氣團一來常在半夜手腳冰冷、清晨關節僵硬起身困難。分享我們從普通電熱毯一路換到遠紅外線熱敷墊的真實對比與安全守則。',
    coverImageUrl: 'images/cirius-heatpad.jpg',
    content: `
      <p>
        照顧老狗的過程中，很多變化都是無聲無息發生的。以前 Mini 年輕時火力很旺，就算冬天也常常嫌窩裡太熱，自己跑出來趴在地板上；但過了 14 歲之後，我們發現只要氣溫一降，或是夏天客廳開冷氣，半夜伸手去摸牠的耳朵與腳掌，常常是冰冰涼涼的，有時候牠甚至會把身體蜷縮成緊緊的一顆球，睡到一半微微發抖，隔天早上起床走路也特別僵硬、背拱得高高的。
      </p>
      <p>
        獸醫跟我們解釋，高齡犬的新陳代謝變慢、末梢血液循環大不如前，體溫調節能力已經不像年輕犬那樣敏銳。<strong>「寒冷會讓肌肉不自覺緊繃，進而加劇老犬原本就有的關節與脊椎痠痛。」</strong>從那時候起，「維持恆溫保暖」就成了我們照顧 Mini 奶奶一年四季的頭等大事。
      </p>

      <figure class="article-photo-single">
        <img src="images/cirius-heatpad.jpg" alt="韓國 Cirius Pet 遠紅外線寵物熱敷墊實拍圖">
        <figcaption>日常照護實拍｜溫和穩定的遠紅外線熱敷層，讓 16 歲 Mini 奶奶每天都能安心睡到打呼</figcaption>
      </figure>

      <h3>踩雷過後才懂：一般電熱毯與「遠紅外線熱敷墊」差在哪？</h3>
      <p>
        一開始我們也買過市售普通的寵物電熱毯，但用了幾週後發現兩個大問題：第一是<strong>溫度很不均勻</strong>，發熱絲經過的地方燙得嚇人，沒經過的地方卻還是冷的；第二是<strong>表面燥熱、深層沒暖到</strong>，老狗痛覺與溫度感知比較遲鈍，長時間趴在局部過熱的電熱毯上，其實非常容易發生「低溫燙傷」的危險。
      </p>
      <p>
        後來我們接觸到韓國專做遠紅外線理療技術的 <strong>Cirius Pet 寵物電熱毯</strong>，才真正體會到兩者的差別。遠紅外線並不是靠高溫去「烤」熱皮膚表面，而是透過溫和的波長滲透，由內而外促進末梢循環、放鬆緊繃的腰背肌群。自從把這張墊子放進睡窩後，Mini 奶奶每天吃飽飯就會自己走上去趴好，把下巴靠在墊子上睡到打呼，連 4 歲的羋芙也常常跑去跟姊姊擠在一起取暖，兩隻睡得四腳朝天。
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">給老犬挑選熱敷墊，我們最堅持的 4 個安全守則</p>
        <ul class="article-tip-list">
          <li><strong>精準控溫與自動斷電：</strong>高齡犬翻身慢、對熱度反應遲緩，一定要選能多段微調溫度、具備定時斷電與低電磁波認證的款式，開整晚才安心。</li>
          <li><strong>床鋪一定要留「退熱區」：</strong>熱敷墊不要把整個睡窩塞滿，建議佔床鋪約 2/3 面積就好，讓狗狗覺得太暖時隨時可以往旁邊挪動散熱。</li>
          <li><strong>可拆洗、耐髒污的表布：</strong>老狗偶爾會有漏尿、流口水或舔腳習慣，表布必須親膚柔軟、不卡狗毛，而且能直接水洗清潔，才不會變成細菌溫床。</li>
          <li><strong>電源線防咬與防絆設計：</strong>家裡有像 4 歲羋芙這樣好奇心旺盛的年輕狗狗，電源線必須有加厚防咬保護套，走線也要沿著牆邊固定好。</li>
        </ul>
      </div>
    `,
    recommendation: {
      type: 'dealer',
      badge: '台灣總代理授權經銷｜保暖照護推薦',
      productName: '韓國 Cirius Pet 遠紅外線寵物電熱毯',
      productImageUrl: 'images/cirius-heatpad.jpg',
      review:
        '韓國專利遠紅外線溫熱技術，沒有傳統電熱毯的燥熱與電磁波疑慮，控溫精準、柔軟親膚又好清潔。因為 16 歲 Mini 奶奶與 4 歲羋芙實測太有感，我們直接爭取成為台灣總代理授權經銷，把這份安穩的溫暖分享給同樣愛老狗的你。',
      productUrl: 'https://bits-things.minimifu.chatgpt.site/',
      buttonText: '前往選物總店看看 ↗'
    }
  },
  {
    id: 'nosework-dementia-prevention',
    title: '預防老犬失智！每天 15 分鐘嗅聞玩具陪玩日記，幫奶奶找回大腦活力與安穩睡眠',
    category: '嗅聞與防失智',
    date: '2026.11.28',
    readTime: '約 5 分鐘閱讀',
    isDealerPick: false,
    summary:
      '當視力與聽力慢慢退化，「鼻子」往往是老犬最後依然敏銳的感官。分享我們每天晚飯後 15 分鐘的溫柔嗅聞互動，如何減少 Mini 奶奶半夜焦慮嗚咽、讓睡眠更沉穩。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · 嗅聞陪玩日常實拍預留框',
    content: `
      <p>
        照顧 16 歲的 Mini 奶奶，最讓我們感觸深的不是牠跑不動了，而是看著牠的感官一點一滴在退化。這一年來，奶奶的眼睛開始出現白內障的混濁，叫牠名字時也常常要等好幾秒才慢慢轉頭。有陣子我們發現，奶奶白天睡得很多，但到了晚上卻常常無目的地在客廳發呆、走到牆角不知道怎麼轉身，甚至半夜突然發出焦慮的嗚咽聲。
      </p>
      <p>
        查了許多高齡犬行為資料並請教獸醫後才明白，這就是初期的<strong>「犬類認知障礙（俗稱老犬失智）」</strong>前兆。很多時候並不是老狗故意不睡覺，而是因為年紀大了不能像以前那樣出門散步一小時，每天接收到的環境刺激大幅減少，大腦長期處於無聊與低度運轉的狀態，久了就容易日夜顛倒、產生莫名的不安感。
      </p>

      <h3>不能奔跑沒關係，「嗅聞」就是老犬零衝擊的大腦體操</h3>
      <p>
        雖然視力與聽力退化了，但上帝留給狗狗最棒的禮物就是<strong>「嗅覺」——那是老犬全身上下最後才退化的感官</strong>。對狗狗而言，用鼻子仔細分辨氣味、動腦思考零食藏在哪裡、再用前腳與鼻頭把食物撥出來，這個過程消耗的腦力與專注度，甚至比出門散步 30 分鐘還要高，而且<strong>對腰椎與關節完全零負擔</strong>！
      </p>
      <p>
        現在每天晚飯後休息一小時，就是我們家固定的「嗅聞陪玩時間」。我們會讓 4 歲的羋芙在旁邊玩比較複雜的益智機關，同時陪著 Mini 奶奶在柔軟的嗅聞墊上慢慢找凍乾小碎塊。看著奶奶一邊認真抽動小鼻子、一邊露出「我找到了！」的滿足表情，那種專注的光芒真的讓人覺得一切陪伴都值得。
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">陪高齡犬玩嗅聞遊戲，3 個不讓牠挫敗的溫柔技巧</p>
        <ul class="article-tip-list">
          <li><strong>難度從「一眼看得到」開始：</strong>老犬耐心與體力有限，千萬不要一開始就把零食藏得太深。先讓牠在表面就看得到、聞得到，輕鬆吃到第一口建立信心，再慢慢增加一點遮蔽。</li>
          <li><strong>材質一定要柔軟不磨鼻：</strong>高齡犬的鼻頭通常比較乾燥敏感，挑選厚實柔軟的搖粒絨或圓潤光滑的玩具材質，才不會在翻找過程中摩擦破皮。</li>
          <li><strong>每次 10～15 分鐘就見好就收：</strong>在奶奶興致最高、還沒覺得累的時候結束遊戲，最後再親手餵一顆獎勵並溫柔按摩耳朵，讓牠帶著滿滿的成就感去睡覺。</li>
        </ul>
      </div>
    `,
    recommendation: {
      type: 'share',
      badge: '飼主日常筆記｜純粹分享',
      productName: '每日 15 分鐘低挫折嗅聞互動',
      review:
        '持續每天晚飯後陪 Mini 奶奶玩 15 分鐘嗅聞尋寶後，最明顯的改變是牠晚上變得很好睡，半夜起來焦慮繞圈或嗚咽的次數大幅減少，白天精神也跟著變好了。',
      noteText: '本篇為日常照護方法分享，文內無特定販售商品。'
    }
  },
  {
    id: 'adult-dog-safe-chew-toys',
    title: '從成犬開始存老本：耐咬舒壓玩具怎麼挑才不傷牙？差點害羋芙裂齒後的護齒反思',
    category: '飲食與日常保養',
    date: '2026.11.30',
    readTime: '約 5 分鐘閱讀',
    isDealerPick: false,
    summary:
      '許多高齡犬到了老年才出現牙齒磨損或被迫拔牙，往往與年輕時啃咬過硬骨頭、硬塑膠有關。分享我們家保護琺瑯質的「指甲按壓測試法」與 4 歲羋芙的舒壓替代方案。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · 耐咬玩具實拍預留框',
    content: `
      <p>
        照顧 16 歲的 Mini 奶奶，讓我們每天在準備鮮食時都深深體會一件事：<strong>「老年的生活品質，有一大半取決於還有沒有一口好牙能好好吃飯。」</strong>奶奶因為年紀大了、牙齒磨損加上牙周退化，現在很多食物都必須剪碎或打成泥狀；每次看牠羨慕地望著妹妹在旁邊大口啃零食，心裡總是有點捨不得。
      </p>
      <p>
        也因為這樣，對於現在正值 4 歲壯年的羋芙，我們對「口腔與牙齒保護」格外小心。以前剛養狗時總有一種迷思，覺得買越硬的牛膝骨、鹿角、風乾大骨或硬尼龍玩具，讓狗狗啃越久越耐咬、順便還能潔牙。直到有一次帶羋芙做例行口腔檢查，牙科獸醫看著牠的第四前臼齒提醒我們：<strong>「這顆牙表面已經有細微的受力痕跡了，再繼續啃太硬的東西，很容易直接發生『板塊狀裂齒』，到時候就只能拔牙或做根管治療。」</strong>
      </p>

      <h3>別用牙齒去硬碰硬！買玩具前必做的「2 個安全測試」</h3>
      <p>
        那次看診真的把我們嚇出一身冷汗，回家立刻把櫃子裡所有硬梆梆的骨頭與塑膠玩具全部清掉。獸醫教了我們兩個非常直覺的判斷標準，現在我們幫羋芙挑任何耐咬或潔牙玩具前，一定會先親自測試過：
      </p>

      <div class="article-tip-box">
        <p class="article-tip-title">不傷琺瑯質的 2 個快速安全測試</p>
        <ul class="article-tip-list">
          <li><strong>大拇指指甲按壓測試：</strong>拿著玩具，用大拇指指甲用力按壓表面。如果完全壓不出一點點凹痕、感覺像石頭一樣死硬，代表它的硬度已經超過犬齒能安全承受的範圍。</li>
          <li><strong>膝蓋骨輕敲測試：</strong>拿玩具輕輕敲一下自己的膝蓋骨，如果敲下去會讓你覺得「好痛！」，那就千萬不要讓狗狗用牙齒去全力啃咬。</li>
        </ul>
      </div>

      <h3>用「舔食與彈性咀嚼」取代死命啃咬，同樣超級舒壓</h3>
      <p>
        把硬骨頭戒掉之後，該怎麼滿足 4 歲羋芙旺盛的啃咬慾望與精力呢？我們現在改選用<strong>「高彈性食品級天然橡膠」</strong>或<strong>「可填充泥狀食物的漏食玩具」</strong>。我們會把無糖優格、南瓜泥或鮮食肉泥塞進有彈性的橡膠玩具裡，放進冷凍庫稍微冰鎮定型後再給羋芙。
      </p>
      <p>
        這樣一來，羋芙需要花上 20～30 分鐘專心用舌頭舔食、搭配溫和有彈性的咀嚼，大腦分泌腦內啡的舒壓效果完全不輸啃骨頭，卻再也不用擔心咬斷牙齒。把健康的牙齒好好存下來，才能陪牠一路快樂吃到 16 歲以後！
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '飼主日常筆記｜純粹分享',
      productName: '護齒挑選黃金標準：彈性優於過硬',
      review:
        '從 4 歲成犬階段就建立「不啃硬骨、改用彈性橡膠與舔食舒壓」的習慣，是我們陪伴 16 歲老犬後最慶幸早點學會的保本觀念。',
      noteText: '本篇為成犬口腔保養觀念分享，無販售特定玩具商品。'
    }
  },

  },

  /* ==================== 新增 11 篇照護專欄（保留圖片預留框） ==================== */
  {
    id: 'pawzler-nosework-puzzle',
    title: '【益智嗅聞】不只是消耗體力！從 4 歲成犬到 16 歲老犬的嗅聞玩具優勢（PAWZLER 益智拼圖實測）',
    category: '嗅聞與防失智',
    date: '2026.12.01',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: false,
    summary:
      '模組化益智拼圖如何同時滿足 4 歲羋芙的狩獵本能，又成為 16 歲 Mini 奶奶每天最溫柔的防失智大腦互動？雙犬實測 PAWZLER 的優點解析。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · PAWZLER 雙犬實測預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>活化大腦神經迴路，延緩高齡犬認知功能退化。</li>
          <li>提供精神專注出口，有效舒緩分離焦慮與無聊情緒。</li>
          <li>安全、低衝擊的室內運動，下雨天或不適合久走時也能放電。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        對於精力旺盛的 4 歲羋芙來說，PAWZLER 這類模組化嗅聞拼圖是下雨天消耗精力的神隊友，透過撥動與推開機關獲得零食，能滿足牠的狩獵本能並穩定情緒；而對 16 歲的 Mini 奶奶而言，老犬雖然體力大不如前，但嗅覺依然敏銳。
      </p>
      <p>
        不需要劇烈跑跳，只要趴在墊子上動動鼻子與前腳，就能刺激大腦迴路，是我們每天陪伴奶奶預防失智最溫柔的互動時光。
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '好物推薦參考｜純粹分享',
      productName: 'PAWZLER 模組化益智拼圖玩具',
      review:
        '可自由組合不同難度機關，能依照 4 歲成犬與 16 歲高齡犬的能力隨時調整關卡配置，不會讓老犬感到挫敗。',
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
      '臘腸犬因身形較長，脊椎與四肢保養是一輩子的課題。分享帶 4 歲羋芙與 16 歲 Mini 奶奶定期進行專業寵物按摩與體態照護的改變。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · 按摩與復健照護預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>深層放鬆因長期跑跳或老齡代償而緊繃的肌群。</li>
          <li>促進末梢血液循環，舒緩手腳冰冷與關節僵硬。</li>
          <li>減輕脊椎與四肢關節的代償壓力，維持活動舒適度。</li>
          <li>透過觸診與觀察，及早察覺身體肌肉或關節的微小異狀。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        臘腸犬因為身形長，脊椎與四肢關節的保養是一輩子的功課。我們定期帶兩姊妹前往專業的寵物按摩與體態工作室（如 IG：<strong>@little_tail_2024 小尾巴</strong>）。
      </p>
      <p>
        4 歲的羋芙透過定期深層肌肉放鬆，釋放平時跑跳累積的緊繃；16 歲的 Mini 奶奶則仰賴老師輕柔的復健按摩，舒緩高齡關節僵硬與肌力流失的不適。每次按完回家，都能看到奶奶睡得特別沉穩安詳。
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '專業照護紀錄｜純粹分享',
      productName: '寵物按摩與體態工作室｜IG：@little_tail_2024 小尾巴',
      review:
        '定期讓專業老師評估肌肉張力與關節活動度，再搭配居家的日常輕柔撫觸，對長身形臘腸犬的老年生活品質幫助非常大。',
      noteText: '純粹實際體驗心得分享，可於 Instagram 搜尋 @little_tail_2024 了解。'
    }
  },
  {
    id: 'dog-swimming-hydrotherapy',
    title: '【低衝擊運動】在水裡找回輕盈的步伐：狗狗游泳與水療的五大優勢',
    category: '關節復健與運動',
    date: '2026.12.01',
    readTime: '約 4 分鐘閱讀',
    isDealerPick: false,
    summary:
      '陸地跑跳對臘腸犬腰椎負擔不小，游泳與溫水療卻能利用浮力與水阻，讓 4 歲羋芙鍛鍊核心、讓 16 歲 Mini 奶奶在無重力下維持後腿肌力。',
    coverImageUrl: '',
    placeholderLabel: 'PHOTO PLACEHOLDER · 溫水游泳與水療預留框',
    content: `
      <h3>核心優點</h3>
      <div class="article-tip-box">
        <ul class="article-tip-list">
          <li>水的浮力能大幅減輕關節與脊椎負重，避免地面撞擊傷害。</li>
          <li>水的阻力能溫和而均勻地訓練背部與核心肌群。</li>
          <li>提升心肺耐力與基礎代謝率，維持理想體態。</li>
          <li>幫助術後恢復期或關節退化的高齡犬維持行動力與肌肉量。</li>
          <li>溫水環境有助於放鬆緊繃筋骨，減少運動後痠痛。</li>
        </ul>
      </div>

      <h3>雙犬實測心得：4 歲羋芙 × 16 歲 Mini 奶奶</h3>
      <p>
        陸地上的跑跳對臘腸犬的腰椎其實是不小的負擔，因此「游泳」是我們非常推崇的運動。4 歲的羋芙在水中能盡情伸展四肢，安全地鍛鍊背部與核心肌肉。
      </p>
      <p>
        對關節退化的 16 歲 Mini 奶奶來說，溫水游泳更是難得的「無重力時刻」，在水的支撐下，奶奶能不費力地擺動後腿，維持肌肉量卻不傷關節。
      </p>
    `,
    recommendation: {
      type: 'share',
      badge: '低衝擊運動筆記｜純粹分享',
      productName: '高齡犬水療提醒：穿戴救生衣與全程陪伴',
      review:
        '建議高齡犬下水務必選擇水溫適中的室內溫水池，並穿戴合身支撐性佳的寵物救生衣、控制單次下水時間，結束後徹底吹乾並做好保暖。',
      noteText: '本篇為運動與水療照護經驗分享，無特定商品銷售。'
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
