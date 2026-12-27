# pl-l4-chorobowe 接手紀錄

## 當前發布與交接狀態（2026-12-28）

- **專案版本**：`v001 · Beta`（`version.js` 為 `v001`；`data-region="PL"`，**(A) 類波蘭地區限定**；雙語 `[pl, en]`）。
- **當前狀態**：✅ **已完成開發、全套硬防線與獨立唯讀「評審團 2.1」複驗（94 / 100），已完成乾淨本機 Git 提交與 Local 清單登記並釋放鎖**。
- **GH 單線發布待辦**：**待 GH 發布員統一建倉、推送 `origin/main`、啟用 GitHub Pages 與投遞 `directory-queue`（依 `R162` + `R181`，本開發對話未執行 `gh repo create` 或 `git push`）**。

## 獨立唯讀「評審團 2.1」驗收紀錄

- **第一輪（88 / 100）**：指出 2 項 P1（填寫 12 個月明細未自動啟用月平均計算；`Reset` Toast Undo 僅 2.6s、Toast 錨定底部且 `.toast-undo` 高度 36px）與 1 項 P2（彈窗無吸頂關閉鈕、`Calc` 分頁 `shRatio = 1.61`、職場工傷口徑補註與日期防呆），均已於第一輪全數修繕。
- **第二輪複驗（94 / 100 · PASS 放行）**：
  - 維度分數：視覺品味 94 / 80/20 資訊密度 95 / 手機手感 94 / 法規與運算嚴謹度 93。
  - 合規底線 8/8 全綠：`R105`、`R110`、`R099`、`R053`、`R127`、`R130`、`R170`、`R203` 全數 PASS，**零 P0 / 零 P1**。
  - 實機指標：`1280×800` `shRatio = 1.07`、`header = 44px`；`390×844` Calc `shRatio = 1.48`、Sheet `shRatio = 1.34`、`header = 44px`、零水平溢位。
  - 留存 P2 項目（供 `v002` 參考）：① 啟用 12 個月明細時將算得均值同步顯示於 `#grossInput`；② 桌機 `1280×800` 再微縮 ~56px 達 `shRatio ≈ 1.00`；③ 非輸入區支援 `?` 快捷鍵與 `> 366` 天區間夾緊提示。

## 自動化硬防線驗證紀錄

- `node tools/prepare-preview.mjs`：產出 `v001` 與同步 `offline.html`。
- `node --test tools/verify.mjs`：**20 / 20 全數通過**（含 `(A)` PL 雙語回退、`LAW_META`、13.71% 零尾差守恆、33/14 天雇主/ZUS 拆分、Art. 45 2026 最低基數 4,147.10 PLN、`Date.UTC()` 跨夏令時天數、18 語 `directory-names.json`、`offline.html` 白名單）。
- `node ../webapp-kit/tools/stability-lint.mjs pl-l4-chorobowe --strict`：**0 error(s), 0 warn(s)**。
- `node ../webapp-kit/tools/stability-smoke.mjs pl-l4-chorobowe`：**8 / 8 關全綠**。

## 公開清單 18 語系一句話簡介草稿（R040）

> 對應 `tools/directory-names.json` 之 18 語系簡短名稱，供公開清單（`webApps`）上架使用（註明適用地區 Poland / PL）：

- `en`: Calculate Poland L4 sick leave pay (80% / 100%, −13.71% ZUS, 33/14-day employer vs ZUS split) offline. (Poland)
- `zh-TW`: 離線試算波蘭病假 L4 給付（80%／100%、扣 13.71% ZUS 社保、前 33/14 天雇主與 ZUS 分帳）。（適用波蘭）
- `zh-CN`: 离线计算波兰病假 L4 津贴（80% / 100%、扣 13.71% ZUS 社保、前 33/14 天雇主与 ZUS 分摊）。（适用波兰）
- `ja`: ポーランドの病欠 L4 給付金（80%／100%、ZUS 13.71% 控除、雇用主 33/14 日と ZUS 分担）をオフライン試算。（ポーランド対象）
- `ko`: 폴란드 병가 L4 급여(80%/100%, ZUS 13.71% 공제, 고용주 33/14일·ZUS 분담)를 오프라인에서 계산합니다. (폴란드)
- `es`: Calcula offline la baja médica L4 en Polonia (80%/100%, −13,71% ZUS y reparto 33/14 días empresa/ZUS). (Polonia)
- `pt`: Calcule offline a licença médica L4 na Polónia (80%/100%, −13,71% ZUS e divisão 33/14 dias). (Polónia)
- `fr`: Calculez hors ligne les indemnités d'arrêt maladie L4 en Pologne (80 %/100 %, −13,71 % ZUS, 33/14 j). (Pologne)
- `de`: Polnisches L4-Krankengeld offline berechnen (80 %/100 %, −13,71 % ZUS, 33/14-Tage-Aufteilung). (Polen)
- `it`: Calcola offline l'indennità di malattia L4 in Polonia (80%/100%, −13,71% ZUS, 33/14 giorni). (Polonia)
- `ru`: Офлайн-расчёт больничного L4 в Польше (80%/100%, вычет 13,71% ZUS, 33/14 дней работодатель/ZUS). (Польша)
- `tr`: Polonya L4 hastalık izni ödemesini (%80/%100, %13,71 ZUS kesintisi, 33/14 gün işveren/ZUS) çevrimdışı hesaplayın. (Polonya)
- `ar`: احسب أجر الإجازة المرضية L4 في بولندا دون اتصال (80%/100%، خصم 13.71% ZUS، تقسيم 33/14 يومًا). (بولندا)
- `hi`: पोलैंड L4 बीमारी अवकाश वेतन (80%/100%, 13.71% ZUS कटौती, 33/14 दिन विभाजन) ऑफ़लाइन गणना करें। (पोलैंड)
- `bn`: পোল্যান্ডের L4 অসুস্থতাজনিত ছুটি ভাতা (80%/100%, 13.71% ZUS, 33/14 দিন বিভাজন) অফলাইনে হিসাব করুন। (পোল্যান্ড)
- `id`: Hitung tunjangan cuti sakit L4 Polandia secara luring (80%/100%, −13,71% ZUS, pembagian 33/14 hari). (Polandia)
- `vi`: Tính trợ cấp nghỉ ốm L4 tại Ba Lan ngoại tuyến (80%/100%, trừ 13,71% ZUS, chia 33/14 ngày). (Ba Lan)
- `th`: คำนวณค่าจ้างลาป่วย L4 ของโปแลนด์แบบออฟไลน์ (80%/100%, หัก 13.71% ZUS, แบ่งจ่าย 33/14 วัน) (โปแลนด์)

## 已知實測範圍與待測項目

- **已完成**：Windows 無頭 Edge（`1280×800` 桌機、`390×844` 手機直向與 `844×390` 橫向、`stability-smoke` 8 關、`offline.html` 單檔建置與離線隔離檢查）。
- **待實機驗證**：iPhone / iPad Safari、Android Chrome 實機加入主畫面與實體 A4 列印；摘除 `Beta` 轉正式版前補齊全 18 語 UI 並過 `PERSONA-QA`。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T16:58:59.718Z
- **GitHub 儲存庫**：https://github.com/peterkuo/pl-l4-chorobowe（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/pl-l4-chorobowe/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs pl-l4-chorobowe --sync --queue` 投遞至 `webApps` 待合批收錄。
