# 第四批：六位怪獸夥伴素材

2026-12-08；內建 image_gen 圖片生成工具。參考儲存庫原始 `family-poster.jpeg`，第一張以 `home-monster-v1.webp` 統一筆觸，其餘五張參考已檢查的橘色角色表。

素材位於 `companion-v1-{0..5}-{idle,encourage,correct,victory}.webp`，24 張，384×384、保留透明度，總計 854,466 bytes。六張生成的 2×2 圖片按等分格輸出 WebP，沒有以程式重畫人物。每個狀態以 contain 顯示；所有精確文字仍由 HTML 顯示。

|ID|角色|保留辨識特徵|
|---|---|---|
|0|書蟲寶|藍毛、捲觸角、黑框圓眼鏡、綠書|
|1|運動將|黃毛、白頭帶、綠球衣短褲、尾巴|
|2|詩書仙|綠毛、圓眼鏡、深綠蝴蝶結、棕書|
|3|數學王|橘毛、奶油色肚子、捲觸角|
|4|英文達|紫毛、深綠耳機、藍書|
|5|科學家|青綠毛、白袍、放大鏡|

## 生成提示規格

共同提示：Production transparent game sprite sheet, precisely 2×2 equal square cells. Original poster is character identity reference; approved orange sprite sheet is illustration/style reference. Four full-body poses of the SAME character at matching scale and baseline: upper-left friendly idle; upper-right encouraging raised fist; lower-left correct-answer smile and thumbs-up; lower-right joyful victory. Keep every full character in its own quadrant with transparent margins. Exactly two arms and two feet; intact curled antennae. Clean silhouette, fluffy fur, soft dimensional watercolor, warm dark outlines. No lettering, labels, borders or scenery. Actual transparent background.

個別提示補充：
- 0：blue bookworm, black round glasses; idle/encourage/correct hold a closed green book in the other hand; victory holds book proudly with both hands.
- 1：yellow athletic monster, white headband, green sleeveless jersey and shorts trimmed yellow, small tufted tail; no jersey lettering or number; victory both arms raised.
- 2：olive/lime green poetry monster, green round glasses and dark green bow tie; brown book with blank cover; victory holds book with both hands.
- 3：orange math monster, cream belly; no props; idle relaxed arms, encourage raised fist, correct thumbs up, victory both arms raised.
- 4：purple English monster, dark green over-ear headphones and blue book; headphones and antennae intact in all poses; victory delighted face and book held in both hands.
- 5：teal scientist, cream white lab coat with pockets, no eyewear; magnifier held down beside body for first three poses, victory raises magnifier away from face; no coat logos or lettering.

## 圖像自檢與顯示

先完成數學王代表圖並自檢，再擴展另外五位。逐張檢查原生成圖與 WebP 總覽：完整觸角與腳、兩手兩腳、書本／放大鏡持握合理、沒有多餘肢體或文字；透明底在奶油白背景合成檢查通過。不是只替換文字或漸層。

預載目前所選角色四張狀態，其他五位只在選取或顯示時讀取。答題狀態切換不新增等候時間，不改題目計時。原角色 atlas 留給既有敵人，怪獸競技場／敵人屬下一批。
