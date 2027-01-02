'use strict';

const messages = {
  pl: {
    name: 'Polski',
    title: 'Kalkulator L4 — Zasiłek Chorobowy 2026 (PL)',
    skipToMain: 'Przejdź do kalkulatora',
    appName: 'Kalkulator L4 2026 (PL)',
    appSub: 'Polska · ZUS / Art. 92 KP · −13,71% ZUS · 80% / 100% · 33 / 14 dni',
    langLabel: 'Język',
    offlineSave: 'Wersja offline',
    offlineTitle: 'Pobierz samodzielny plik HTML do pracy offline',
    about: 'Info',
    close: 'Zamknij',
    lawBadge: 'ZUS / Art. 92 KP (2026): podstawa −13,71% ZUS · 1/30 × 80%/100% · limit 33/14 dni · min. 4 806 zł',
    msGross: 'L4 brutto',
    msDaily: 'Stawka / dz.',
    msSplit: 'Pracod. / ZUS',
    inputsHeading: 'Wynagrodzenie i parametry L4 (2026)',
    resetBtn: 'Resetuj',
    presetStd10: '8 000 zł · 10 dn.',
    presetMin2026: 'Min. 4 806 zł · 14 dn.',
    presetPreg100: '100% · 10 000 zł',
    presetAge50: '50+ · 40 dni (ZUS)',
    lblGross: 'Średnie brutto z 12 mies. (PLN)',
    hintGross: 'Średnie miesięczne wynagrodzenie brutto przed L4 (bez spacji/przecinków, np. 8000.00; płaca min. 2026: 4806.00).',
    lblDays: 'Liczba dni L4 (1–182)',
    hintDays: 'Dni kalendarzowe zwolnienia (wliczając weekendy; ustawowy limit 182 dni).',
    lblRate: 'Stawka świadczenia (% podstawy)',
    optRate80: '80% — Zwykła choroba',
    optRate100: '100% — Ciąża / wypadek',
    hintRate: '80% zwykła choroba / szpital; 100% ciąża (kod B), wypadek w drodze/pracy lub dawca komórek/narządów.',
    lblAge: 'Wiek pracownika (limit pracodawcy)',
    optAgeUnder50: '< 50 lat (33 dni)',
    optAge50Plus: '≥ 50 lat (14 dni)',
    hintAge: 'Art. 92 KP: pracodawca płaci pierwsze 33 dni w roku (<50 lat) lub 14 dni (po 50. roku życia); dalej ZUS.',
    saveToggle: 'Zapisz w tej przeglądarce',
    clearSaved: 'Usuń zapisane dane',
    confirmClear: 'Potwierdzić usunięcie?',
    cancelBtn: 'Anuluj',
    resultsHeading: 'Rozliczenie świadczenia L4 (2026)',
    copyBtn: 'Kopiuj',
    csvBtn: 'Eksport CSV',
    shareBtn: 'Udostępnij',
    printBtn: 'Drukuj A4',
    kpiGross: 'Świadczenie L4 brutto',
    kpiDaily: 'Stawka dzienna L4',
    kpiBasis: 'Podstawa (−13,71% ZUS)',
    kpiAfterNfz: 'Po składce 9% NFZ (przed PIT)',
    breakdownHeading: 'Szczegóły ustawowe (ZUS / Art. 92 KP)',
    rowZusDed: 'Składki ZUS pracownika (13,71%)',
    rowBasis: 'Podstawa wymiaru (86,29% brutto)',
    rowDaily: 'Stawka dzienna (1/30 × stawka %)',
    rowEmployer: 'Pracodawca (Art. 92 KP)',
    rowZus: 'Zasiłek z ZUS',
    rowNfz: 'Składka 9% NFZ (tylko pracodawca)',
    rowAfterNfz: 'Szacowana kwota po 9% NFZ (przed PIT)',
    daysShort: 'dn.',
    stEmployerOnly: '100% płatne przez pracodawcę (wynagrodzenie chorobowe z Art. 92 KP, ze składką 9% NFZ).',
    stSplitZus: 'Podział pracodawca + ZUS: po przekroczeniu limitu dni zasiłek przejmuje ZUS (0% NFZ).',
    errInvalidInput: 'Nieprawidłowa wartość wejściowa — sprawdź podświetlone pole',
    manualCopyLabel: 'Schowek zablokowany — zaznacz i skopiuj tekst poniżej:',
    sourcesHeading: 'Podstawa prawna (2026) i zastrzeżenia',
    caveatText: 'Dotyczy wyłącznie Polski (umowa o pracę, ZUS 2026). Stawka dzienna obliczana w jednym kroku round((podstawa/30)×%) w groszach. Nie obejmuje zaliczek PIT, PPK ani szczególnego trybu wypadku przy pracy (ZUS od 1. dnia).',
    aboutBody: 'Kalkulator offline świadczenia chorobowego L4 w Polsce (2026). Obliczenia oparte na Art. 92 Kodeksu pracy i ustawie zasiłkowej (ZUS). Dane nie są nigdzie wysyłane.',
    copied: 'Skopiowano podsumowanie.',
    shared: 'Skopiowano link (bez danych prywatnych).',
    copyFailed: 'Schowek zablokowany — użyj pola tekstowego poniżej.',
    csvDone: 'Wyeksportowano plik CSV.',
    undoNotice: 'Zmieniono dane wejściowe.',
    undoBtn: 'Cofnij',
    conflictNotice: 'Wykryto zapisane zmiany w innej karcie.',
    reloadLatest: 'Wczytaj najnowsze',
    overwriteSaved: 'Nadpisz bieżącymi',
    corruptNotice: 'Zapisane dane w przeglądarce są uszkodzone.',
    recoverDefaults: 'Odzyskaj',
    clearCorruptOnly: 'Wyczyść tylko uszkodzone',
    resetInputsToo: 'Wyczyść i zresetuj pola',
    clearFailedNotice: 'Nie udało się usunąć danych z pamięci przeglądarki.',
    retryClear: 'Ponów',
    browserUpdates: 'Automatyczne aktualizacje online',
    checkUpdate: 'Sprawdź aktualizacje',
    checking: 'Sprawdzanie…',
    latest: 'Masz najnowszą wersję.',
    updated: 'Aktualizacja gotowa. Zostanie zastosowana po ponownym otwarciu.',
    updateFailed: 'Nie udało się sprawdzić aktualizacji.',
    fixedVersion: 'Samodzielny plik HTML offline (nie aktualizuje się automatycznie).'
  },
  en: {
    name: 'English',
    title: 'Poland L4 Sick Leave Pay Calculator (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'Poland L4 Sick Pay 2026',
    appSub: 'Poland · ZUS / Art. 92 KP · −13.71% ZUS · 80% / 100% · 33 / 14 days',
    langLabel: 'Language',
    offlineSave: 'Offline HTML',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'ZUS / Art. 92 KP (2026): base −13.71% ZUS · 1/30 × 80%/100% · 33/14d cap · min wage 4,806 PLN',
    msGross: 'L4 gross',
    msDaily: 'Daily rate',
    msSplit: 'Emp / ZUS',
    inputsHeading: 'Salary & L4 Parameters (2026)',
    resetBtn: 'Reset',
    presetStd10: '8,000 PLN · 10d',
    presetMin2026: 'Min 4,806 PLN · 14d',
    presetPreg100: '100% · 10,000 PLN',
    presetAge50: 'Age 50+ · 40d (ZUS)',
    lblGross: '12-month avg gross salary (PLN)',
    hintGross: 'Average monthly gross salary before L4 (ungrouped, e.g. 8000.00; 2026 min wage: 4806.00).',
    lblDays: 'L4 sick leave days (1–182)',
    hintDays: 'Calendar days on L4 including weekends (182-day standard statutory limit).',
    lblRate: 'Benefit rate (% of base)',
    optRate80: '80% — Standard illness',
    optRate100: '100% — Pregnancy / acc.',
    hintRate: '80% standard illness/hospital; 100% pregnancy (code B), work/commute accident, or organ/cell donor.',
    lblAge: 'Employee age rule (employer cap)',
    optAgeUnder50: 'Under 50 (33 days)',
    optAge50Plus: 'Age 50+ (14 days)',
    hintAge: 'Art. 92 KP: employer pays first 33 days/year (<50) or 14 days/year (age ≥50); ZUS pays thereafter.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'L4 Sick Leave Breakdown (2026)',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiGross: 'Total L4 gross pay',
    kpiDaily: 'Daily L4 rate',
    kpiBasis: 'Calc base (−13.71% ZUS)',
    kpiAfterNfz: 'After 9% NFZ (before PIT)',
    breakdownHeading: 'Statutory Calculation Details (ZUS / Art. 92 KP)',
    rowZusDed: 'Employee ZUS deduction (13.71%)',
    rowBasis: 'Monthly calculation base (86.29% gross)',
    rowDaily: 'Daily benefit rate (1/30 × rate %)',
    rowEmployer: 'Employer sick pay (Art. 92 KP)',
    rowZus: 'ZUS sickness benefit (Zasiłek)',
    rowNfz: '9% NFZ health contrib. (employer only)',
    rowAfterNfz: 'Estimated payout after 9% NFZ (before PIT)',
    daysShort: 'd',
    stEmployerOnly: '100% paid by employer under Art. 92 KP (subject to 9% NFZ health contribution).',
    stSplitZus: 'Employer + ZUS split: ZUS takes over after the employer day cap (0% NFZ on ZUS benefit).',
    errInvalidInput: 'Invalid input — please check the highlighted field',
    manualCopyLabel: 'Clipboard blocked — select and copy text below:',
    sourcesHeading: '2026 Legal Basis & Exclusions',
    caveatText: 'Applies strictly to Poland (Umowa o pracę, ZUS 2026). Daily rate uses single-step half-up grosze rounding round((base/30)×%). Excludes PIT advances, PPK, and workplace accidents (paid 100% by ZUS from day 1).',
    aboutBody: 'Offline Poland L4 sick leave pay calculator (2026 ZUS / Kodeks pracy Art. 92). All calculations run locally in your browser with zero external data transfer.',
    copied: 'Summary copied.',
    shared: 'Clean link copied (no private inputs).',
    copyFailed: 'Clipboard blocked — use the text box below.',
    csvDone: 'CSV exported.',
    undoNotice: 'Inputs changed.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite with current',
    corruptNotice: 'Saved browser data is corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear and reset inputs',
    clearFailedNotice: 'Unable to clear browser storage.',
    retryClear: 'Retry',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Already up to date.',
    updated: 'Update saved. It applies next time you open the app.',
    updateFailed: 'Update check failed.',
    fixedVersion: 'Standalone offline HTML copy (does not auto-update).'
  },
  'zh-TW': {
    name: '繁體中文',
    title: '波蘭病假 L4 給付 2026 試算 (PL)',
    skipToMain: '跳至試算表單',
    appName: '波蘭病假 L4 試算 2026',
    appSub: '波蘭 · ZUS / 勞動法第 92 條 · 扣 13.71% ZUS · 80% / 100% · 33 / 14 天',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載可完全離線使用的單一 HTML 檔',
    about: '說明',
    close: '關閉',
    lawBadge: '2026 ZUS / Art. 92 KP：基數扣 13.71% ZUS · 日額 1/30 × 80%/100% · 雇主 33/14 天 · 最低薪 4,806 PLN',
    msGross: 'L4 給付總額',
    msDaily: '日額給付',
    msSplit: '雇主 / ZUS',
    inputsHeading: '薪資與 L4 病假參數（2026）',
    resetBtn: '重設',
    presetStd10: '8,000 PLN · 10天',
    presetMin2026: '最低薪 4,806 · 14天',
    presetPreg100: '100% · 10,000 PLN',
    presetAge50: '50歲+ · 40天(ZUS)',
    lblGross: '近 12 個月平均月薪稅前（PLN）',
    hintGross: 'L4 前 12 個月平均稅前月薪（不含千分位逗號，如 8000.00；2026 法定最低薪 4806.00）。',
    lblDays: 'L4 病假日曆天數（1–182）',
    hintDays: '包含週末之病假日曆天數（一般傷病法定上限 182 天）。',
    lblRate: '給付比例（基數 %）',
    optRate80: '80% — 一般病假',
    optRate100: '100% — 懷孕／職災／捐贈',
    hintRate: '80% 一般傷病／住院；100% 懷孕（代碼 B）、通勤或職場事故、器官或細胞捐贈。',
    lblAge: '員工年齡門檻（雇主負擔天數）',
    optAgeUnder50: '未滿 50 歲（前 33 天）',
    optAge50Plus: '年滿 50 歲（前 14 天）',
    hintAge: '勞動法第 92 條：未滿 50 歲由雇主負擔前 33 天，年滿 50 歲為前 14 天，超過後由 ZUS 接手給付。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: 'L4 病假給付試算結果（2026）',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiGross: 'L4 稅前給付總額',
    kpiDaily: 'L4 每日給付金額',
    kpiBasis: '計算基數（扣 13.71% ZUS）',
    kpiAfterNfz: '扣 9% NFZ 後（PIT 稅前）',
    breakdownHeading: '法定計算明細（ZUS / Art. 92 KP）',
    rowZusDed: '員工社會保險扣除（13.71% ZUS）',
    rowBasis: '月計算基數（86.29% 稅前薪資）',
    rowDaily: '每日給付標準（基數 ÷ 30 × 比例）',
    rowEmployer: '雇主給付（Wynagrodzenie chorobowe）',
    rowZus: 'ZUS 給付（Zasiłek chorobowy）',
    rowNfz: '9% NFZ 健保費（僅雇主給付部分）',
    rowAfterNfz: '扣 9% NFZ 後預估給付（PIT 稅前）',
    daysShort: '天',
    stEmployerOnly: '全額由雇主依勞動法第 92 條給付（須扣 9% NFZ 健保費）。',
    stSplitZus: '雇主與 ZUS 分段給付：超過雇主年度天數上限後改由 ZUS 給付（ZUS 部分免扣 NFZ）。',
    errInvalidInput: '輸入格式或範圍無效 — 請檢查標紅欄位',
    manualCopyLabel: '剪貼簿被封鎖 — 請手動全選複製下方文字：',
    sourcesHeading: '2026 法源依據與免責範圍',
    caveatText: '僅適用波蘭勞動契約（Umowa o pracę）與 2026 年 ZUS 傷病保險規定。日額採單步四捨五入至分（grosze）。未計入個人 PIT 所得稅預扣、PPK 及職場工傷（ZUS 自第 1 天全額給付）特例。',
    aboutBody: '波蘭 2026 病假 L4 給付離線試算工具，依據 ZUS 與勞動法第 92 條（Art. 92 KP）設計，所有運算均於本機瀏覽器完成，不傳送任何個人資料。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結（不含個人輸入數值）。',
    copyFailed: '剪貼簿受限 — 請使用下方文字框手動複製。',
    csvDone: '已匯出 CSV 檔案。',
    undoNotice: '輸入內容已變更。',
    undoBtn: '復原',
    conflictNotice: '偵測到其他分頁已更新儲存資料。',
    reloadLatest: '重新載入最新',
    overwriteSaved: '以目前內容覆蓋',
    corruptNotice: '瀏覽器中已存的資料格式損毀。',
    recoverDefaults: '還原',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存空間。',
    retryClear: '重試',
    browserUpdates: '連線時自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本。',
    updated: '已下載更新，將於下次開啟時套用。',
    updateFailed: '檢查更新失敗。',
    fixedVersion: '此為獨立離線 HTML 檔案，不會自動更新。'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const norm = String(tag).trim().replaceAll('_', '-');
  if (Object.hasOwn(messages, norm)) return norm;
  const low = norm.toLowerCase();
  if (low.startsWith('zh')) return 'zh-TW';
  const base = low.split('-')[0];
  if (Object.hasOwn(messages, base)) return base;
  return null;
}

function detectLanguage(preferences, language) {
  const list = Array.isArray(preferences) ? preferences : [language];
  for (const tag of list) {
    const m = matchLanguage(tag);
    if (m) return m;
  }
  return 'pl';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') {
  module.exports = { messages, matchLanguage, detectLanguage };
}
