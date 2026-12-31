/* ==========================================================================
   PharmaShift Reusable Real-App Phone Engine
   Renders authentic HTML/CSS/JS screens extracted read-only from shift repo
   inside a realistic HTML/CSS 3D iPhone frame on an isolated 393x852 viewport.
   Includes real Invoice Report Sheet (.sheet) + real Home Income Chart (incCard).
   ========================================================================== */
(function (global) {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var captureMode = params.get("capture");
  if (captureMode === "viewport") {
    document.documentElement.setAttribute("data-capture", "viewport");
  }
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var uidCounter = 0;

  var LOGO = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="40" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-dasharray="190 62" transform="rotate(-60 60 60)"/><g transform="rotate(45 60 60)"><rect x="50" y="36" width="20" height="48" rx="10" fill="currentColor" opacity=".5"/><path d="M50 60V46a10 10 0 0 1 20 0V60Z" fill="currentColor"/></g></svg>';

  var IC = {
    home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    avatar: '<circle cx="24" cy="18.5" r="6.5"/><path d="M11.5 37.5c1.2-6.2 6.2-9.5 12.5-9.5s11.3 3.3 12.5 9.5"/>',
    chevDown: '<path d="M6 9l6 6 6-6"/>',
    chevLeft: '<path d="M15 6l-6 6 6 6"/>',
    chevRight: '<path d="M9 6l6 6-6 6"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.8v3.6h-3.6"/>'
  };

  function faNum(n) {
    return Math.round(n).toLocaleString("fa-IR");
  }

  /* Authentic iOS Status Bar (12:44 + real iOS silent bell + pill signal + LTE + partial-fill 79 battery) */
  function buildStatusBar(uid) {
    var maskId = "psBatMask_" + uid;
    return (
      '<div class="ps-ios-status" aria-hidden="true">' +
        '<span class="ps-ios-left">' +
          '<span>12:44</span>' +
          '<svg class="ps-ios-bell" viewBox="0 0 24 24" fill="currentColor">' +
            '<path d="M12 2.4a1.25 1.25 0 0 0-1.25 1.25v.65a5.8 5.8 0 0 0-2.06.78l8.86 8.86a5.4 5.4 0 0 1-.4-2.04V10a5.85 5.85 0 0 0-3.9-5.7v-.65A1.25 1.25 0 0 0 12 2.4z"/>' +
            '<path d="M6.15 9.45V11.9c0 1.2-.42 2.25-1.15 3.1l-.5.6a.95.95 0 0 0 .73 1.56h9.65L6.15 8.43v1.02z"/>' +
            '<path d="M9.6 18.7a2.45 2.45 0 0 0 4.8 0H9.6z"/>' +
            '<path d="M3.7 3.7a1 1 0 0 1 1.42 0l15.18 15.18a1 1 0 1 1-1.42 1.42L3.7 5.12a1 1 0 0 1 0-1.42z"/>' +
          '</svg>' +
        '</span>' +
        '<span class="ps-ios-right">' +
          '<svg class="ps-ios-signal" viewBox="0 0 18 12" fill="currentColor">' +
            '<rect x="0.5" y="7" width="3" height="4.5" rx="1.5"/>' +
            '<rect x="5" y="4.8" width="3" height="6.7" rx="1.5"/>' +
            '<rect x="9.5" y="2.6" width="3" height="8.9" rx="1.5"/>' +
            '<rect x="14" y="0.5" width="3" height="11" rx="1.5" opacity="0.28"/>' +
          '</svg>' +
          '<span class="ps-ios-lte">LTE</span>' +
          '<svg class="ps-ios-battery-svg" viewBox="0 0 30 14">' +
            '<defs>' +
              '<mask id="' + maskId + '">' +
                '<rect x="0" y="0" width="26.5" height="14" rx="4.5" fill="#fff"/>' +
                '<text x="13.25" y="10.1" text-anchor="middle" fill="#000" font-family="-apple-system, BlinkMacSystemFont, \'SF Pro Text\', system-ui, sans-serif" font-size="9.2" font-weight="800" letter-spacing="-0.3">79</text>' +
              '</mask>' +
            '</defs>' +
            '<rect x="0" y="0" width="26.5" height="14" rx="4.5" fill="rgba(11,13,14,0.28)" mask="url(#' + maskId + ')"/>' +
            '<rect x="0" y="0" width="20.6" height="14" rx="4.5" fill="#0b0d0e" mask="url(#' + maskId + ')"/>' +
            '<path d="M27.8 4.4c1 .2 1.7 1.1 1.7 2.6s-.7 2.4-1.7 2.6V4.4z" fill="rgba(11,13,14,0.42)"/>' +
          '</svg>' +
        '</span>' +
      '</div>'
    );
  }

  function buildAppHeader(title, subtitle, notifCount, smallTitle) {
    return (
      '<div class="hd">' +
        '<div class="hl">' +
          '<button type="button" class="c av" aria-label="پروفایل"><svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + IC.avatar + '</svg></button>' +
          '<button type="button" class="c rb" aria-label="اعلان‌ها"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + IC.bell + '</svg>' + (notifCount ? '<i class="bd">' + faNum(notifCount) + '</i>' : '') + '</button>' +
        '</div>' +
        '<div class="t"><b' + (smallTitle ? ' class="sm-title"' : '') + '>' + title + '</b><small>' + subtitle + '</small></div>' +
        '<div class="hr">' +
          '<button type="button" class="c rb rb-help" aria-label="راهنمای این بخش">؟</button>' +
          '<button type="button" class="c rb rb-refresh" aria-label="به‌روزرسانی"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + IC.refresh + '</svg></button>' +
        '</div>' +
      '</div>'
    );
  }

  function buildPhSelector(unit, showTime) {
    return (
      '<div class="ph-sel">' +
        '<button type="button" class="chip" aria-label="انتخاب داروخانه"><span>سپید (با مؤسس)</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + IC.chevDown + '</svg></button>' +
        '<span class="usw"><div class="pl seg" data-unit-seg role="group" aria-label="واحد پول"><i class="ind"></i>' +
          '<button type="button" class="' + (unit === "r" ? "on" : "") + '" data-unit-choice="r" aria-pressed="' + (unit === "r") + '">ریال</button>' +
          '<button type="button" class="' + (unit === "t" ? "on" : "") + '" data-unit-choice="t" aria-pressed="' + (unit === "t") + '">تومان</button>' +
        '</div></span>' +
        (showTime ? '<span class="upd">آخرین: ۱۲:۴۴:۱۴</span>' : '') +
      '</div>'
    );
  }

  function buildBottomNav(role, activeTab) {
    if (role === "none") return "";
    var tabs = role === "owner"
      ? [["home", "خانه", "home", 0], ["q", "تأیید شیفت‌ها", "check", 2], ["pay", "پرداخت‌ها", "wallet", 0], ["rep", "گزارش‌ها", "doc", 0]]
      : [["home", "خانه", "home", 0], ["sh", "شیفت‌ها", "clock", 0], ["fin", "مالی", "wallet", 1], ["rep", "گزارش‌ها", "doc", 0]];
    return (
      '<nav class="nav" data-bottom-nav aria-label="منوی اپلیکیشن"><span class="nind" aria-hidden="true"></span>' +
        tabs.map(function (t) {
          return '<button type="button" class="' + (t[0] === activeTab ? "on" : "") + '" data-nav-tab="' + t[0] + '"><svg viewBox="0 0 24 24">' + IC[t[2]] + '</svg>' + t[1] + (t[3] ? '<i>' + faNum(t[3]) + '</i>' : '') + '</button>';
        }).join("") +
      '</nav>'
    );
  }

  /* Real Invoice Report Sheet (.sheet) extracted verbatim from reports.js & base.css */
  function buildRealInvoiceSheet() {
    return (
      '<div class="pbar">' +
        '<button type="button" class="p" data-demo-save="فایل PDF آماده ارسال شد ✓">ذخیره PDF / چاپ</button>' +
        '<button type="button" class="pbar-sec" data-goto-screen="report-filter">بستن</button>' +
      '</div>' +
      '<div class="sheet">' +
        '<div class="sh-h">' +
          '<div class="sh-br"><i>' + LOGO + '</i><div class="sh-k">گزارش داروخانه</div></div>' +
          '<div class="sh-n">سپید</div>' +
          '<div class="sh-m">' +
            '<div><span>مسئول فنی</span><b>آرمان نیک‌فر</b></div>' +
            '<div><span>تاریخ صدور</span><b>۱۴۰۵/۰۹/۲۲</b></div>' +
            '<div class="w2"><span>بازهٔ گزارش</span><b>از ۱۴۰۵/۰۹/۰۱ تا ۱۴۰۵/۰۹/۲۲</b></div>' +
          '</div>' +
        '</div>' +
        '<div class="sh-b">' +
          '<table>' +
            '<tr><th>تاریخ</th><th>ساعت</th><th>جایگزین</th><th>نرخ ساعتی</th><th>جمع روز (تومان)</th></tr>' +
            '<tr><td>۱۴۰۵/۰۹/۰۲</td><td><bdi dir="rtl">۱۶:۰۰–۲۲:۰۰</bdi></td><td>—</td><td>۴۵۰٬۰۰۰</td><td class="dy">۲٬۷۰۰٬۰۰۰</td></tr>' +
            '<tr><td>۱۴۰۵/۰۹/۰۴</td><td><bdi dir="rtl">۱۶:۰۰–۲۲:۰۰</bdi></td><td>—</td><td>۴۵۰٬۰۰۰</td><td class="dy">۲٬۷۰۰٬۰۰۰</td></tr>' +
            '<tr><td>۱۴۰۵/۰۹/۰۷</td><td><bdi dir="rtl">۱۶:۰۰–۲۲:۰۰</bdi></td><td>—</td><td>۴۵۰٬۰۰۰</td><td class="dy">۲٬۷۰۰٬۰۰۰</td></tr>' +
            '<tr><td>۱۴۰۵/۰۹/۰۹</td><td><bdi dir="rtl">۱۶:۰۰–۲۲:۰۰</bdi></td><td>—</td><td>۴۵۰٬۰۰۰</td><td class="dy">۲٬۷۰۰٬۰۰۰</td></tr>' +
            '<tr><td>۱۴۰۵/۰۹/۱۱</td><td><bdi dir="rtl">۱۶:۰۰–۲۲:۰۰</bdi></td><td>نیما راد</td><td>۴۵۰٬۰۰۰</td><td class="dy">۲٬۷۰۰٬۰۰۰</td></tr>' +
            '<tr><td>۱۴۰۵/۰۹/۱۴</td><td><bdi dir="rtl">۱۶:۰۰–۲۲:۰۰</bdi></td><td>—</td><td>۴۵۰٬۰۰۰</td><td class="dy">۲٬۷۰۰٬۰۰۰</td></tr>' +
          '</table>' +
          '<div class="sh-s">' +
            '<div><span>جمع کل ساعت</span><b>۴۸ ساعت</b></div>' +
            '<div class="am"><span>جمع کل مبلغ (تومان)</span><b>۲۱٬۶۰۰٬۰۰۰</b></div>' +
          '</div>' +
          '<div class="sh-g"><div>امضای مسئول فنی</div><div>امضای مؤسس / کارفرما</div></div>' +
        '</div>' +
        '<div class="sh-f">صادر شده از فارماشیفت</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     SCREEN GENERATORS — Real Extracted PharmaShift DOM & Demo Data V1
     ======================================================================== */
  var SCREENS = {
    "pharmacist-home": function () {
      return {
        role: "pharmacist",
        activeTab: "home",
        defaultUnit: "r",
        html:
          buildAppHeader("خانه", "آرمان نیک‌فر · مسئول فنی", 1) +
          buildPhSelector("r", true) +
          '<div class="card nx">' +
            '<div class="ml">شیفت بعدی</div>' +
            '<div class="r"><b>۲۳ آذر · <bdi dir="rtl">۱۶:۰۰ تا ۲۲:۰۰</bdi></b><b><span data-rial="27000000">۲۷٬۰۰۰٬۰۰۰</span> <small data-unit-label>ریال</small></b></div>' +
            '<div class="r"><small>سپید · ۶ ساعت</small><span class="st n">برنامه‌ریزی‌شده</span></div>' +
          '</div>' +
          '<div class="kps">' +
            '<div class="kp"><span>درآمد خالص این ماه</span><b data-rial="321475000">۳۲۱٬۴۷۵٬۰۰۰</b><small><span data-unit-label>ریال</span> — بر اساس ماه شیفت — <span dir="ltr" style="unicode-bidi:isolate">▼ ۳۰٪</span> نسبت به ماه قبل تا همین روز</small></div>' +
            '<div class="kp"><span>ساعت کارکرد آذر</span><b>۸۴<i class="hu"> ساعت</i></b><small>۱۵ شیفت تأییدشده</small></div>' +
            '<div class="kp"><span>کارکرد ناخالص این ماه</span><b data-rial="238500000">۲۳۸٬۵۰۰٬۰۰۰</b><small><span data-unit-label>ریال</span> — ۲ شیفت در انتظار تأیید — شامل <span data-rial="22500000">۲۲٬۵۰۰٬۰۰۰</span> برای جایگزین</small></div>' +
            '<div class="kp"><span>مانده مطالبات</span><b data-rial="170775000">۱۷۰٬۷۷۵٬۰۰۰</b><small><span data-unit-label>ریال</span> — شامل مانده انتقالی</small></div>' +
            '<section class="kp projection-card"><span>برآورد درآمد تا پایان ماه</span><b data-rial="346500000">۳۴۶٬۵۰۰٬۰۰۰</b><small><span data-unit-label>ریال</span> · سپید · غیرقطعی</small><details><summary>جزئیات</summary><div class="projection-detail-list"><span>تأییدشده: <span data-rial="216000000">۲۱۶٬۰۰۰٬۰۰۰</span></span><span>در انتظار تأیید: <span data-rial="22500000">۲۲٬۵۰۰٬۰۰۰</span></span><span>برنامه آینده: <span data-rial="108000000">۱۰۸٬۰۰۰٬۰۰۰</span></span></div></details></section>' +
            '<div class="kp warn"><span>پرداخت در انتظار تأیید شما</span><b>۱</b></div>' +
          '</div>' +
          '<div class="card ps-cal-card">' +
            '<div class="ml">تقویم شیفت‌ها</div>' +
            '<div class="cpc" data-cal-chips>' +
              '<button type="button" class="cpb all on"><span>همه</span></button>' +
              '<button type="button" class="cpb on" data-p="aban" style="--c:#BDD7ED"><i></i><span>آبان</span></button>' +
              '<button type="button" class="cpb on" data-p="mehr" style="--c:#D0C4E8"><i></i><span>مهر</span></button>' +
              '<button type="button" class="cpb on" data-p="bahar" style="--c:#F2C9B0"><i></i><span>بهار</span></button>' +
              '<button type="button" class="cpb on" data-p="sepid" style="--c:#B8DDD0"><i></i><span>سپید</span></button>' +
            '</div>' +
          '</div>'
      };
    },

    "pharmacist-calendar": function () {
      var days = [
        [1, "aban", "pst"], [2, "sepid", "pst"], [3, "mehr", "pst"], [4, "sepid", "pst"], [5, "bahar", "pst"], [6, "", "pst"],
        [7, "sepid", "pst"], [8, "aban", "pst"], [9, "sepid", "pst"], [10, "mehr", "pst"], [11, "sepid", "pst"], [12, "bahar", "pst"], [13, "", "pst"],
        [14, "sepid", "pst"], [15, "aban", "pst"], [16, "sepid", "pst"], [17, "mehr", "pst"], [18, "sepid", "pst"], [19, "bahar", "pst"], [20, "", "pst"],
        [21, "sepid", "pst"], [22, "aban", "n tdy"], [23, "sepid", "n sel"], [24, "mehr", "n"], [25, "sepid", "n"], [26, "bahar", "n"], [27, "", ""],
        [28, "sepid", "n"], [29, "aban", "n"], [30, "sepid", "n"]
      ];
      var colMap = { sepid: "#B8DDD0", aban: "#BDD7ED", mehr: "#D0C4E8", bahar: "#F2C9B0" };
      var cells = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map(function (h) { return '<div class="h">' + h + '</div>'; }).join("") +
        '<div></div>' +
        days.map(function (d) {
          var dot = d[1] ? '<span class="cdt"><u data-dot-p="' + d[1] + '" style="background:' + colMap[d[1]] + '"></u></span>' : '';
          return '<button type="button" class="d ' + d[2] + '" data-cal-day="' + d[0] + '" data-day-ph="' + d[1] + '">' + faNum(d[0]) + dot + '</button>';
        }).join("");

      return {
        role: "pharmacist",
        activeTab: "home",
        defaultUnit: "t",
        html:
          buildAppHeader("خانه", "آرمان نیک‌فر · مسئول فنی", 1) +
          buildPhSelector("t", false) +
          '<div class="card">' +
            '<div class="ml">تقویم شیفت‌ها</div>' +
            '<div class="cpc tight" data-cal-chips>' +
              '<button type="button" class="cpb all on"><span>همه</span></button>' +
              '<button type="button" class="cpb on" data-p="aban" style="--c:#BDD7ED"><i></i><span>آبان</span></button>' +
              '<button type="button" class="cpb on" data-p="mehr" style="--c:#D0C4E8"><i></i><span>مهر</span></button>' +
              '<button type="button" class="cpb on" data-p="bahar" style="--c:#F2C9B0"><i></i><span>بهار</span></button>' +
              '<button type="button" class="cpb on" data-p="sepid" style="--c:#B8DDD0"><i></i><span>سپید</span></button>' +
            '</div>' +
            '<div class="cn">' +
              '<button type="button" aria-label="ماه قبل"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2">' + IC.chevRight + '</svg></button>' +
              '<b>آذر <span class="yr">۱۴۰۵</span></b>' +
              '<button type="button" aria-label="ماه بعد"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2">' + IC.chevLeft + '</svg></button>' +
            '</div>' +
            '<div class="cal" data-cal-grid>' + cells + '</div>' +
            '<div class="dls" data-cal-detail>' +
              '<div class="dh"><span>۲۳ آذر</span><span>۱ شیفت</span></div>' +
              '<div class="dr"><div class="dm"><b class="dn"><i class="pdt" style="background:#B8DDD0"></i>سپید</b><small>۶ ساعت · ۱۶:۰۰–۲۲:۰۰</small></div><div class="dv"><b data-rial="27000000">۲٬۷۰۰٬۰۰۰</b><span class="b-tag pr">برنامه‌ریزی‌شده</span></div></div>' +
            '</div>' +
          '</div>'
      };
    },

    "shift-logging": function () {
      return {
        role: "pharmacist",
        activeTab: "sh",
        defaultUnit: "t",
        html:
          buildAppHeader("شیفت‌ها", "آرمان نیک‌فر · مسئول فنی", 1) +
          '<div class="pl seg full" data-subview-seg><i class="ind"></i>' +
            '<button type="button" class="on" data-subview="single">ثبت تک‌شیفت</button>' +
            '<button type="button" data-subview="bulk">ثبت گروهی از متن</button>' +
          '</div>' +
          '<div data-subview-panel="single">' +
            '<div class="gc">' +
              '<div class="srow"><span class="k">داروخانه</span><span class="v">سپید (با مؤسس)</span></div>' +
              '<div class="srow"><span class="k">تاریخ</span><span class="v">۲۰ آذر ۱۴۰۵</span></div>' +
              '<div class="srow"><span class="k">ساعت شروع</span><span class="v">۱۶:۰۰</span></div>' +
              '<div class="srow"><span class="k">ساعت پایان</span><span class="v">۲۲:۰۰</span></div>' +
              '<div class="srow"><span class="k">نرخ ساعتی داروخانه</span><span class="v plain">۴۵۰٬۰۰۰ تومان</span></div>' +
              '<div class="srow"><span class="k">افزودن جایگزین</span><button type="button" class="ios" data-ios-toggle aria-pressed="false" aria-label="افزودن جایگزین"></button></div>' +
            '</div>' +
            '<div class="card" style="padding:13px 15px;font-size:13px">' +
              '<span class="mu">مدت: </span><b>۶ ساعت</b><span class="mu"> — نرخ ساعتی: </span><b>۴۵۰٬۰۰۰ تومان</b><br>' +
              '<span class="mu">مبلغ شیفت: </span><b style="color:var(--pr);font-size:15px">۲٬۷۰۰٬۰۰۰ تومان</b>' +
            '</div>' +
            '<button type="button" class="p wide" data-demo-save="شیفت برای تأیید مؤسس ثبت شد ✓">ذخیره شیفت</button>' +
          '</div>' +
          '<div data-subview-panel="bulk" hidden>' +
            '<div class="bulk-box" dir="rtl">' +
              '<div class="ml" style="margin-bottom:4px">متن چسبانده‌شده از تلگرام یا واتساپ</div>' +
              '۱۴۰۵/۰۹/۲۳ ساعت ۱۴ تا ۱۶<br>۱۴۰۵/۰۹/۲۵ ساعت ۱۴ تا ۱۶<br>۱۴۰۵/۰۹/۲۷ ساعت ۱۴ تا ۱۶' +
            '</div>' +
            '<div class="gc" style="padding:4px 14px">' +
              '<div class="bulk-row"><span class="bulk-chk">✓</span><b>دوشنبه ۱۴۰۵/۰۹/۲۳</b><span class="mu">۱۴:۰۰ تا ۱۶:۰۰</span><span>سپید</span></div>' +
              '<div class="bulk-row"><span class="bulk-chk">✓</span><b>چهارشنبه ۱۴۰۵/۰۹/۲۵</b><span class="mu">۱۴:۰۰ تا ۱۶:۰۰</span><span>سپید</span></div>' +
              '<div class="bulk-row"><span class="bulk-chk">✓</span><b>جمعه ۱۴۰۵/۰۹/۲۷</b><span class="mu">۱۴:۰۰ تا ۱۶:۰۰</span><span>سپید</span></div>' +
            '</div>' +
            '<button type="button" class="p wide" data-demo-save="۳ شیفت یک‌جا پیش‌نمایش و ثبت شد ✓">ثبت شیفت‌های انتخاب‌شده (۳ مورد)</button>' +
          '</div>'
      };
    },

    "weekly-plans": function () {
      return {
        role: "pharmacist",
        activeTab: "sh",
        defaultUnit: "t",
        html:
          buildAppHeader("شیفت‌های ثابت", "آرمان نیک‌فر · مسئول فنی", 1, true) +
          buildPhSelector("t", false) +
          '<div class="gc"><div class="srow add"><span class="plus">+</span><span>ثبت شیفت ثابت جدید</span></div></div>' +
          '<div class="gt">شیفت‌های ثابت فعال</div>' +
          '<div class="card">' +
            '<div class="lr-top"><b>سپید (با مؤسس)</b><span class="b-tag ok">پذیرفته‌شده</span></div>' +
            '<small class="mu" style="display:block;margin-top:2px">۱ آبان ۱۴۰۵ تا ۳۰ آذر ۱۴۰۵ · ۱۶:۰۰ تا ۲۲:۰۰</small>' +
            '<div class="wk-days"><span class="on">ش</span><span>ی</span><span class="on">د</span><span>س</span><span class="on">چ</span><span>پ</span><span>ج</span></div>' +
            '<div class="srow" style="margin-top:8px;min-height:42px"><span class="k">نرخ توافقی</span><span class="v plain">۴۵۰٬۰۰۰ تومان / ساعت</span></div>' +
            '<div class="srow" style="min-height:42px"><span class="k">تأیید دوطرفه</span><span class="v">فعال با سارا مهرابی</span></div>' +
          '</div>' +
          '<div class="card" style="padding:13px 16px">' +
            '<div class="lr-top"><b>آبان (شخصی)</b><span class="b-tag pr">فعال</span></div>' +
            '<small class="mu" style="display:block;margin-top:2px">یکشنبه‌ها · ۰۸:۰۰ تا ۱۴:۰۰ · ۶ ساعت</small>' +
          '</div>'
      };
    },

    /* Authentic incCard() from Home (NO invented tab bar!) */
    "income-chart": function () {
      var months = [
        { k: "04", n: "تیر", tot: "۴۹٫۸ میلیون", h: 72, segs: [["#B8DDD0", 65], ["#BDD7ED", 35]], rows: [["سپید", "#B8DDD0", "۳۷٬۸۰۰٬۰۰۰"], ["آبان", "#BDD7ED", "۱۲٬۰۰۰٬۰۰۰"]] },
        { k: "05", n: "مرداد", tot: "۵۶٫۷ میلیون", h: 82, segs: [["#B8DDD0", 56], ["#BDD7ED", 24], ["#D0C4E8", 20]], rows: [["سپید", "#B8DDD0", "۳۵٬۱۰۰٬۰۰۰"], ["آبان", "#BDD7ED", "۱۲٬۰۰۰٬۰۰۰"], ["مهر", "#D0C4E8", "۹٬۶۰۰٬۰۰۰"]] },
        { k: "06", n: "شهریور", tot: "۵۹٫۷ میلیون", h: 86, segs: [["#B8DDD0", 52], ["#BDD7ED", 25], ["#D0C4E8", 23]], rows: [["سپید", "#B8DDD0", "۳۵٬۱۰۰٬۰۰۰"], ["آبان", "#BDD7ED", "۱۵٬۰۰۰٬۰۰۰"], ["مهر", "#D0C4E8", "۹٬۶۰۰٬۰۰۰"]] },
        { k: "07", n: "مهر", tot: "۶۹٫۷ میلیون", h: 100, segs: [["#B8DDD0", 48], ["#BDD7ED", 19], ["#D0C4E8", 16], ["#F2C9B0", 17]], rows: [["سپید", "#B8DDD0", "۳۵٬۱۰۰٬۰۰۰"], ["آبان", "#BDD7ED", "۱۲٬۰۰۰٬۰۰۰"], ["بهار", "#F2C9B0", "۱۳٬۰۰۰٬۰۰۰"], ["مهر", "#D0C4E8", "۹٬۶۰۰٬۰۰۰"]] },
        { k: "08", n: "آبان", tot: "۵۵٫۹ میلیون", h: 80, segs: [["#B8DDD0", 42], ["#BDD7ED", 22], ["#D0C4E8", 18], ["#F2C9B0", 18]], rows: [["سپید", "#B8DDD0", "۲۴٬۳۰۰٬۰۰۰"], ["آبان", "#BDD7ED", "۱۲٬۰۰۰٬۰۰۰"], ["بهار", "#F2C9B0", "۱۰٬۰۰۰٬۰۰۰"], ["مهر", "#D0C4E8", "۹٬۶۰۰٬۰۰۰"]] },
        { k: "09", n: "آذر", tot: "۳۲٫۱ میلیون", h: 48, segs: [["#B8DDD0", 35], ["#BDD7ED", 24], ["#D0C4E8", 21], ["#F2C9B0", 20]], rows: [["سپید", "#B8DDD0", "۱۱٬۵۰۰٬۰۰۰"], ["آبان", "#BDD7ED", "۹٬۰۰۰٬۰۰۰"], ["مهر", "#D0C4E8", "۶٬۴۰۰٬۰۰۰"], ["بهار", "#F2C9B0", "۵٬۲۰۰٬۰۰۰"]] }
      ];
      var bars = months.map(function (m, idx) {
        return (
          '<div class="cm' + (idx === 5 ? ' on' : '') + '" data-chart-month="' + idx + '">' +
            '<div class="ib"><div class="icw" style="height:' + m.h + '%"><span>' + m.tot + '</span><div class="sk">' +
              m.segs.map(function (s) { return '<i style="height:' + s[1] + '%;background:' + s[0] + '"></i>'; }).join("") +
            '</div></div></div>' +
            '<span class="cl">' + m.n + '</span>' +
          '</div>'
        );
      }).join("");

      return {
        role: "pharmacist",
        activeTab: "home",
        defaultUnit: "t",
        chartMonths: months,
        html:
          buildAppHeader("خانه", "آرمان نیک‌فر · مسئول فنی", 1) +
          buildPhSelector("t", false) +
          '<div class="card">' +
            '<b style="font-size:14.5px;display:block;line-height:1.5">درآمد ماهانه پس از کسر سهم جایگزین <span class="mu" style="font-weight:400">(بر اساس ماه شیفت)</span></b>' +
            '<div class="lg"><span><i style="background:#BDD7ED"></i>آبان</span><span><i style="background:#D0C4E8"></i>مهر</span><span><i style="background:#F2C9B0"></i>بهار</span><span><i style="background:#B8DDD0"></i>سپید</span></div>' +
            '<div class="ch ich has" data-income-chart>' + bars + '</div>' +
            '<div class="dls" data-chart-detail>' +
              '<div class="dh"><span>آذر ۱۴۰۵ · جمع ۳۲٬۱۴۷٬۵۰۰ تومان</span></div>' +
              '<div class="dr"><div class="dm"><b class="dn"><i class="pdt" style="background:#B8DDD0"></i>سپید</b></div><b>۱۱٬۵۰۰٬۰۰۰</b></div>' +
              '<div class="dr"><div class="dm"><b class="dn"><i class="pdt" style="background:#BDD7ED"></i>آبان</b></div><b>۹٬۰۰۰٬۰۰۰</b></div>' +
            '</div>' +
            '<p class="mu" style="margin:10px 0 0;font-size:11.5px;line-height:1.8">دریافتی‌های تأییدشده برای شیفت‌های هر ماه، پس از کسر سهم جایگزین. برای دیدن جزئیات، روی هر ماه بزنید.</p>' +
          '</div>'
      };
    },

    /* Authentic Printable Invoice Report Sheet (.sheet) open by default, with real "بستن" -> repPage() */
    "report-sheet": function () {
      return {
        role: "none",
        activeTab: "rep",
        isSheetView: true,
        defaultUnit: "t",
        html: buildRealInvoiceSheet()
      };
    },

    /* Authentic repPage() filter screen from reports.js — clicking "پیش‌نمایش و PDF" opens real .sheet */
    "report-filter": function () {
      return {
        role: "pharmacist",
        activeTab: "rep",
        defaultUnit: "t",
        html:
          buildAppHeader("گزارش‌ها", "آرمان نیک‌فر · مسئول فنی", 1) +
          buildPhSelector("t", false) +
          '<div class="pl seg full" data-subview-seg><i class="ind"></i>' +
            '<button type="button" class="on" data-subview="rep-ph">گزارش داروخانه</button>' +
            '<button type="button" data-subview="rep-work">کارکرد من</button>' +
          '</div>' +
          '<div data-subview-panel="rep-ph">' +
            '<div class="gc">' +
              '<div class="srow"><span class="k">از تاریخ</span><span class="v">۱ آذر ۱۴۰۵</span></div>' +
              '<div class="srow"><span class="k">تا تاریخ</span><span class="v">۲۲ آذر ۱۴۰۵</span></div>' +
            '</div>' +
            '<div class="kps">' +
              '<div class="kp"><span>تعداد شیفت</span><b>۸</b></div>' +
              '<div class="kp"><span>جمع ساعت</span><b>۴۸<i class="hu"> ساعت</i></b></div>' +
              '<div class="kp full"><span>جمع مبلغ (تومان)</span><b>۲۱٬۶۰۰٬۰۰۰</b><small>فقط شیفت‌های تأییدشدهٔ این بازه در گزارش می‌آیند.</small></div>' +
            '</div>' +
            '<button type="button" class="p wide" style="margin-bottom:8px" data-goto-screen="report-sheet">پیش‌نمایش و PDF</button>' +
            '<button type="button" class="out-btn" data-demo-save="فایل Excel آماده شد ✓">خروجی Excel</button>' +
          '</div>' +
          '<div data-subview-panel="rep-work" hidden>' +
            '<div class="gc">' +
              '<div class="srow"><span class="k">از تاریخ</span><span class="v">۱ تیر ۱۴۰۵</span></div>' +
              '<div class="srow"><span class="k">تا تاریخ</span><span class="v">۲۲ آذر ۱۴۰۵</span></div>' +
            '</div>' +
            '<div class="kps">' +
              '<div class="kp"><span>تعداد شیفت</span><b>۱۲۶</b></div>' +
              '<div class="kp"><span>جمع ساعت</span><b>۷۲۴<i class="hu"> ساعت</i></b></div>' +
              '<div class="kp full"><span>جمع مبلغ (تومان)</span><b>۳۴۰٬۲۰۰٬۰۰۰</b><small>فقط شیفت‌های تأییدشدهٔ این بازه در گزارش می‌آیند.</small></div>' +
            '</div>' +
            '<button type="button" class="p wide" style="margin-bottom:8px" data-goto-screen="report-sheet">پیش‌نمایش و PDF</button>' +
            '<button type="button" class="out-btn" data-demo-save="فایل Excel آماده شد ✓">خروجی Excel</button>' +
          '</div>'
      };
    },

    "pharmacies-substitutes": function () {
      return {
        role: "pharmacist",
        activeTab: "fin",
        defaultUnit: "t",
        html:
          buildAppHeader("داروخانه‌ها و جایگزین‌ها", "آرمان نیک‌فر · مسئول فنی", 1, true) +
          '<div class="pl seg full" data-subview-seg><i class="ind"></i>' +
            '<button type="button" class="on" data-subview="pharmacies">داروخانه‌های من (۴)</button>' +
            '<button type="button" data-subview="subs">تسویه با جایگزین‌ها</button>' +
          '</div>' +
          '<div data-subview-panel="pharmacies">' +
            '<div class="ph-card"><div class="ph-card-head"><div class="ph-card-title"><span class="ph-card-dot" style="background:#B8DDD0"></span><div><b>سپید</b><small class="mu" style="display:block;font-size:11.5px">با مؤسس · نرخ ساعتی ۴۵۰٬۰۰۰ تومان</small></div></div><span class="b-tag ok">فعال</span></div><div class="ph-card-btns"><span>یادداشت</span></div></div>' +
            '<div class="ph-card"><div class="ph-card-head"><div class="ph-card-title"><span class="ph-card-dot" style="background:#BDD7ED"></span><div><b>آبان</b><small class="mu" style="display:block;font-size:11.5px">شخصی · نرخ ساعتی ۵۰۰٬۰۰۰ تومان</small></div></div><span class="b-tag ok">فعال</span></div><div class="ph-card-btns"><span>یادداشت</span><span>ویرایش</span></div></div>' +
            '<div class="ph-card"><div class="ph-card-head"><div class="ph-card-title"><span class="ph-card-dot" style="background:#D0C4E8"></span><div><b>مهر</b><small class="mu" style="display:block;font-size:11.5px">شخصی · نرخ ساعتی ۴۸۰٬۰۰۰ تومان</small></div></div><span class="b-tag ok">فعال</span></div><div class="ph-card-btns"><span>یادداشت</span><span>ویرایش</span></div></div>' +
            '<div class="ph-card"><div class="ph-card-head"><div class="ph-card-title"><span class="ph-card-dot" style="background:#F2C9B0"></span><div><b>بهار</b><small class="mu" style="display:block;font-size:11.5px">شخصی · نرخ ساعتی ۵۲۰٬۰۰۰ تومان</small></div></div><span class="b-tag ok">فعال</span></div><div class="ph-card-btns"><span>یادداشت</span><span>ویرایش</span></div></div>' +
          '</div>' +
          '<div data-subview-panel="subs" hidden>' +
            '<div class="gt" style="margin-top:4px">حساب خصوصی جایگزین‌ها</div>' +
            '<p class="mu" style="font-size:12px;margin:0 4px 12px;line-height:1.8">حساب جایگزین‌ها کاملاً خصوصی و مجزا از پنل مؤسس نگهداری می‌شود.</p>' +
            '<div class="card">' +
              '<div class="lr-top"><b>نیما راد</b><small class="mu" dir="ltr">@demo_nima</small></div>' +
              '<small class="mu" style="display:block;margin-top:6px">مانده طلب جایگزین</small>' +
              '<b style="font-size:24px;display:block;margin:2px 0 10px">۲٬۰۰۰٬۰۰۰ <small style="font-size:13px;font-weight:600;color:var(--mu)">تومان</small></b>' +
              '<div class="srow" style="min-height:40px"><span class="k">شیفت ۲۱ آذر · سپید</span><span class="v plain">۲٬۲۵۰٬۰۰۰ تومان</span></div>' +
              '<div class="srow" style="min-height:40px"><span class="k">وضعیت تسویه</span><span class="st p">در جریان</span></div>' +
            '</div>' +
          '</div>'
      };
    },

    "owner-home": function () {
      return {
        role: "owner",
        activeTab: "home",
        defaultUnit: "t",
        html:
          buildAppHeader("خانه", "سارا مهرابی · مؤسس", 2) +
          buildPhSelector("t", false) +
          '<div class="bn"><div><small>در انتظار تأیید شما</small><b>۲ شیفت</b></div><span>بررسی ←</span></div>' +
          '<div class="card nx">' +
            '<div class="ml">شیفت بعدی</div>' +
            '<div class="r"><b>نیما راد</b><b><span data-rial="27000000">۲٬۷۰۰٬۰۰۰</span> <small data-unit-label>تومان</small></b></div>' +
            '<div class="r"><small>۲۲ آذر · ۱۶:۰۰ تا ۲۲:۰۰ · ۶ ساعت</small><span class="st n">برنامه‌ریزی‌شده</span></div>' +
          '</div>' +
          '<div class="kps">' +
            '<div class="kp"><span>پرداخت‌شده (تأییدشده)</span><b data-rial="1138275000">۱۱۳٬۸۲۷٬۵۰۰</b><small data-unit-label>تومان</small></div>' +
            '<div class="kp warn"><span>مانده قابل پرداخت</span><b data-rial="558225000">۵۵٬۸۲۲٬۵۰۰</b><small><span data-unit-label>تومان</span> — شامل مانده انتقالی</small></div>' +
          '</div>' +
          '<div class="card" style="padding:14px 16px">' +
            '<div class="ml" style="margin-bottom:6px">مانده قابل پرداخت به هر مسئول فنی</div>' +
            '<div class="dr"><div class="dm"><b class="dn">مهسا کیانی</b><small>۲۲ شیفت تأییدشده</small></div><b>۱۹٬۷۱۰٬۰۰۰</b></div>' +
            '<div class="dr"><div class="dm"><b class="dn">نیما راد</b><small>۲۱ شیفت تأییدشده</small></div><b>۱۹٬۰۳۵٬۰۰۰</b></div>' +
            '<div class="dr"><div class="dm"><b class="dn">آرمان نیک‌فر</b><small>۲۰ شیفت تأییدشده</small></div><b>۱۷٬۰۷۷٬۵۰۰</b></div>' +
          '</div>'
      };
    },

    "owner-payments": function () {
      return {
        role: "owner",
        activeTab: "pay",
        defaultUnit: "t",
        html:
          buildAppHeader("پرداخت‌ها", "سارا مهرابی · مؤسس", 2) +
          buildPhSelector("t", false) +
          '<div class="gc"><div class="srow add"><span class="plus">+</span><span>ثبت پرداخت جدید</span></div></div>' +
          '<div class="card">' +
            '<b style="display:block;font-size:14.5px;margin-bottom:8px">مانده قابل پرداخت به هر مسئول فنی</b>' +
            '<div class="dr"><div class="dm"><b class="dn">مهسا کیانی</b><small>۲۲ شیفت تأییدشده · جمع ۵۹٬۴۰۰٬۰۰۰ تومان</small></div><div class="dv"><b data-rial="197100000">۱۹٬۷۱۰٬۰۰۰</b><small class="mu">مانده قابل پرداخت</small></div></div>' +
            '<div class="dr"><div class="dm"><b class="dn">نیما راد</b><small>۲۱ شیفت تأییدشده · جمع ۵۶٬۷۰۰٬۰۰۰ تومان</small></div><div class="dv"><b data-rial="190350000">۱۹٬۰۳۵٬۰۰۰</b><small class="mu">مانده قابل پرداخت</small></div></div>' +
            '<div class="dr"><div class="dm"><b class="dn">آرمان نیک‌فر</b><small>۲۰ شیفت تأییدشده · جمع ۵۳٬۵۵۰٬۰۰۰ تومان</small></div><div class="dv"><b data-rial="170775000">۱۷٬۰۷۷٬۵۰۰</b><small class="mu">مانده قابل پرداخت</small></div></div>' +
          '</div>'
      };
    },

    "mutual-approval": function () {
      return {
        role: "owner",
        activeTab: "q",
        defaultUnit: "t",
        html:
          '<div class="pl seg full" data-subview-seg style="margin-bottom:10px"><i class="ind"></i>' +
            '<button type="button" class="on" data-subview="owner-q">نمای مؤسس · تأیید شیفت</button>' +
            '<button type="button" data-subview="ph-pay">نمای مسئول فنی · تأیید وجه</button>' +
          '</div>' +
          '<div data-subview-panel="owner-q">' +
            buildAppHeader("تأیید شیفت‌ها", "سارا مهرابی · مؤسس", 2, true) +
            '<div class="gt" style="margin-top:2px">صف تأیید شیفت‌ها (۲ مورد)</div>' +
            '<div class="lr-card" data-approval-card>' +
              '<div class="lr-top"><b>آرمان نیک‌فر</b><b>۲٬۷۰۰٬۰۰۰ <small class="mu" style="font-weight:400">تومان</small></b></div>' +
              '<small class="mu">۱۴۰۵/۰۹/۲۱ · ۱۶:۰۰ تا ۲۲:۰۰ · ۶ ساعت</small>' +
              '<div class="lr-actions"><button type="button" class="p" data-act="approve">تأیید</button><button type="button" class="d-btn" data-act="reject">رد</button></div>' +
            '</div>' +
            '<div class="lr-card" data-approval-card>' +
              '<div class="lr-top"><b>آرمان نیک‌فر</b><b>۲٬۷۰۰٬۰۰۰ <small class="mu" style="font-weight:400">تومان</small></b></div>' +
              '<small class="mu">۱۴۰۵/۰۹/۱۸ · ۱۶:۰۰ تا ۲۲:۰۰ · ۶ ساعت</small>' +
              '<div class="lr-actions"><button type="button" class="p" data-act="approve">تأیید</button><button type="button" class="d-btn" data-act="reject">رد</button></div>' +
            '</div>' +
          '</div>' +
          '<div data-subview-panel="ph-pay" hidden>' +
            buildAppHeader("مالی", "آرمان نیک‌فر · مسئول فنی", 1) +
            '<div class="kps">' +
              '<div class="kp"><span>مانده مطالبات</span><b>۱۷٬۰۷۷٬۵۰۰</b><small>تومان — شامل مانده انتقالی</small></div>' +
              '<div class="kp"><span>دریافتی تأییدشده</span><b>۳۶٬۴۷۲٬۵۰۰</b><small>تومان</small></div>' +
            '</div>' +
            '<div class="gt">در انتظار تأیید شما (۱)</div>' +
            '<div class="lr-card" data-approval-card>' +
              '<div class="lr-top"><b>۵۰۰٬۰۰۰ تومان</b><span class="b-tag wa">ثبت‌شده توسط مؤسس</span></div>' +
              '<small class="mu">۱۴۰۵/۰۹/۲۲ · داروخانهٔ سپید</small>' +
              '<div class="lr-actions"><button type="button" class="p" data-act="approve-pay">تأیید دریافت وجه</button><button type="button" class="d-btn" data-act="reject">رد</button></div>' +
            '</div>' +
          '</div>'
      };
    }
  };

  /* ========================================================================
     SHARED INDICATOR & INTERACTION WIRING
     ======================================================================== */
  function placeIndicator(container, btnSel, indSel, instant) {
    if (!container) return;
    var active = container.querySelector(btnSel);
    var ind = container.querySelector(indSel);
    if (!active || !ind) return;
    var w = active.offsetWidth;
    if (!w) return;
    if (instant) ind.style.transition = "none";
    ind.style.width = w + "px";
    ind.style.transform = "translateX(" + active.offsetLeft + "px)";
    if (indSel.indexOf("nind") !== -1) {
      ind.style.top = active.offsetTop + "px";
      ind.style.height = active.offsetHeight + "px";
      ind.style.bottom = "auto";
    }
    if (instant) {
      void ind.offsetWidth;
      ind.style.transition = "";
    }
  }

  function animateNumber(el, fromVal, toVal) {
    if (reducedMotion) {
      el.textContent = faNum(toVal);
      return;
    }
    var duration = 360, start = null;
    function tick(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = faNum(fromVal + (toVal - fromVal) * eased);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = faNum(toVal);
    }
    requestAnimationFrame(tick);
  }

  function wireViewportInteractions(vp, def, setScreenFn) {
    var currentUnit = def.defaultUnit || "r";

    function syncAll(instant) {
      vp.querySelectorAll("[data-unit-seg], [data-subview-seg]").forEach(function (seg) {
        placeIndicator(seg, ":scope > button.on", ":scope > .ind", instant);
      });
      placeIndicator(vp.querySelector("[data-bottom-nav]"), ":scope > button.on", ":scope > .nind", instant);
    }

    // Internal screen transitions (e.g. Report Filter <-> Real Invoice Sheet)
    vp.querySelectorAll("[data-goto-screen]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setScreenFn(btn.getAttribute("data-goto-screen"));
      });
    });

    // Rial / Toman segmented switch
    var unitSeg = vp.querySelector("[data-unit-seg]");
    if (unitSeg) {
      unitSeg.addEventListener("click", function (ev) {
        var btn = ev.target.closest("button[data-unit-choice]");
        if (!btn) return;
        var next = btn.getAttribute("data-unit-choice");
        if (next === currentUnit) return;
        var prevDiv = currentUnit === "t" ? 10 : 1;
        var nextDiv = next === "t" ? 10 : 1;
        currentUnit = next;
        unitSeg.querySelectorAll("button").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", String(on));
        });
        placeIndicator(unitSeg, ":scope > button.on", ":scope > .ind", false);
        var label = next === "t" ? "تومان" : "ریال";
        vp.querySelectorAll("[data-unit-label]").forEach(function (u) { u.textContent = label; });
        vp.querySelectorAll("[data-rial]").forEach(function (el) {
          var base = Number(el.getAttribute("data-rial")) || 0;
          animateNumber(el, base / prevDiv, base / nextDiv);
        });
      });
    }

    // Sub-view segmented switches
    vp.querySelectorAll("[data-subview-seg]").forEach(function (seg) {
      seg.addEventListener("click", function (ev) {
        var btn = ev.target.closest("button[data-subview]");
        if (!btn) return;
        var target = btn.getAttribute("data-subview");
        seg.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b === btn); });
        placeIndicator(seg, ":scope > button.on", ":scope > .ind", false);
        vp.querySelectorAll("[data-subview-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-subview-panel") !== target;
        });
      });
    });

    // Calendar pharmacy chips
    var chipBar = vp.querySelector("[data-cal-chips]");
    if (chipBar) {
      chipBar.addEventListener("click", function (ev) {
        var btn = ev.target.closest("button.cpb");
        if (!btn) return;
        var allBtn = chipBar.querySelector(".cpb.all");
        var phBtns = Array.prototype.slice.call(chipBar.querySelectorAll(".cpb[data-p]"));
        if (btn.classList.contains("all")) {
          allBtn.classList.add("on"); allBtn.classList.remove("off");
          phBtns.forEach(function (b) { b.classList.add("on"); b.classList.remove("off"); });
        } else {
          var allOn = phBtns.every(function (b) { return b.classList.contains("on"); });
          if (allOn) {
            allBtn.classList.remove("on"); allBtn.classList.add("off");
            phBtns.forEach(function (b) { var keep = b === btn; b.classList.toggle("on", keep); b.classList.toggle("off", !keep); });
          } else {
            btn.classList.toggle("on"); btn.classList.toggle("off");
            var noneOn = phBtns.every(function (b) { return !b.classList.contains("on"); });
            var everyOn = phBtns.every(function (b) { return b.classList.contains("on"); });
            if (noneOn || everyOn) {
              allBtn.classList.add("on"); allBtn.classList.remove("off");
              phBtns.forEach(function (b) { b.classList.add("on"); b.classList.remove("off"); });
            }
          }
        }
        var activeSet = phBtns.filter(function (b) { return b.classList.contains("on"); }).map(function (b) { return b.getAttribute("data-p"); });
        vp.querySelectorAll("[data-dot-p]").forEach(function (dot) {
          dot.style.opacity = activeSet.indexOf(dot.getAttribute("data-dot-p")) !== -1 ? "1" : "0.14";
        });
      });
    }

    // Calendar day picker
    var calGrid = vp.querySelector("[data-cal-grid]");
    var calDetail = vp.querySelector("[data-cal-detail]");
    if (calGrid && calDetail) {
      var phNames = { sepid: ["سپید", "#B8DDD0", "۱۶:۰۰–۲۲:۰۰", "۶ ساعت", 27000000], aban: ["آبان", "#BDD7ED", "۰۸:۰۰–۱۴:۰۰", "۶ ساعت", 30000000], mehr: ["مهر", "#D0C4E8", "۰۹:۰۰–۱۴:۰۰", "۵ ساعت", 24000000], bahar: ["بهار", "#F2C9B0", "۱۷:۰۰–۲۲:۰۰", "۵ ساعت", 26000000] };
      calGrid.addEventListener("click", function (ev) {
        var dayBtn = ev.target.closest("button[data-cal-day]");
        if (!dayBtn) return;
        calGrid.querySelectorAll(".d").forEach(function (d) { d.classList.remove("sel"); });
        dayBtn.classList.add("sel");
        var dNum = Number(dayBtn.getAttribute("data-cal-day"));
        var phKey = dayBtn.getAttribute("data-day-ph");
        var div = currentUnit === "t" ? 10 : 1;
        if (!phKey || !phNames[phKey]) {
          calDetail.innerHTML = '<div class="dh"><span>' + faNum(dNum) + ' آذر</span><span>بدون شیفت</span></div>';
          return;
        }
        var info = phNames[phKey];
        var st = dNum >= 22 ? ['pr', 'برنامه‌ریزی‌شده'] : ['ok', 'تأییدشده'];
        calDetail.innerHTML =
          '<div class="dh"><span>' + faNum(dNum) + ' آذر</span><span>۱ شیفت</span></div>' +
          '<div class="dr"><div class="dm"><b class="dn"><i class="pdt" style="background:' + info[1] + '"></i>' + info[0] + '</b><small>' + info[3] + ' · ' + info[2] + '</small></div><div class="dv"><b data-rial="' + info[4] + '">' + faNum(info[4] / div) + '</b><span class="b-tag ' + st[0] + '">' + st[1] + '</span></div></div>';
      });
    }

    // Interactive 6-month income chart bars
    var chart = vp.querySelector("[data-income-chart]");
    var chartDetail = vp.querySelector("[data-chart-detail]");
    if (chart && chartDetail && def.chartMonths) {
      chart.addEventListener("click", function (ev) {
        var col = ev.target.closest("[data-chart-month]");
        if (!col) return;
        var idx = Number(col.getAttribute("data-chart-month"));
        var m = def.chartMonths[idx];
        if (!m) return;
        chart.querySelectorAll(".cm").forEach(function (c) { c.classList.toggle("on", c === col); });
        chartDetail.innerHTML =
          '<div class="dh"><span>' + m.n + ' ۱۴۰۵ · ' + m.tot + ' تومان</span></div>' +
          m.rows.map(function (r) {
            return '<div class="dr"><div class="dm"><b class="dn"><i class="pdt" style="background:' + r[1] + '"></i>' + r[0] + '</b></div><b>' + r[2] + '</b></div>';
          }).join("");
      });
    }

    // iOS toggle & demo buttons
    vp.querySelectorAll("[data-ios-toggle]").forEach(function (t) {
      t.addEventListener("click", function () {
        var on = !t.classList.contains("on");
        t.classList.toggle("on", on);
        t.setAttribute("aria-pressed", String(on));
      });
    });

    vp.querySelectorAll("[data-demo-save]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var orig = btn.getAttribute("data-orig-text") || btn.textContent;
        btn.setAttribute("data-orig-text", orig);
        btn.textContent = btn.getAttribute("data-demo-save");
        setTimeout(function () { btn.textContent = orig; }, 1900);
      });
    });

    vp.querySelectorAll("[data-approval-card]").forEach(function (card) {
      card.addEventListener("click", function (ev) {
        var actBtn = ev.target.closest("[data-act]");
        if (!actBtn) return;
        var act = actBtn.getAttribute("data-act");
        var actions = card.querySelector(".lr-actions");
        if (!actions) return;
        if (act === "approve") actions.outerHTML = '<div class="lr-done">شیفت تأیید شد ✓ (نمای نمایشی)</div>';
        else if (act === "approve-pay") actions.outerHTML = '<div class="lr-done">دریافت وجه تأیید شد و از مانده کسر گردید ✓</div>';
        else actions.outerHTML = '<div class="lr-rej">درخواست برای بررسی مجدد برگردانده شد</div>';
      });
    });

    syncAll(true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { syncAll(true); });
    }
    return syncAll;
  }

  /* ========================================================================
     MOUNT REALISTIC 3D IPHONE INTO ANY [data-phone-screen] ELEMENT
     ======================================================================== */
  function mountPhone(hostEl, initialScreen) {
    uidCounter += 1;
    var uid = uidCounter;
    var isFlat = params.get("flat") === "1" || hostEl.hasAttribute("data-phone-flat");
    var tiltAllowed = !isFlat && !reducedMotion && captureMode !== "viewport" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    hostEl.innerHTML =
      '<div class="iphone-rig' + (isFlat ? ' is-flat' : '') + '">' +
        '<span class="hw-btn hw-btn-left hw-action" aria-hidden="true"></span>' +
        '<span class="hw-btn hw-btn-left hw-vol-up" aria-hidden="true"></span>' +
        '<span class="hw-btn hw-btn-left hw-vol-down" aria-hidden="true"></span>' +
        '<span class="hw-btn hw-btn-right" aria-hidden="true"></span>' +
        '<div class="iphone-chassis">' +
          '<span class="hw-antenna hw-ant-tl" aria-hidden="true"></span>' +
          '<span class="hw-antenna hw-ant-tr" aria-hidden="true"></span>' +
          '<span class="hw-antenna hw-ant-bl" aria-hidden="true"></span>' +
          '<span class="hw-antenna hw-ant-br" aria-hidden="true"></span>' +
          '<div class="iphone-bezel">' +
            '<div class="iphone-screen-slot">' +
              '<div class="iphone-island" aria-hidden="true"></div>' +
              '<div class="iphone-glass" aria-hidden="true"></div>' +
              '<div class="ps-vp" dir="rtl" lang="fa">' +
                '<div class="ps-vp-bg" aria-hidden="true"></div>' +
                buildStatusBar(uid) +
                '<div class="ps-scroll"><div class="ps-screen-stage"></div></div>' +
                '<div class="ps-nav-host"></div>' +
                '<span class="ps-ios-homebar" aria-hidden="true"></span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var rig = hostEl.querySelector(".iphone-rig");
    var slot = hostEl.querySelector(".iphone-screen-slot");
    var vp = hostEl.querySelector(".ps-vp");
    var scrollEl = hostEl.querySelector(".ps-scroll");
    var stageEl = hostEl.querySelector(".ps-screen-stage");
    var navHost = hostEl.querySelector(".ps-nav-host");
    var currentSync = function () {};
    var activeScreenKey = null;

    function syncScale() {
      if (captureMode === "viewport" && hostEl.hasAttribute("data-capture-primary")) {
        vp.style.setProperty("--vp-scale", "1");
        return;
      }
      var w = slot.getBoundingClientRect().width;
      if (w > 0) vp.style.setProperty("--vp-scale", String(w / 393));
    }

    function setScreen(key) {
      if (!SCREENS[key] || key === activeScreenKey) return;
      activeScreenKey = key;
      var def = SCREENS[key]();
      scrollEl.classList.toggle("is-sheet-view", Boolean(def.isSheetView));
      stageEl.innerHTML = def.html;
      navHost.innerHTML = buildBottomNav(def.role, def.activeTab);
      scrollEl.scrollTop = 0;
      stageEl.style.animation = "none";
      void stageEl.offsetWidth;
      stageEl.style.animation = "";
      currentSync = wireViewportInteractions(vp, def, setScreen);
      syncScale();
    }

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(function () { syncScale(); currentSync(true); }).observe(slot);
    }
    window.addEventListener("resize", function () { syncScale(); currentSync(true); });

    if (tiltAllowed) {
      hostEl.addEventListener("pointermove", function (ev) {
        var r = hostEl.getBoundingClientRect();
        var nx = ((ev.clientX - r.left) / r.width) - 0.5;
        var ny = ((ev.clientY - r.top) / r.height) - 0.5;
        rig.style.setProperty("--ry", (nx * 9).toFixed(2) + "deg");
        rig.style.setProperty("--rx", (-ny * 6).toFixed(2) + "deg");
      });
      hostEl.addEventListener("pointerleave", function () {
        rig.style.removeProperty("--ry");
        rig.style.removeProperty("--rx");
      });
    }

    setScreen(initialScreen || "pharmacist-home");
    return {
      setScreen: setScreen,
      getScreen: function () { return activeScreenKey; },
      rig: rig,
      viewport: vp
    };
  }

  /* Crisp 1:1 Native-Scale Interactive Zoom Modal */
  var zoomModal = null;
  var zoomPhoneInstance = null;

  function closePhoneZoom() {
    if (!zoomModal) return;
    zoomModal.hidden = true;
    document.body.style.overflow = "";
  }

  function openPhoneZoom(screenKey) {
    if (!zoomModal) {
      zoomModal = document.createElement("div");
      zoomModal.className = "ps-zoom-modal";
      zoomModal.setAttribute("role", "dialog");
      zoomModal.setAttribute("aria-modal", "true");
      zoomModal.setAttribute("aria-label", "نمای تمام‌اندازه صفحه اپلیکیشن");
      zoomModal.innerHTML =
        '<div class="ps-zoom-bar">' +
          '<span class="ps-zoom-title">نمای زنده ۱۰۰٪ (اندازه واقعی گوشی)</span>' +
          '<button type="button" class="ps-zoom-close" data-zoom-close>بستن ✕</button>' +
        '</div>' +
        '<div class="ps-zoom-stage"><div class="phone-stage" data-phone-flat></div></div>';
      document.body.appendChild(zoomModal);
      zoomModal.addEventListener("click", function (ev) {
        if (ev.target === zoomModal || ev.target.closest("[data-zoom-close]")) closePhoneZoom();
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && zoomModal && !zoomModal.hidden) closePhoneZoom();
      });
      zoomPhoneInstance = mountPhone(zoomModal.querySelector(".phone-stage"), screenKey || "pharmacist-home");
    } else {
      zoomModal.hidden = false;
      zoomPhoneInstance.setScreen(screenKey || "pharmacist-home");
    }
    document.body.style.overflow = "hidden";
    var closeBtn = zoomModal.querySelector("[data-zoom-close]");
    if (closeBtn) closeBtn.focus();
  }

  function attachZoomButton(phoneHost, inst) {
    if (captureMode === "viewport") return;
    if (!phoneHost.closest(".fp-phone-box, .tour-sticky")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "phone-zoom-btn";
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/>' +
      '</svg>' +
      '<span>بزرگ‌نمایی صفحه (اندازه واقعی)</span>';
    btn.addEventListener("click", function () {
      openPhoneZoom(inst.getScreen());
    });
    phoneHost.insertAdjacentElement("afterend", btn);
  }

  /* Auto-mount all [data-phone-screen] elements */
  var instances = {};
  document.querySelectorAll("[data-phone-screen]").forEach(function (el) {
    var key = el.getAttribute("data-phone-screen");
    var id = el.getAttribute("data-phone-id") || ("phone_" + (uidCounter + 1));
    instances[id] = mountPhone(el, key);
    attachZoomButton(el, instances[id]);
  });

  // Sticky Header scroll border
  var headerEl = document.getElementById("siteHeader");
  if (headerEl) {
    var onScroll = function () { headerEl.classList.toggle("is-scrolled", window.scrollY > 10); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Interactive 5-Stage Scroll Tour (syncs single pinned 3D iPhone across entire scroll height)
  var tourRoot = document.getElementById("scrollTour");
  if (tourRoot && instances.tourPhone) {
    var tourPhone = instances.tourPhone;
    var steps = Array.prototype.slice.call(tourRoot.querySelectorAll("[data-tour-screen]"));
    var pills = Array.prototype.slice.call(tourRoot.querySelectorAll("[data-tour-pill]"));
    var angles = [
      ["1deg", "3.5deg"],
      ["-1.2deg", "-3.8deg"],
      ["1.2deg", "3deg"],
      ["-1deg", "4deg"],
      ["0.8deg", "-3.5deg"]
    ];
    var currentTourIdx = 0;

    function activateStage(index) {
      if (index === currentTourIdx && steps[index] && steps[index].classList.contains("is-active")) return;
      var step = steps[index];
      if (!step) return;
      currentTourIdx = index;
      steps.forEach(function (s, i) { s.classList.toggle("is-active", i === index); });
      pills.forEach(function (p, i) {
        p.classList.toggle("on", i === index);
        p.setAttribute("aria-pressed", String(i === index));
      });
      tourPhone.setScreen(step.getAttribute("data-tour-screen"));
      if (!reducedMotion && !tourPhone.rig.classList.contains("is-flat")) {
        var a = angles[index % angles.length];
        tourPhone.rig.style.setProperty("--rx", a[0]);
        tourPhone.rig.style.setProperty("--ry", a[1]);
      }
    }

    // Distance-to-viewport-center scroll tracking (smooth both scrolling down AND up)
    var tourRaf = 0;
    function updateTourOnScroll() {
      tourRaf = 0;
      var mid = window.innerHeight * 0.48;
      var bestIdx = currentTourIdx;
      var bestDist = Infinity;
      steps.forEach(function (s, i) {
        var r = s.getBoundingClientRect();
        var center = (r.top + r.bottom) / 2;
        var d = Math.abs(center - mid);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      });
      if (bestDist < window.innerHeight * 0.75) {
        activateStage(bestIdx);
      }
    }

    window.addEventListener("scroll", function () {
      if (!tourRaf) tourRaf = requestAnimationFrame(updateTourOnScroll);
    }, { passive: true });

    steps.forEach(function (s, idx) {
      s.addEventListener("click", function () { activateStage(idx); });
    });
    pills.forEach(function (p, idx) {
      p.addEventListener("click", function () {
        activateStage(idx);
        if (steps[idx]) steps[idx].scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      });
    });
  }

  // How-to-Start Role Switcher (Brand Voice Section 15 #7)
  var startSwitch = document.getElementById("startRoleSwitch");
  if (startSwitch) {
    startSwitch.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button[data-start-role]");
      if (!btn) return;
      var role = btn.getAttribute("data-start-role");
      startSwitch.querySelectorAll("button").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      document.querySelectorAll("[data-start-panel]").forEach(function (p) {
        p.hidden = p.getAttribute("data-start-panel") !== role;
      });
    });
  }

  // Universal Smooth Sliding Pill Thumb for all .hero-role-bar and .seg-switch controls
  function initSlidingPills() {
    document.querySelectorAll(".hero-role-bar, .seg-switch").forEach(function (bar) {
      if (bar.querySelector(":scope > .seg-thumb")) return;
      var thumb = document.createElement("span");
      thumb.className = "seg-thumb";
      thumb.setAttribute("aria-hidden", "true");
      bar.insertBefore(thumb, bar.firstChild);
      bar.classList.add("has-thumb");

      function sync(instant) {
        var active = bar.querySelector("button.on");
        if (!active || !active.offsetWidth) return;
        if (instant || reducedMotion) thumb.style.transition = "none";
        thumb.style.width = active.offsetWidth + "px";
        thumb.style.height = active.offsetHeight + "px";
        thumb.style.transform = "translate3d(" + active.offsetLeft + "px, " + active.offsetTop + "px, 0)";
        if (instant || reducedMotion) {
          void thumb.offsetWidth;
          thumb.style.transition = "";
        }
      }

      sync(true);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { sync(true); });
      }
      if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(function () { sync(true); }).observe(bar);
      }
      window.addEventListener("resize", function () { sync(true); });

      if (typeof MutationObserver !== "undefined") {
        var mo = new MutationObserver(function () { sync(false); });
        bar.querySelectorAll("button").forEach(function (b) {
          mo.observe(b, { attributes: true, attributeFilter: ["class"] });
        });
      }
      bar.addEventListener("click", function () {
        requestAnimationFrame(function () { sync(false); });
      });
    });
  }
  initSlidingPills();

  // Hero Interactive Role Switcher (Pharmacist Home <-> Owner Home)
  var heroRoleBar = document.getElementById("heroRoleSwitch");
  if (heroRoleBar && instances.heroPhone) {
    heroRoleBar.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button[data-hero-screen]");
      if (!btn) return;
      heroRoleBar.querySelectorAll("button").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      instances.heroPhone.setScreen(btn.getAttribute("data-hero-screen"));
    });
  }

  // Mobile Header Drawer Toggle
  var menuBtn = document.getElementById("mobileMenuBtn");
  var menuDrawer = document.getElementById("mobileDrawer");
  if (menuBtn && menuDrawer) {
    function setDrawer(open) {
      menuDrawer.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    }
    menuBtn.addEventListener("click", function () {
      setDrawer(menuDrawer.hidden);
    });
    menuDrawer.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) setDrawer(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !menuDrawer.hidden) setDrawer(false);
    });
  }

  // Subtle Scroll-Reveal Micro-Animations (respects prefers-reduced-motion & capture mode)
  if (!reducedMotion && captureMode !== "viewport" && "IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(
      ".role-box, .panel-card, .cap-card, .start-box, .trust-item, .faq-list, .final-cta, .fp-step-row, .fp-rest-group, .fp-cta-bar, .install-side-card, .install-qr-box, .privacy-card"
    );
    if (revealTargets.length) {
      document.documentElement.classList.add("has-reveal");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -36px 0px", threshold: 0.05 });

      revealTargets.forEach(function (el) {
        var idx = Array.prototype.indexOf.call(el.parentElement ? el.parentElement.children : [], el);
        el.classList.add("reveal");
        el.style.setProperty("--reveal-delay", Math.min(idx, 3) * 55 + "ms");
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          el.classList.add("is-in");
        } else {
          io.observe(el);
        }
      });
    }
  }

  global.PharmaShiftPhoneEngine = { mountPhone: mountPhone, instances: instances, openZoom: openPhoneZoom };
})(window);
