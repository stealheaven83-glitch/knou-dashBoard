(function () {
  var TODAY = new Date();
  TODAY.setHours(0, 0, 0, 0);
  var SERVICE_OPEN = new Date(2024, 0, 1);
  var MAX_RANGE = 7;

  /* ── 상태 ── */
  var mode = "monthly";
  var selMonth = { year: TODAY.getFullYear(), month: TODAY.getMonth() };
  var mpViewYear = TODAY.getFullYear();

  var rangeStart = null;
  var rangeEnd = null;
  var calYear = TODAY.getFullYear();
  var calMonth = TODAY.getMonth();
  var pickingEnd = false;
  var drViewMode = "days"; // "days" | "months"
  var drPickYear = TODAY.getFullYear();

  /* ── DOM ── */
  var filterMonthly = document.getElementById("filterMonthly");
  var filterRange = document.getElementById("filterRange");

  var mpTrigger = document.getElementById("mpTrigger");
  var mpPopup = document.getElementById("mpPopup");
  var mpYear = document.getElementById("mpYear");
  var mpGrid = document.getElementById("mpGrid");

  var drStart = document.getElementById("drStart");
  var drEnd = document.getElementById("drEnd");
  var drPopup = document.getElementById("drPopup");
  var drTitle = document.getElementById("drTitle");
  var drDays = document.getElementById("drDays");
  var drInfo = document.getElementById("drInfo");
  var drApply = document.getElementById("drApply");
  var drMonths = document.getElementById("drMonths");
  var drWeekdays = document.querySelector(".dr-weekdays");

  /* ── 유틸 ── */
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmtFull(d) { return d.getFullYear() + "." + pad(d.getMonth() + 1) + "." + pad(d.getDate()); }
  function fmtShort(d) { return pad(d.getMonth() + 1) + "." + pad(d.getDate()); }
  function diffDays(a, b) { return Math.round((b - a) / 864e5); }
  function sameDay(a, b) {
    return a && b && a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }
  function daysIn(y, m) { return new Date(y, m + 1, 0).getDate(); }

  /* ══════════════════════════════
     모드 전환 (월별 ↔ 기간 지정)
     ══════════════════════════════ */
  document.querySelectorAll("#filterModeTabs .filter-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll("#filterModeTabs .filter-tab").forEach(function (t) {
        t.classList.remove("active");
      });
      tab.classList.add("active");
      mode = tab.getAttribute("data-mode");

      if (mode === "monthly") {
        filterMonthly.style.display = "";
        filterRange.style.display = "none";
        mpPopup.classList.remove("open");
        clearRangeError();
        document.getElementById("compareGroup").style.display = "";
        updateCompareChip();
      } else {
        filterMonthly.style.display = "none";
        filterRange.style.display = "";
        drPopup.classList.remove("open");
        document.getElementById("compareGroup").style.display = "none";
        compareChip.style.display = "none";
      }
    });
  });

  /* ══════════════════════════════
     A. 월 선택 피커
     ══════════════════════════════ */
  function renderMonths() {
    mpYear.textContent = mpViewYear + "년";
    mpGrid.innerHTML = "";
    for (var m = 0; m < 12; m++) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mp-cell";
      btn.textContent = (m + 1) + "월";
      btn.setAttribute("data-m", m);
      var isSel = mpViewYear === selMonth.year && m === selMonth.month;
      var isFuture = new Date(mpViewYear, m, 1) > TODAY;
      var isOld = new Date(mpViewYear, m + 1, 0) < SERVICE_OPEN;
      if (isSel) btn.classList.add("selected");
      if (isFuture || isOld) { btn.classList.add("disabled"); btn.disabled = true; }
      btn.addEventListener("click", function () {
        var month = parseInt(this.getAttribute("data-m"));
        selMonth = { year: mpViewYear, month: month };
        mpTrigger.textContent = mpViewYear + "년 " + (month + 1) + "월";
        mpPopup.classList.remove("open");
        renderMonths();
      });
      mpGrid.appendChild(btn);
    }
  }

  mpTrigger.addEventListener("click", function (e) {
    e.stopPropagation();
    mpPopup.classList.toggle("open");
    drPopup.classList.remove("open");
  });
  document.getElementById("mpPrev").addEventListener("click", function (e) {
    e.stopPropagation(); mpViewYear--; renderMonths();
  });
  document.getElementById("mpNext").addEventListener("click", function (e) {
    e.stopPropagation(); mpViewYear++; renderMonths();
  });

  renderMonths();

  /* ══════════════════════════════
     B. 기간 지정 캘린더
     ══════════════════════════════ */
  function renderCal() {
    drTitle.textContent = calYear + "년 " + (calMonth + 1) + "월";
    drDays.innerHTML = "";

    var first = new Date(calYear, calMonth, 1).getDay();
    var total = daysIn(calYear, calMonth);

    for (var e = 0; e < first; e++) {
      var emp = document.createElement("span");
      emp.className = "dr-cell dr-empty";
      drDays.appendChild(emp);
    }

    for (var d = 1; d <= total; d++) {
      var date = new Date(calYear, calMonth, d);
      var dow = date.getDay();
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dr-cell";
      btn.setAttribute("data-ts", date.getTime());

      var num = document.createElement("span");
      num.textContent = d;
      btn.appendChild(num);

      if (dow === 0) btn.classList.add("dr-sun");
      if (dow === 6) btn.classList.add("dr-sat");

      var future = date > TODAY;
      var beyond = pickingEnd && rangeStart && diffDays(rangeStart, date) > MAX_RANGE - 1;
      var before = pickingEnd && rangeStart && date < rangeStart;

      if (future || beyond || before) {
        btn.classList.add("dr-off");
        btn.disabled = true;
      }

      if (rangeStart && rangeEnd) {
        if (sameDay(date, rangeStart) && sameDay(date, rangeEnd)) {
          btn.classList.add("dr-solo");
        } else if (sameDay(date, rangeStart)) {
          btn.classList.add("dr-start");
        } else if (sameDay(date, rangeEnd)) {
          btn.classList.add("dr-end");
        } else if (date > rangeStart && date < rangeEnd) {
          btn.classList.add("dr-mid");
        }
      } else if (rangeStart && sameDay(date, rangeStart)) {
        btn.classList.add("dr-solo");
      }

      if (sameDay(date, TODAY)) btn.classList.add("dr-today");

      btn.addEventListener("click", function () {
        var clicked = new Date(parseInt(this.getAttribute("data-ts")));
        if (!pickingEnd) {
          rangeStart = clicked;
          rangeEnd = null;
          pickingEnd = true;
          drStart.textContent = fmtFull(clicked);
          drEnd.textContent = "";
          drEnd.classList.remove("dr-err");
        } else {
          rangeEnd = clicked;
          pickingEnd = false;
          drEnd.textContent = fmtFull(clicked);
        }
        updateInfo();
        renderCal();
      });

      drDays.appendChild(btn);
    }
    updateInfo();
  }

  function updateInfo() {
    if (rangeStart && rangeEnd) {
      var diff = diffDays(rangeStart, rangeEnd) + 1;
      drInfo.textContent = fmtShort(rangeStart) + " ~ " + fmtShort(rangeEnd) + " · " + diff + "일";
      drApply.disabled = false;
    } else if (rangeStart) {
      drInfo.textContent = fmtShort(rangeStart) + " ~ 종료일 선택";
      drApply.disabled = true;
    } else {
      drInfo.textContent = "날짜를 선택하세요";
      drApply.disabled = true;
    }
  }

  function openCal() {
    drPopup.classList.add("open");
    mpPopup.classList.remove("open");
    renderCal();
  }

  drStart.addEventListener("click", function (e) {
    e.stopPropagation();
    pickingEnd = false;
    rangeStart = null;
    rangeEnd = null;
    drStart.textContent = "";
    drEnd.textContent = "";
    clearRangeError();
    openCal();
  });
  drEnd.addEventListener("click", function (e) {
    e.stopPropagation();
    if (rangeStart) { pickingEnd = true; rangeEnd = null; }
    clearRangeError();
    openCal();
  });

  document.getElementById("drPrev").addEventListener("click", function (e) {
    e.stopPropagation();
    if (drViewMode === "months") {
      drPickYear--;
      renderDrMonths();
    } else {
      calMonth--;
      if (calMonth < 0) { calMonth = 11; calYear--; }
      renderCal();
    }
  });
  document.getElementById("drNext").addEventListener("click", function (e) {
    e.stopPropagation();
    if (drViewMode === "months") {
      drPickYear++;
      renderDrMonths();
    } else {
      calMonth++;
      if (calMonth > 11) { calMonth = 0; calYear++; }
      renderCal();
    }
  });

  /* ── 타이틀 클릭 → 월 선택 뷰 ── */
  drTitle.addEventListener("click", function (e) {
    e.stopPropagation();
    if (drViewMode === "days") {
      drViewMode = "months";
      drPickYear = calYear;
      renderDrMonths();
      showDrView();
    }
  });

  function showDrView() {
    var isDays = drViewMode === "days";
    drWeekdays.style.display = isDays ? "" : "none";
    drDays.style.display = isDays ? "" : "none";
    drMonths.style.display = isDays ? "none" : "";
    document.querySelector(".dr-footer").style.display = isDays ? "" : "none";
  }

  function renderDrMonths() {
    drTitle.textContent = drPickYear + "년";
    drMonths.innerHTML = "";
    for (var m = 0; m < 12; m++) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mp-cell";
      btn.textContent = (m + 1) + "월";
      btn.setAttribute("data-m", m);

      var isCur = drPickYear === calYear && m === calMonth;
      var isFuture = new Date(drPickYear, m, 1) > TODAY;
      var isOld = new Date(drPickYear, m + 1, 0) < SERVICE_OPEN;

      if (isCur) btn.classList.add("selected");
      if (isFuture || isOld) { btn.classList.add("disabled"); btn.disabled = true; }

      btn.addEventListener("click", function () {
        var month = parseInt(this.getAttribute("data-m"));
        calYear = drPickYear;
        calMonth = month;
        drViewMode = "days";
        showDrView();
        renderCal();
      });
      drMonths.appendChild(btn);
    }
  }

  /* ══════════════════════════════
     C. 비교 기간 칩
     ══════════════════════════════ */
  var compareSelect = document.getElementById("compareSelect");
  var compareChip = document.getElementById("compareChip");
  var compareChipValue = document.getElementById("compareChipValue");
  var drError = document.getElementById("drError");

  function clearRangeError() {
    drStart.classList.remove("dr-btn-err");
    drEnd.classList.remove("dr-btn-err");
    drError.style.display = "none";
  }

  function showRangeError() {
    drStart.classList.add("dr-btn-err");
    drEnd.classList.add("dr-btn-err");
    drError.style.display = "block";
  }

  function updateCompareChip() {
    var val = compareSelect.value;
    if (val === "선택 안 함") {
      compareChip.style.display = "none";
      clearRangeError();
      return;
    }

    if (mode === "monthly") {
      clearRangeError();
      var baseYear = selMonth.year;
      var baseMonth = selMonth.month;
      var sy, sm, ey, em;
      if (val === "전월") {
        sm = baseMonth - 1; sy = baseYear;
        if (sm < 0) { sm = 11; sy--; }
      } else {
        sy = baseYear - 1; sm = baseMonth;
      }
      ey = sy; em = sm;
      var lastDay = daysIn(ey, em);
      compareChipValue.textContent =
        sy + "." + pad(sm + 1) + ".01 ~ " + pad(em + 1) + "." + pad(lastDay);
      compareChip.querySelector(".compare-chip-label").style.display = "";
      compareChip.style.display = "";
    } else {
      if (!rangeStart || !rangeEnd) {
        compareChip.style.display = "none";
        showRangeError();
        return;
      }
      clearRangeError();
      var cStart, cEnd;
      if (val === "전월") {
        cStart = new Date(rangeStart.getFullYear(), rangeStart.getMonth() - 1, rangeStart.getDate());
        cEnd = new Date(rangeEnd.getFullYear(), rangeEnd.getMonth() - 1, rangeEnd.getDate());
      } else {
        cStart = new Date(rangeStart.getFullYear() - 1, rangeStart.getMonth(), rangeStart.getDate());
        cEnd = new Date(rangeEnd.getFullYear() - 1, rangeEnd.getMonth(), rangeEnd.getDate());
      }
      compareChipValue.textContent = fmtFull(cStart) + " ~ " + fmtShort(cEnd);
      compareChip.style.display = "none";
    }
  }

  compareSelect.addEventListener("change", updateCompareChip);

  drApply.addEventListener("click", function (e) {
    e.stopPropagation();
    drPopup.classList.remove("open");
    clearRangeError();
    updateCompareChip();
  });

  /* ── 외부 클릭 시 닫기 ── */
  document.addEventListener("click", function () {
    mpPopup.classList.remove("open");
    var wasOpen = drPopup.classList.contains("open");
    drPopup.classList.remove("open");
    if (wasOpen && (!rangeStart || !rangeEnd)) {
      showRangeError();
    }
  });
  mpPopup.addEventListener("click", function (e) { e.stopPropagation(); });
  drPopup.addEventListener("click", function (e) { e.stopPropagation(); });

  /* ══════════════════════════════
     D. 초기화 버튼
     ══════════════════════════════ */
  var btnReset = document.getElementById("btnReset");
  if (btnReset) {
    btnReset.addEventListener("click", function () {
      // 모드 → 월별
      mode = "monthly";
      document.querySelectorAll("#filterModeTabs .filter-tab").forEach(function (t) {
        t.classList.remove("active");
        if (t.getAttribute("data-mode") === "monthly") t.classList.add("active");
      });
      filterMonthly.style.display = "";
      filterRange.style.display = "none";

      // 월 선택 → 현재 월
      selMonth = { year: TODAY.getFullYear(), month: TODAY.getMonth() };
      mpViewYear = TODAY.getFullYear();
      mpTrigger.textContent = TODAY.getFullYear() + "년 " + (TODAY.getMonth() + 1) + "월";
      renderMonths();

      // 기간 지정 초기화
      rangeStart = null;
      rangeEnd = null;
      pickingEnd = false;
      calYear = TODAY.getFullYear();
      calMonth = TODAY.getMonth();
      drStart.textContent = "";
      drEnd.textContent = "";
      clearRangeError();

      // 팝업 닫기
      mpPopup.classList.remove("open");
      drPopup.classList.remove("open");

      // 비교 → 선택 안 함
      compareSelect.value = "선택 안 함";
      compareChip.style.display = "none";
    });
  }
})();
