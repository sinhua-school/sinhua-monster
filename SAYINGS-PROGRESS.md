## 2026-12-18 art10：91～100 生成插畫已驗收並正式上線

基底 main `1a3894ca7020ce12615f956bf506074b281f043f`。本批新增插畫10張、新增語句0項；原100題答案、難度、逐字注音、意思與例句逐欄比對保留。10張以圖片生成工具獨立製作，必要中文字用SVG疊加。第95題重製明確仰躺的人偶及翻倒木馬；第99題調整文字避免覆蓋頭部。

|ID|語句／圖檔|來源|逐題檢核|發布提交／狀態|
|---|---|---|---|---|
|rebus-v1-91|鶴立雞群／rebus-art-091.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=19221)|一隻白鶴、五隻雞，完整輪廓與高矮對比；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-92|魚目混珠／rebus-art-092.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=44251)|珍珠中一顆魚眼象徵珠，魚的局部示意有因果連結；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-93|羊入虎口／rebus-art-093.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=42244)|羊朝虎嘴形洞口前進；童話道具，無血腥；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-94|雞飛狗跳／rebus-art-094.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=21323)|雞飛起、狗跳起，主體分離完整；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-95|人仰馬翻／rebus-art-095.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=36182)|人偶仰躺、木馬四腳朝上；首稿已重製；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-96|大材小用／rebus-art-096.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=7344)|大材、小用以精確SVG文字及大小對比；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-97|小題大作／rebus-art-097.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=26983)|小題、大作以精確SVG文字及大小對比；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-98|大驚小怪／rebus-art-098.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=7191)|大驚、小怪以精確SVG文字及大小對比；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-99|東張西望／rebus-art-099.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=9790)|左西右東、張望方向明確；文字移到人物兩側，避免壓頭；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|
|rebus-v1-100|東倒西歪／rebus-art-100.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=9763)|東倒轉180度、西傾斜18度，精確SVG文字；唯一答案、選項與逐字注音通過|`c0c0f92`／已上線|

來源核對日期2026-12-18。僅登錄有依據的異文，未把「雞犬不寧」等近義詞當作異文。提示及解圖自行撰寫，區分玩具／象徵字謎與成語意義。

驗證：`test-idiom-art10.cjs` 保留100題原欄位、唯一ID／選項／注音／圖檔與來源；`test-sayings.cjs` 保留120個不同項目、四分類與三類平衡；`test-sorting.cjs` 保留現有分貨題庫。`test-idiom-art10-browser.cjs` 六尺寸390×664、844×390、768×940、1024×650、1366×900、1920×1080共60次指定題作答→解說→下一題、限時閱讀停表、完整方形圖與44px選項及返回；`test-idiom-art10-settlement.cjs` 固定5題完整結算、限時解說超過局時長仍停表、恢復後結算、隔離存儲重整保留。測試指定題由測試程式置入，作答／下一題使用實際點擊；屬Chromium瀏覽器模擬，非iPad/iPhone實機，也不是六模式全站驗收。

目前生成插畫正式驗收：成語100/100、歇後語10/30、俗語／格言10/30，共120/160（75%）。原100題圖卡齊備；下一批擴充歇後語11～20（既有10+10均有圖），其後與俗語／格言交替。原有語句120項，尚缺40則新語句。

GitHub連接器寫入回覆403，已確認網頁現有登入可用；僅上傳本批差異，發布前同步主線，不force push，不修改其他任務。

發布提交：`c0c0f929182124e2ffb25223cd527477f9c8539a`。GitHub Pages [run 50284382204](https://github.com/sinhua-school/sinhua-monster/actions/runs/50284382204) completed/success。正式站20個本批檔案逐位元組比對一致（含10張WebP、index與程式）。正式操作四分類切換顯示100／10／10／120項；實際自然抽到第98題〈大驚小怪〉，新圖完整、精確驚／怪大小線索可見，答對後顯示新解圖、原意思與例句及教育部來源；閱讀計時維持11.5秒，點下一題後11.8秒繼續。注音開關、返回首頁通過。正式站未完成結算、不新增排行／印章／建設，首頁仍13印章、13／15局；完整結算用隔離本機測試。

發布前同步確認main仍為基底1a3894c，20檔差異上傳後已fetch並逐檔核對遠端提交；此紀錄更新只補部署結果，不另增題。其他任務、題庫、評分及排程均未修改。尚未完成全160項，繼續原排程，不停用。

---

# 妙語題庫與圖像化進度

最新（2026-12-04）：art2已上線，圖像化40/160（成語20/100、歇後語10/30、俗語／格言10/30）。現有120項。下一批成語21–30；下列sayings1為歷史記錄。

更新：2026-12-03（Asia/Taipei），批次 sayings1。

## 範圍與續作

現有成語100題全數保留，原答案、難度、注音、意思、例句不變。本批新增歇後語10題、俗語／格言10題，合計120題；新增20題皆有真正生成插畫。長期目標160題（成語100＋歇後語30＋俗語／格言30），尚未新增的40題不得計入現有題數。

成語圖像化仍為10/100，詳見 [IDIOM-ART-PROGRESS.md](IDIOM-ART-PROGRESS.md)。合計圖像化30/120（已部署驗證）。下一批先做 rebus-v1-11～20；先補完既有100題，再交替新增 xiehou-v1-11～30、proverb-v1-11～30，每批10題，避免重製。

原自動排程 Automation_41357a5d915c8191842711c93f6a23b7 已整併為「妙語圖卡與題庫更新」，恢復啟用、每日臺灣時間約19:00，下次2026-12-04。每批須讀最新遠端程式與本檔、測試、發布並確認；不得覆蓋其他美術與題庫更新。完成160題後回報且不重複製作。

## 內容與圖像檢核

來源逐題記在 sayings-data.js 的 sourceUrl、sourceTitle、sourceNote、checkedAt。意思、例句及說明為兒童化改寫。常見異說另存 aliases，不放入錯誤選項；滿招損、千里之行等以「俗語／格言」分類，不全部標為諺語。

圖片由 image_gen 各題獨立生成，奶油色簡潔背景、水彩卡通、青綠與暖色一致風格；768×768 WebP，完整顯示不裁切，無完整答案文字。逐張檢查數量、位置、動作、邏輯與答案。擀麵杖第一稿錯畫出風已重製；人心齊第一稿手部貼邊已重製。解圖按最終圖修訂，不把插畫當成字面事實。

|ID|語句|圖檔|檢核結果|發布狀態|
|---|---|---|---|---|
|xiehou-v1-1|竹籃打水——一場空。|xiehou-v1-1.webp|通過：水從竹籃的縫隙漏光，籃裡什麼也留不住，用來比喻白忙一場。|已上線（sayings1）|
|xiehou-v1-2|肉包子打狗——有去無回。|xiehou-v1-2.webp|通過：狗叼著包子走遠，包子回不來，借來比喻送出後收不回來。這是語句比喻，不是鼓勵打狗。|已上線（sayings1）|
|xiehou-v1-3|熱鍋上螞蟻——走投無路。|xiehou-v1-3.webp|通過：螞蟻在熱鍋上著急地四處找路，表示陷入困境、找不到出路。|已上線（sayings1）|
|xiehou-v1-4|芝麻開花——節節高。|xiehou-v1-4.webp|通過：芝麻花沿著莖由下往上逐步開放，借來比喻一步步進步。|已上線（sayings1）|
|xiehou-v1-5|鐵公雞——一毛不拔。|xiehou-v1-5.webp|通過：公雞全身是硬鐵，羽毛拔不下來；借來比喻過度吝嗇，不是把節省都說成小氣。|已上線（sayings1）|
|xiehou-v1-6|泥菩薩過江——自身難保。|xiehou-v1-6.webp|通過：未燒製的泥塑遇水會散開，連自己也難保住，借來比喻無力再照顧別人。|已上線（sayings1）|
|xiehou-v1-7|八仙過海——各顯神通。|xiehou-v1-7.webp|通過：八位仙人各用不同的寶物渡海，表示每個人都發揮自己的本領。|已上線（sayings1）|
|xiehou-v1-8|黃鼠狼給雞拜年——沒安好心。|xiehou-v1-8.webp|通過：黃鼠狼表面向雞問好，卻露出想吃雞的眼神，雞留在門內警戒，提示假裝好意、另有目的。|已上線（sayings1）|
|xiehou-v1-9|狗拿耗子——多管閒事。|xiehou-v1-9.webp|通過：俗語把看門交給狗、捉鼠交給貓；狗插手捉鼠，借來說不必要的干涉。遇到危險時主動求助，不算多管閒事。|已上線（sayings1）|
|xiehou-v1-10|擀麵杖吹火——一竅不通。|xiehou-v1-10.webp|通過：擀麵杖是實心木棒，沒有孔洞可吹氣，借來比喻完全不懂。畫面只是語句示意，不要模仿玩火。|已上線（sayings1）|
|proverb-v1-1|一分耕耘，一分收穫。|proverb-v1-1.webp|通過：先照顧菜苗，再看見收成，提醒我們用行動累積成果，不是保證努力就一定成功。|已上線（sayings1）|
|proverb-v1-2|種瓜得瓜，種豆得豆。|proverb-v1-2.webp|通過：瓜苗結出瓜，豆苗結出豆，表示起因與結果有關。這是生活比喻，不能把所有遭遇都怪在個人身上。|已上線（sayings1）|
|proverb-v1-3|前人種樹，後人乘涼。|proverb-v1-3.webp|通過：前面的人種下樹苗，多年後孩子們在大樹下休息，表示前人的付出造福後人。|已上線（sayings1）|
|proverb-v1-4|遠親不如近鄰。|proverb-v1-4.webp|通過：隔壁鄰居就在門口送來需要的東西，遠方房屋卻隔著山坡，表示近處的人較方便互相照應。|已上線（sayings1）|
|proverb-v1-5|滿招損，謙受益。|proverb-v1-5.webp|通過：一邊自滿而忽略作品問題，另一邊虛心聽取建議後改進，說明謙虛學習有幫助。|已上線（sayings1）|
|proverb-v1-6|路遙知馬力，日久見人心。|proverb-v1-6.webp|通過：左邊的馬走過長路，右邊朋友在路上幫忙；長路考驗耐力，相處久了才更了解人。|已上線（sayings1）|
|proverb-v1-7|人心齊，泰山移。|proverb-v1-7.webp|通過：大家用同一條繩子拉動像山一樣大的石頭，表示團結的力量，不是說人真的能把泰山搬走。|已上線（sayings1）|
|proverb-v1-8|留得青山在，不怕沒柴燒。|proverb-v1-8.webp|通過：青山上仍有健康樹木，表示留下根本就有往後的希望；這是比喻，不是鼓勵任意砍樹。|已上線（sayings1）|
|proverb-v1-9|吃一塹，長一智。|proverb-v1-9.webp|通過：先遇到挫折，再記住教訓、改變做法；「吃」不是吃東西，「塹」在這裡比喻挫折。|已上線（sayings1）|
|proverb-v1-10|千里之行，始於足下。|proverb-v1-10.webp|通過：小怪獸踏出腳下第一步，前方道路延伸很遠，表示大目標要從現在開始實做。|已上線（sayings1）|

## 測試

- node test-sayings.cjs 通過：120個唯一ID、20圖檔、題目/選項注音、來源與異說、12種分類難度範圍、混合類別均衡、原100題保持。
- Chromium iframe模擬375×664、829×390、768×940、1009×650，每個尺寸20題；選項與題幹無溢出、圖卡完整；錯答/答對、閱讀停表、下一題、限時及固定題數結算通過。不是iOS實機測試。
- 首頁→看圖猜妙語→語句類別→開始挑戰，實際點選通過。手機四選項兩欄，寬平板四選項並排；短橫屏收起夥伴列，保留看提示按鈕。
- JS語法與git diff --check通過。QA工具頁不部署。

## 發布

2026-12-03（臺灣時間）發布驗證完成。提交 b82a94c530f3209b370b02c4c1776e94e4a60e00；GitHub Pages https://github.com/sinhua-school/sinhua-monster/actions/runs/47113836895 顯示 Success，build/deploy均成功。正式站首頁分類、插畫、答對解說、閱讀停表（49秒保持不變）與下一題切換通過；20張正式圖片HTTP下載皆與本批檔案SHA-256一致。累計題庫120題、圖像化30題（原成語10＋本批20）；成語仍為10/100，下批從11起。


## art2：成語11–20（2026-12-04，臺灣時間）

基底與發布前同步：`7fb960196f4c00794c4a45b39247d858f49aaa8e`。十張獨立生成水彩插畫，縮為768×768 WebP（合計約988KB）；字形線索由SVG精確疊加。第11、16、19題改為情境／剖面圖，其餘保持原數量、位置與方向線索，十題提示與解圖同步更新。原100題答案、難度、注音、意思、例句保留；沒有新增語句，也未變動其他玩法評分。

|ID|圖片|來源|逐題檢核|發布提交／狀態|
|---|---|---|---|---|
|rebus-v1-11|rebus-art-011.webp|原題 idioms.js；原創生成插畫 art2|兩種材料、兩橋、兩車，方法不同效果相同；人物肢體完整|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-12|rebus-art-012.webp|原題 idioms.js；原創生成插畫 art2|左右各一張弓，對稱拉開；無箭、無裁切|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-13|rebus-art-013.webp|原題 idioms.js；原創生成插畫 art2|八個說字對話框圍成圓，數量及文字位置正確|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-14|rebus-art-014.webp|原題 idioms.js；原創生成插畫 art2|九格櫃中央正、下方懷；位置正確|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-15|rebus-art-015.webp|原題 idioms.js；原創生成插畫 art2|兩手舉一，底下3旋轉180度；肢體完整|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-16|rebus-art-016.webp|原題 idioms.js；原創生成插畫 art2|墨跡入木剖面，三分文字疊加；標示誇張示意|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-17|rebus-art-017.webp|原題 idioms.js；原創生成插畫 art2|三言兩語，共五框；數量及文字正確|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-18|rebus-art-018.webp|原題 idioms.js；原創生成插畫 art2|德高望重天平，左輕高右重低；修正字標位置後通過|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-19|rebus-art-019.webp|原題 idioms.js；原創生成插畫 art2|空箱變出有，原本無；避免以魔術誤解成語意思|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|
|rebus-v1-20|rebus-art-020.webp|原題 idioms.js；原創生成插畫 art2|應在屋裡、合在屋外；兩角色伸手配合，肢體完整|已上線；`f768d2c424d7cec8aed019017801bac283be7b40`|

驗證：test-sayings.cjs、test-idiom-art2.cjs、test-sorting.cjs、test-sorting-flow.cjs、JS語法與diff檢查通過。Chromium iframe模擬390×664、844×390、768×940、1024×650、1366×900，每尺寸完成十題作答→解說→下一題→結算，50次圖檔載入與解圖驗證，無橫向溢出，按鈕至少51px；固定題數與限時閱讀停表通過。不是手機或iPad實機。

狀態：art2已發布並完成正式站驗收。圖像化上線數為成語20/100、歇後語10/30、俗語／格言10/30，合計40/160；現有題庫仍120項，另40項尚未擴充。下一批rebus-v1-21～30；不重製已完成項目。


### art2 正式部署驗證

2026-12-04（臺灣時間約20:01），提交 `f768d2c424d7cec8aed019017801bac283be7b40`，Pages [run 47330206548](https://github.com/sinhua-school/sinhua-monster/actions/runs/47330206548) 顯示 Success，build/deploy成功（總49秒）。正式站 index.html、rebus-cards.js、idioms.js 及十張圖片的下載SHA-256皆與已測試檔案相同。正式站實際完成入口→成語進階→答對→閱讀停表→下一題；第14題新插畫與新解圖已目視核對，倒數閱讀期間保持不變。四類選單、100/10/10/120題數核對通過。


## art3 中斷紀錄（2026-12-06；未發布）

本批 rebus-v1-21～30 曾完成十張生成插畫、SVG字形、提示解圖整合；100題保留欄位、五尺寸50次作答與閱讀停表測試通過（瀏覽器模擬，非實機）。但GitHub連接工具無有效回應、git push缺憑證；瀏覽器上傳時Transport closed，執行環境重置，原圖檔、整合程式及未推送提交13e2f2a均無法讀取。不能算上線，須恢復或重製並重新驗收。正式遊戲仍為原版。

來源：main 79c3a4b 的 idioms.js（21～24）及 rebus-extra.js（25～30）；原答案、注音、難度、意思、例句保留。以下圖檔皆為預定名稱，尚未發布：

|ID|圖檔|已檢查構圖／待恢復|狀態|
|---|---|---|---|
|rebus-v1-21|rebus-art-021.webp|開門直接看見完整山峰|未發布|
|rebus-v1-22|rebus-art-022.webp|一眼中無人、兩人在眼外，完整肢體|未發布|
|rebus-v1-23|rebus-art-023.webp|信與疑字卡各被袋子遮一半，精確SVG裁切|未發布|
|rebus-v1-24|rebus-art-024.webp|四個空展示盒、四個空心大字；非佛教本義|未發布|
|rebus-v1-25|rebus-art-025.webp|一刀切出兩段分離斷繩|未發布|
|rebus-v1-26|rebus-art-026.webp|一塊石頭、兩隻完整小鳥|未發布|
|rebus-v1-27|rebus-art-027.webp|一支玩具箭貫穿兩個雕形紙板靶|未發布|
|rebus-v1-28|rebus-art-028.webp|小怪獸舉一次木棒，兩枚得字獎章|未發布|
|rebus-v1-29|rebus-art-029.webp|一個字、1000金價牌；非真實交易價格|未發布|
|rebus-v1-30|rebus-art-030.webp|一目、左右頁各五個行，共十行；貼邊原圖曾重製|未發布|

下一步必須先續完21～30，不跳到31～40。已驗證上線維持成語20/100、歇後語10/30、俗語／格言10/30，合計40/160；現有120語句，未擴充40項不計入。圖像風格：奶油紙底、水彩卡通、青綠輪廓、背景簡潔；必要文字程式疊加，勿印完整答案。


## art3 恢復成果（2026-12-06晚間）

第21～30題十張插畫已重新生成並整合，使用內建圖片生成。奶油紙底、水彩卡通、青綠輪廓；中文字由SVG精確疊加。每張已目視核對數量、完整肢體、方向、文字與答案關係。原100題答案、難度、注音、意思、例句均經程式對照保留；歇後語、俗語、計分與分貨資料未改。

|ID|圖片|來源|檢核|發布狀態|
|---|---|---|---|---|
|rebus-v1-21|rebus-art-021.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/idioms.js)|構圖、文字、答案通過；無|已上線並驗證（2f08fd0）|
|rebus-v1-22|rebus-art-022.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/idioms.js)|構圖、文字、答案通過；無|已上線並驗證（2f08fd0）|
|rebus-v1-23|rebus-art-023.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/idioms.js)|構圖、文字、答案通過；信／疑中心(89,162)/(231,162)，98px，上半clip至y162|已上線並驗證（2f08fd0）|
|rebus-v1-24|rebus-art-024.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/idioms.js)|構圖、文字、答案通過；四個空心大，x86/234、y82/232、100px|已上線並驗證（2f08fd0）|
|rebus-v1-25|rebus-art-025.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/rebus-extra.js)|構圖、文字、答案通過；無|已上線並驗證（2f08fd0）|
|rebus-v1-26|rebus-art-026.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/rebus-extra.js)|構圖、文字、答案通過；無|已上線並驗證（2f08fd0）|
|rebus-v1-27|rebus-art-027.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/rebus-extra.js)|構圖、文字、答案通過；無|已上線並驗證（2f08fd0）|
|rebus-v1-28|rebus-art-028.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/rebus-extra.js)|構圖、文字、答案通過；得，(49,139)/(269,139)，60px|已上線並驗證（2f08fd0）|
|rebus-v1-29|rebus-art-029.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/rebus-extra.js)|構圖、文字、答案通過；字(86,142)110px，1000金(258,152)29px|已上線並驗證（2f08fd0）|
|rebus-v1-30|rebus-art-030.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/79c3a4b88c60f1920e7ca5e5ad13d1a91a2a4bde/rebus-extra.js)|構圖、文字、答案通過；行，x148/250、y109+26*i，25px|已上線並驗證（2f08fd0）|

驗證：test-idiom-art3.cjs通過；390×664、844×390、768×940、1024×650、1366×900五尺寸共50次答對→閱讀→下一題，固定題數與限時閱讀停表、圖片載入、44px以上選項、返回通過。瀏覽器模擬，非iPad或電子白板實機。test-sorting.cjs：20主題357題保留。

目前仍以正式驗證數40/160計算；本批部署成功後才增至50/160（成語30/100、歇後語10/30、俗語／格言10/30）。下一批必須先確認本批部署，再續31～40。


### art3 正式部署驗證（2026-12-06晚間）

發布提交 `2f08fd01928254d9b34397dd3af2edaa89368467`；Pages [run 47661983390](https://github.com/sinhua-school/sinhua-monster/actions/runs/47661983390) 結果 success。正式站index.html、idioms.js、rebus-cards.js、rebus-extra.js及十張圖片SHA-256全部與測試檔一致。正式站四類選單100/10/10/120正確；實際答對→解說→倒數維持56秒→下一題通過。五尺寸50次題卡互動為本機Chromium模擬，非實機。

本批rebus-v1-21～30完成；已圖像化並上線：成語30/100、歇後語10/30、俗語／格言10/30，合計50/160。現有語句120項，仍待擴充40項。下一批依序rebus-v1-31～40，不重做21～30。


## art4：31～40 插畫整合（2026-12-07）

本批十張獨立內建生成插畫已整合；原始PNG另存工作目錄 generated_images，正式素材為根目錄 rebus-art-031.webp～040.webp（768×768、不裁切）。精確文字由SVG疊加；逐題來源、生成規格與圖檔SHA-256見 idiom-art4-manifest.json。原100題答案、難度、注音、意思與例句保留。新增語句0，現有語句仍120。保留今日 idiom-review.css 修正及題庫、美術更新。

|ID|圖檔|來源|數量／方向／文字／邏輯檢查|狀態|
|---|---|---|---|---|
|rebus-v1-31|rebus-art-031.webp|[教育部](https://dict.idioms.moe.edu.tw/idiomView.jsp?ID=549&la=0&webMd=2)|單一水流三回彎；非典故，三個右／左／右回彎；通過|已上線並驗證（dbfad0e）|
|rebus-v1-32|rebus-art-032.webp|[教育部](https://dict.revised.moe.edu.tw/dictView.jsp?ID=148541&la=0&powerMode=0)|一個完整橘子→兩個分離半圓；通過|已上線並驗證（dbfad0e）|
|rebus-v1-33|rebus-art-033.webp|[教育部](https://dict.concised.moe.edu.tw/dictView.jsp?ID=40129)|三面完整放大鏡；SVG一清二楚字數1/2，未印完整成語；通過|已上線並驗證（dbfad0e）|
|rebus-v1-34|rebus-art-034.webp|[教育部](https://dict.concised.moe.edu.tw/dictView.jsp?ID=38919)|上3人、下5人，八人完整肢體不重疊；通過|已上線並驗證（dbfad0e）|
|rebus-v1-35|rebus-art-035.webp|[教育部](https://dict.concised.moe.edu.tw/dictView.jsp?ID=38644)|中央四張面孔、外圈八方字；每個牌子一字；通過|已上線並驗證（dbfad0e）|
|rebus-v1-36|rebus-art-036.webp|[教育部](https://dict.concised.moe.edu.tw/dictView.jsp?ID=38651)|四條主路各分兩支通八房；4通8達，路線連通無交叉；通過|已上線並驗證（dbfad0e）|
|rebus-v1-37|rebus-art-037.webp|[教育部](https://dict.concised.moe.edu.tw/dictView.jsp?ID=42911)|五道獨立燈光、兩排各五色盤，共十色；通過|已上線並驗證（dbfad0e）|
|rebus-v1-38|rebus-art-038.webp|[教育部](https://dict.concised.moe.edu.tw/dictView.jsp?ID=42913)|五朵花、兩排各四門，共八門；非成語典故；通過|已上線並驗證（dbfad0e）|
|rebus-v1-39|rebus-art-039.webp|[教育部](https://dict.concised.moe.edu.tw/dictView.jsp?ID=14605)|六角色各二手二腳；六神字、中央空主位，非生理說明；通過|已上線並驗證（dbfad0e）|
|rebus-v1-40|rebus-art-040.webp|[教育部](https://dict.concised.moe.edu.tw/dictView.jsp?ID=24362)|七個手印（4+3）、八個腳印（4+4），每印五指／趾；通過|已上線並驗證（dbfad0e）|

驗證：test-idiom-art4.cjs（100題保留欄位、ID、選項、注音、10圖檔），test-sayings.cjs（120語句及均衡混合），test-sorting.cjs（20主題357題）通過。test-idiom-art4-browser.cjs：390×664、844×390、768×940、1024×650、1366×900共50次新題作答／閱讀／下一題、固定題數與限時停表、圖片連結、44px選項與無橫向溢出通過。test-idiom-review-layout.cjs：七尺寸70次閱讀流程通過，保留大圖、解說捲動和下一題可達。以上為Chromium瀏覽器模擬，非實機。

待正式部署並驗證前，累計仍是成語30/100、歇後語10/30、俗語／格言10/30＝50/160；本批成功後才改為40/100＋10/30＋10/30＝60/160。下一步先發布並核對本批，不跳批；其後41～50。


### art4 正式部署驗證（2026-12-07）

發布提交 `dbfad0ed302ffbbcda292c14eac9ae95a295b366`；Pages [run 47808160956](https://github.com/sinhua-school/sinhua-monster/actions/runs/47808160956) 已 completed/success。正式 index.html、idioms.js、rebus-cards.js、rebus-extra.js、idiom-review.css 及本批10張WebP共15個檔案SHA-256與驗證版一致。正式網站透過實際點選確認四類選單（100／10／10／120）、連續答對與下一題；實際抽到 rebus-v1-37，畫面載入 rebus-art-037.webp，五燈十色、修訂解圖、意思例句與注音呈現正常，閱讀時倒數持續維持26秒。

另在本機390×664完成5題整局結算、3秒限時局（閱讀超過3秒仍不停局、點下一題恢復後時間到結算）、既有localStorage重整保留。腳本見 test-idiom-art4-settlement.cjs。直接由命令列Chromium連正式站遇 ERR_EMPTY_RESPONSE，因此正式互動採已登入雲端瀏覽器點選驗證；未將其稱作iPad／手機實機。

累計已插畫化、驗證並上線：**成語40/100、歇後語10/30、俗語／格言10/30，共60/160**。語句總量仍120（原100＋10＋10），尚待新增40則；成語尚餘60張未插畫化。下一批 **rebus-v1-41～50**。本排程未完成總目標，保持啟用；其他排程未改動。


## art5 本機續作 checkpoint（2026-12-08，未發布）
開工及發布前同步 main 8533f73c42c6c9279f505b2deabc21da81fcc1d4。正式首頁及040圖檔雜湊與main一致。下一批41～50已生成、整合，新增語句0；未改原100題答案、難度、注音、意思、例句，也未動歇後語/俗語資料、遊戲評分或其他模式。
採內建圖片生成工具，參考032圖卡風格，每題獨立生成；精確字謎由SVG排版，主體保留完整。生成規格、來源和圖片SHA256見idiom-art5-manifest.json。45初稿箭矢跨越弓與靶面不合理，已重新生成修正。
|ID|圖檔|來源|檢查|發布|
|---|---|---|---|---|
|rebus-v1-41|rebus-art-041.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|八面鏡；中央玲瓏字加淺底提高辨識；非典故|未發布|
|rebus-v1-42|rebus-art-042.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|九牛與放大的一根毛，四肢完整|未發布|
|rebus-v1-43|rebus-art-043.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|九死路、一生路；不是機率教學|未發布|
|rebus-v1-44|rebus-art-044.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|十全字獎章、十美字花章；20字精確排版|未發布|
|rebus-v1-45|rebus-art-045.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|初稿長箭不合理已重生成；短箭留靶心，發出/命中各100次|未發布|
|rebus-v1-46|rebus-art-046.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|計畫本與計算架輔助方法/計策，1000方/100計精確標示|未發布|
|rebus-v1-47|rebus-art-047.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|兩人完整肢體、兩個對話框，1000言/10000語|未發布|
|rebus-v1-48|rebus-art-048.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|十二人示意眾人，共捧一心；10000人為符號非實際人頭數|未發布|
|rebus-v1-49|rebus-art-049.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|上下一對手與其字；可見手指合理，並說明貶義|未發布|
|rebus-v1-50|rebus-art-050.webp|[既有原題](https://github.com/sinhua-school/sinhua-monster/blob/8533f73c42c6c9279f505b2deabc21da81fcc1d4/rebus-extra.js)|老師在上學生在下，姿勢相同，行/效字配合上下方向|未發布|

驗證：test-idiom-art5.cjs通過100題保留欄位、唯一ID、唯一正解/選項、注音與10圖存在；test-sayings.cjs通過120項與混合均衡；test-sorting.cjs通過20主題357題保留。本機五尺寸390×664、844×390、768×940、1024×650、1366×900共50次答對→閱讀→下一題，固定/限時閱讀停表、完整圖像、44px選項和返回通過。Chromium模擬，非手機/iPad/電子白板實機。41中央文字對比修正後，相同五尺寸50次互動再次全數通過。
發布阻礙：GitHub create_tree 403 Resource not accessible by integration；Git CLI dry-run推送因無可用Username憑證失敗。沒有成功遠端提交、Pages run或正式互動驗證，不宣稱已上線。其他任務先前同日網頁上傳工具曾失效，未把它當作成功發布。所有改動保持本機續作，不跳至51～60。
正式已驗收累計仍為成語40/100、歇後語10/30、俗語／格言10/30，共60/160。待本批正式發布確認後才可增加到70/160。語句總數仍120，尚待擴充40則。下一步：取得有效發布管道，同步最新main、整合本批差異、重新驗證、發布及正式站操作後，才續51～60。
查詢時本任務已處於暫停狀態，未另外修改排程；其他排程未更動。


## art5 正式發布補記（2026-12-08，取代上方未發布狀態）
透過 GitHub 網頁僅上傳本批18個差異檔案，發布前再次同步確認main為8533f73。發布提交 `b375654b353e0bd75264836154ea18701c42a6f1`；Pages [run 48062278710](https://github.com/sinhua-school/sinhua-monster/actions/runs/48062278710) completed/success。遠端提交檔案與本機已驗證內容完全一致；正式站18個本批檔案SHA-256全部相符。
正式站雲端瀏覽器實際連續作答8題、閱讀及下一題；抽到 rebus-v1-48，確認載入 rebus-art-048.webp，10000人符號與十二人示意、解圖、原意思例句及注音正常；閱讀倒數維持19秒。五尺寸50次逐題驗收為先前本機Chromium模擬，非手機/iPad實機。命令列Chromium直連正式站遇ERR_EMPTY_RESPONSE，未將此測試宣稱通過，改用雲端瀏覽器正式互動驗證。
累計已插畫化、驗收並上線：成語50/100、歇後語10/30、俗語／格言10/30，共70/160。語句總數仍120，沒有新增語句。下一批rebus-v1-51～60；本次未更動任何排程狀態。

|題目ID|圖檔|發布狀態|
|---|---|---|
|rebus-v1-41|rebus-art-041.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-42|rebus-art-042.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-43|rebus-art-043.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-44|rebus-art-044.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-45|rebus-art-045.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-46|rebus-art-046.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-47|rebus-art-047.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-48|rebus-art-048.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-49|rebus-art-049.webp|b375654；Pages成功；本機逐題五尺寸通過|
|rebus-v1-50|rebus-art-050.webp|b375654；Pages成功；本機逐題五尺寸通過|


## 2026-12-10 art6 中斷補記（未發布）

本批 rebus-v1-51～60 曾生成並完成本機整合、五尺寸瀏覽器模擬，但上傳期間連線中斷且工作環境重置，十張圖片與未推送程式目前不可取回。不得沿用重置前測試宣稱現有成果可發布，亦不得跳至61～70。

逐題目標圖檔、線索檢查、失敗原因與恢復步驟已保存於 [IDIOM-ART6-RECOVERY.md](IDIOM-ART6-RECOVERY.md)，遠端保存提交 `0bf19650d55de8979dbceb5795348322cc305381`。此提交只保存紀錄，沒有新圖卡正式部署。

正式插畫驗收累計維持成語50/100、歇後語10/30、俗語／格言10/30，共70/160；既有學習內容120項。下次先恢復51～60，重新整合、驗證與發布。本次不更動排程或其他題庫。


## 2026-12-12 art6 恢復與驗收（待正式發布）

重新製作 rebus-v1-51～60 的十張生成插畫，已整合 rebus-art6.js 提示／解圖；原答案、難度、注音、意思與例句逐欄比對 main 86dea3334a872a28c4e76045cc0170d5f3101f31，全100題相同。必要中文字與箭頭由SVG精確排版，圖片本身不印完整答案。未修改妙語新增語句、其他題庫、評分或排程。

|ID|圖檔|來源與線索檢查|發布狀態|
|---|---|---|---|
|rebus-v1-51|rebus-art-051.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；熱氣球向上、梯子向下；角色肢體合理，箭頭精確疊加|本機驗收通過，待發布|
|rebus-v1-52|rebus-art-052.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；北土南雲；東西南北與天地字精確疊加，明示字謎|本機驗收通過，待發布|
|rebus-v1-53|rebus-art-053.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；高天空與深厚土層剖面，完整地平線|本機驗收通過，待發布|
|rebus-v1-54|rebus-art-054.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；天地圖卡翻轉，兩字180度排版，非倒置自然知識|本機驗收通過，待發布|
|rebus-v1-55|rebus-art-055.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；雲上無接縫衣物，放大鏡無縫布面；天字精確疊加|本機驗收通過，待發布|
|rebus-v1-56|rebus-art-056.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；大片土地僅兩人，數量與疏遠位置清楚|本機驗收通過，待發布|
|rebus-v1-57|rebus-art-057.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；完整高山與長河，遠近延伸清楚|本機驗收通過，待發布|
|rebus-v1-58|rebus-art-058.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；山嶺重疊及連續曲折水路，重讀ㄔㄨㄥˊ|本機驗收通過，待發布|
|rebus-v1-59|rebus-art-059.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；同一池底石頭前後對照，高水位遮住、低水位露出|本機驗收通過，待發布|
|rebus-v1-60|rebus-art-060.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/86dea3334a872a28c4e76045cc0170d5f3101f31/rebus-extra.js)；石頭剖面貫通孔及上下水滴，說明長時間累積|本機驗收通過，待發布|

驗證：test-idiom-art6.cjs 通過100題保留欄位、ID、唯一正解與選項、原注音及10圖連結；test-sayings.cjs 通過120項與混合均衡；test-sorting.cjs 通過20主題357題。test-idiom-art6-browser.cjs 在390×664、844×390、768×940、1024×650及1366×900完成50次逐題答對→閱讀→下一題，固定／限時閱讀停表、返回、完整圖像與44px觸控選項通過。test-idiom-art6-settlement.cjs 通過固定5題完整結算、閱讀暫停超過限時總長、恢復計時後結算及存檔重整保留。以上為Chromium瀏覽器模擬，非實機。

發布前已再次fetch確認main未變動。GitHub連接器寫入403、Git CLI缺推送憑證，改用已登入的GitHub網頁只上傳本批差異。正式commit、Pages與正式操作尚待確認，因此正式累計仍50/100成語、10/30歇後語、10/30俗語／格言，共70/160。完成本批正式驗證後才計80/160，再接續61～70；語句數仍120。


## art6 正式發布補記（2026-12-12，取代本批待發布狀態）

發布提交 `8721b74968f4997e7fa29f89799eed92b44c8f06`；[Pages run 48972657390](https://github.com/sinhua-school/sinhua-monster/actions/runs/48972657390) completed/success。僅提交本批19個差異檔案；遠端提交與本機驗收檔逐一相同，正式站19檔內容／SHA-256全部一致。

正式站雲端瀏覽器實際完成5題一局，抽到新版 rebus-v1-56 地廣人稀、rebus-v1-57 山高水長，確認使用056／057圖檔；答對顯示同步解圖、原意思例句及注音，閱讀期間時間維持3.1秒，按下一題後恢復；最後顯示5題全對、最高連擊5、21.9秒結算。五尺寸50次逐題測試為本機Chromium模擬，非手機/iPad實機。

|ID|圖檔|發布提交|驗證狀態|
|---|---|---|---|
|rebus-v1-51|rebus-art-051.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-52|rebus-art-052.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-53|rebus-art-053.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-54|rebus-art-054.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-55|rebus-art-055.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-56|rebus-art-056.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-57|rebus-art-057.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-58|rebus-art-058.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-59|rebus-art-059.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|
|rebus-v1-60|rebus-art-060.webp|8721b749|生成插畫、線索自檢、五尺寸互動、正式檔案一致；Pages成功|

累計已插畫化、驗收並上線：成語60/100、歇後語10/30、俗語／格言10/30，共80/160。既有語句120項，尚待新增40則；本批沒有新增語句。下一批 rebus-v1-61～70。不修改任何其他排程，本任務尚未全數完成。


## 2026-12-15 art7：61–70 本機驗收通過，待正式發布

以最新 main `8414616febcbec9ec048f9878315256194011e21` 為基底；本批10張生成水彩卡通插畫，必要中文字由SVG精確疊加，提示與解圖同步更新。第65題初稿船槳不清楚，已重新生成兩人合力持槳版本。原100題答案、難度、注音、意思、例句及其他題庫與評分保持不變。

|ID|圖檔|來源／檢核結果|發布狀態|
|---|---|---|---|
|rebus-v1-61|rebus-art-061.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；湖水與天空都呈現相同的淺藍色，遠處水天相接，提示水天一色。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-62|rebus-art-062.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；寬闊海面配上天空中的空心「天」字，以海闊、天空的字謎提示答案；成語也形容開闊或談話不受拘束。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-63|rebus-art-063.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；明亮太陽照著草地，柔和風線吹過花朵，表現風和日麗的好天氣。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-64|rebus-art-064.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；風從左邊吹向右邊，草葉向右彎動，用風吹、草動提示答案；成語也比喻細微的動靜。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-65|rebus-art-065.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；兩人穿救生衣，同坐一艘船，在風雨中合力划槳，提示風雨同舟，比喻共同度過困難。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-66|rebus-art-066.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；上方霜晶框寫「霜」，下方雪堆框寫「雪」，箭頭表示再加上；這是字謎，成語比喻壞情況又變得更糟，不是霜形成的科學圖。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-67|rebus-art-067.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；油滴往下落到火焰上，用火上再加油提示答案，比喻使事情更激烈或更糟；圖是象徵線索，不可模仿。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-68|rebus-art-068.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；火焰上方有三個「丈」字，向上箭頭表示冒起；用誇張字謎提示非常生氣，不是真實高度測量。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-69|rebus-art-069.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；愛心代表心裡想的，嘴巴代表說出口的話，中間不等號表示兩者不一致，提示心口不一。|本機驗收通過；待正式提交與Pages確認|
|rebus-v1-70|rebus-art-070.webp|[原題](https://github.com/sinhua-school/sinhua-monster/blob/8414616febcbec9ec048f9878315256194011e21/rebus-extra.js)；花瓣大大張開，花心是一顆愛心，用心與花盛開的組合提示非常高興；「怒放」是盛開，不是生氣。|本機驗收通過；待正式提交與Pages確認|

驗證：test-idiom-art7.cjs、test-sayings.cjs、test-sorting.cjs通過；test-idiom-art7-browser.cjs通過390×664、844×390、768×940、1024×650及1366×900共50次逐題作答→閱讀→下一題，圖片完整、選項可點、閱讀暫停及返回；test-idiom-art7-settlement.cjs通過固定5題整局、限時閱讀超過整局時長仍暫停、恢復計時後結算與重整保留舊存檔。均為Chromium瀏覽器模擬，非實機。

開工及發布前fetch確認main未變動。GitHub連接器寫入403，改用已登入GitHub網頁僅上傳本批差異。此節不代表已上線；正式累計仍為成語60/100、歇後語10/30、俗語／格言10/30，共80/160。待部署及正式互動確認後才計成語70/100、總90/160。現有語句仍120項；不新增重複語句、不改其他排程。下一批需先確認本批發布，再接71–80。


## art7 正式發布補記（2026-12-15，取代本批待發布狀態）

發布提交 `163693b56ce4abad3a33d129839124b0f155506d`；[Pages run 49536616854](https://github.com/sinhua-school/sinhua-monster/actions/runs/49536616854) completed/success。遠端19個差異檔與本機驗收檔一致，正式站19檔逐一讀取亦完全一致（含10張插畫）。

正式站雲端瀏覽器實際切換成語100題、歇後語10題、俗語／格言10題、混合120題選單；完成四局各5題的隨機作答與結算，首局5題全對、最高連擊5、21.8秒。閱讀畫面3.6秒維持不變，下一題恢復至3.9秒。正式站隨機抽查未抽中本批61–70；這10題的逐題互動驗證為本機五尺寸50次，正式站則確認對應程式與全部圖檔一致，不能稱正式站逐題人工答完61–70。非手機或iPad實機驗證。

|ID|圖檔|發布提交|檢核與狀態|
|---|---|---|---|
|rebus-v1-61|rebus-art-061.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-62|rebus-art-062.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-63|rebus-art-063.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-64|rebus-art-064.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-65|rebus-art-065.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-66|rebus-art-066.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-67|rebus-art-067.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-68|rebus-art-068.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-69|rebus-art-069.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|
|rebus-v1-70|rebus-art-070.webp|163693b|生成插畫與精確字形、線索自檢、本機五尺寸互動通過；正式圖檔一致，Pages成功|

累計插畫化驗收並上線：成語70/100、歇後語10/30、俗語／格言10/30，共90/160。現有不同學習項目120項；尚有30題成語待圖像化、40則新語句待擴充。本批沒有新增語句。下一批rebus-v1-71～80，先讀最新main與紀錄再續做。其他任務與排程未變動。


## 2026-12-16 art8：71～80 本機驗收通過，待正式發布

基底 main `68659cafa98f8086507fbd83ac5d07e72e08e0d1`；開工取得最新版本，正式站 index.html 與該版雜湊一致。本批生成10張水彩卡通插畫，第74題初稿人物貼邊，重新生成完整留白版本。數字與必要中文字採SVG精確疊加，未印完整答案。新增 rebus-art8.js，僅更新本批提示、解圖與來源；原100題答案、難度、注音、意思及例句逐欄完全保留。

|ID|圖檔|來源|線索／檢核|狀態|
|---|---|---|---|---|
|rebus-v1-71|rebus-art-071.webp|[教育部《重編國語辭典修訂本》](https://dict.revised.moe.edu.tw/dictView.jsp?ID=108879)|心形容器，中央留白疊加123；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-72|rebus-art-072.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=27613)|愛心被交纏麻線包圍；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-73|rebus-art-073.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=27650)|心形印章與相同心形印跡，箭頭指向紙張；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-74|rebus-art-074.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=32485)|完整小朋友張口說話，大空白對話框疊加章；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-75|rebus-art-075.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=27139)|微笑面具中央留白疊加刀；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-76|rebus-art-076.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=20255)|大對話框內含小對話框，兩框各疊加話；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-77|rebus-art-077.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=27348)|完整里拉琴，音字在框外，弦字標於琴身；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-78|rebus-art-078.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=41659)|單一對話框內言、框外意；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-79|rebus-art-079.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=19334)|木盤隔開黑棋和白棋；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|
|rebus-v1-80|rebus-art-080.webp|[教育部《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=307)|白紙與毛筆，黑色字精確疊加；讀音、唯一答案、同義干擾排除及圖像完整檢查通過|待正式提交與部署核對|

資料與回歸：test-idiom-art8.cjs、test-sayings.cjs、test-sorting.cjs通過，120個不同妙語項目、20主題357題分貨保留。新圖含入門3題、進階7題；本批沒有新增語句。

互動：test-idiom-art8-browser.cjs 在390×664、844×390、768×940、1024×650、1366×900、1920×1080執行60次逐題作答→閱讀→下一題，檢查圖片完整、選項至少44px、無水平溢出、閱讀停表、下一題恢復及返回。逐題測試以隔離瀏覽器狀態指定題目，再實際點擊按鈕。test-idiom-art8-settlement.cjs通過固定5題整局、限時閱讀超過整局時長仍暫停、恢復後結算及重整保留既有本機資料。以上為Chromium瀏覽器模擬，非手機／iPad實機。

目前正式累計維持成語70/100、歇後語10/30、俗語／格言10/30，共90/160。待本批正式部署及互動確認後才能計成語80/100、總100/160；現有語句仍120項。機器紀錄見 idiom-art8-manifest.json。下一步先完成本批發布核對，再接81～90，不更動其他排程。


## art8 正式發布補記（2026-12-16，取代本批待發布狀態）

發布提交 `f19a52f459ca2cdb243637b718b936b75925f894`；[Pages run 49784581377](https://github.com/sinhua-school/sinhua-monster/actions/runs/49784581377) completed/success。該run摘要的head_sha是舊觸發基底68659ca，但build job 153376216630日誌的 `git log -1 --format=%H` 明確為本批f19a52f，並列出新圖檔。遠端19個差異檔與本機驗收檔完全相同；正式站index.html、rebus-cards.js、rebus-art8.js與10張圖片，共13個執行檔／素材逐一比對SHA256全部一致。

正式站雲端瀏覽器實際切換成語100題、歇後語10題、俗語／格言10題、混合120題，選進階45題後啟動。隨機「上天入地」「九死一生」兩題答對，連擊0→1→2；閱讀時4.6秒保持不變，下一題恢復4.9秒，返回首頁通過。本次未抽中71～80；本批逐題60次與固定／限時完整局結算在隔離本機Chromium測試，不能稱正式站逐題人工答完或實機測試。正式站未完成結算，以免寫入測試排行／收藏；完整局回歸使用隔離存檔。

|ID|圖檔|發布提交|檢核與狀態|
|---|---|---|---|
|rebus-v1-71|rebus-art-071.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-72|rebus-art-072.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-73|rebus-art-073.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-74|rebus-art-074.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-75|rebus-art-075.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-76|rebus-art-076.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-77|rebus-art-077.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-78|rebus-art-078.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-79|rebus-art-079.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|
|rebus-v1-80|rebus-art-080.webp|f19a52f|生成插畫、教育部來源與讀音、精確文字及線索檢核通過；六尺寸逐題互動通過，正式圖檔一致，已上線|

累計生成插畫驗收並上線：成語80/100、歇後語10/30、俗語／格言10/30，共100/160（62.5%）。原100成語與已加入20則新語句全部保留；現有不同學習項目仍120項。本批新增插畫10張，新增語句0項。剩20題成語待圖像化、40則新語句待擴充；下一批rebus-v1-81～90。兩份進度檔與idiom-art8-manifest.json同步更新，其他任務及排程不變。


## 2026-12-17 art9：81～90 生成插畫完成並正式上線

基底 main `c87c7d4fd6df0cee2eee7dcb0ca595c38efc63a4`，經GitHub連接器核對最新主線；獨立分支 `idiom-art9`，沒有使用其他任務未提交的檔案。本批10張獨立生成水彩卡通插畫；第82題首稿月亮貼邊已重新生成。第85題「新」、箭頭與不等號採SVG精確疊加；未印完整答案。只更新圖卡、提示、解圖及來源，原100題答案、難度、注音、意思、例句逐欄保留。

|ID|語句／圖檔|來源|檢核|發布提交／狀態|
|---|---|---|---|---|
|rebus-v1-81|花好月圓／rebus-art-081.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=20062)|美麗盛開花朵與完整圓月；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-82|花前月下／rebus-art-082.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=20077)|兩人位於花叢前、月亮下，四手四腳完整；首稿月亮貼邊已重製；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-83|月下老人／rebus-art-083.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=44607)|完整白髮老人手持紅線，月亮在上方；兩手兩腳正常；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-84|日上三竿／rebus-art-084.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=35900)|三根獨立竹竿可數清，太陽在上方；象徵誇張而非測量；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-85|日新月異／rebus-art-085.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=35889)|新字位於太陽吊牌內，箭頭及不等號以SVG排版，彎月與圓月不同；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-86|月明星稀／rebus-art-086.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=44589)|明亮圓月與兩顆分散星星，沒有雜點混充星星；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-87|畫蛇添足／rebus-art-087.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=20229)|紙上蛇畫多添兩隻紅色腳，筆尖連接新增線條；刻意的圖謎非生物構造；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-88|畫龍點睛／rebus-art-088.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=20218)|筆尖確實接觸龍眼黑色眼珠，紙張及整枝筆完整；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-89|龍飛鳳舞／rebus-art-089.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=15639)|龍四足飛起，鳳凰雙翼雙足起舞，主體分離且完整；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|
|rebus-v1-90|虎頭蛇尾／rebus-art-090.webp|[教育部簡編本](https://dict.concised.moe.edu.tw/dictView.jsp?ID=19954)|虎頭接細長蛇尾，沒有第二個頭；刻意的想像動物已在解圖說明；讀音、唯一答案、干擾選項通過|`b3cff0d`／已上線|

驗證：`test-idiom-art9.cjs` 檢查100題原資料不變、唯一ID、正解、注音、來源、圖檔與同義異文不作干擾；`test-sayings.cjs` 檢查120個不同學習項目、四分類、混合三類平衡；`test-sorting.cjs` 保留20主題357題。`test-idiom-art9-browser.cjs` 於390×664、844×390、768×940、1024×650、1366×900、1920×1080執行60次逐題作答→閱讀→下一題，檢查完整圖像、選項至少44px、無橫向溢出、閱讀停表與返回。`test-idiom-art9-settlement.cjs` 完成固定5題整局、限時閱讀超過整局時長仍暫停、恢復後結算及重整存檔保留。以上使用隔離Chromium狀態，為瀏覽器模擬，非實機。

發布提交：`b3cff0d276fbbfad0a731cc1919918a4eae52912`。GitHub Pages `pages build and deployment` run [50048356693](https://github.com/sinhua-school/sinhua-monster/actions/runs/50048356693) completed/success。正式站19個本批檔案（含10張WebP）SHA-256逐檔比對相同；正式頁載入 `rebus-art9.js?v=20261217art9`。實際操作四分類選單顯示100／10／10／120題；正式抽到第84題日上三竿，確認新圖、答對解說與SVG完整呈現，閱讀停表、下一題恢復、注音開關正常。正式站僅進行未結算的操作，完整結算及存檔測試於隔離本機環境完成，不寫入正式排行榜。

Git CLI fetch遇TLS憑證鏈問題、連接器寫入403；已使用GitHub網頁只提交本批19檔差異。發布前確認main仍為基底c87c7d4，沒有覆寫其他任務或強制推送。進度文件後續提交只記錄這次驗收結果，不代表另增題目。

累計生成插畫驗收並上線：成語90/100、歇後語10/30、俗語／格言10/30，共110/160（68.75%）。現有不同學習項目仍120項；本批新增語句0、新增插畫10。尚有10題原成語待插畫、40則新語句待擴充。下一批rebus-v1-91～100；不重製完成題，不更動其他任務或排程。
