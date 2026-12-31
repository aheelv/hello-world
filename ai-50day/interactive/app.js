/* ============================================================
   AI50 · 50天 AI 跃迁计划 · 交互逻辑
   依赖 data.js 暴露的 window.AI50；无外部依赖，可直接 file:// 打开
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.AI50;
  if (!DATA) return;

  var root = document.documentElement;
  root.classList.add("js");

  /* ============================================================
     Helpers
     ============================================================ */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function parseMin(t) { var m = parseInt(String(t), 10); return isNaN(m) ? 0 : m; }
  function sumMin(arr) { return (arr || []).reduce(function (a, x) { return a + parseMin(x.t); }, 0); }
  function fmtH(h) { var r = Math.round(h * 10) / 10; return r % 1 === 0 ? String(r) : r.toFixed(1); }
  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function mdCell(s) { return String(s == null ? "" : s).replace(/\|/g, "\\|").replace(/\n/g, " "); }

  var store = {
    get: function (k, fb) { try { var v = localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- date helpers (calendar days, local time) ---------- */
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }
  function parseISO(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s || "")) return null;
    var p = s.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (d.getFullYear() !== +p[0] || d.getMonth() !== +p[1] - 1 || d.getDate() !== +p[2]) return null;
    return d;
  }
  function toISO(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function diffDays(a, b) {
    var ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    var ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((ub - ua) / 86400000);
  }
  function weekdayCN(d) { return "日一二三四五六".charAt(d.getDay()); }
  function mdCN(d) { return (d.getMonth() + 1) + " 月 " + d.getDate() + " 日"; }
  function mdDateCN(d) { return d.getFullYear() + " 年 " + (d.getMonth() + 1) + " 月 " + d.getDate() + " 日"; }
  function dotISO(iso) { return iso.replace(/-/g, "."); }

  /* ============================================================
     Data shaping
     ============================================================ */
  var ALL_DAYS = [];
  var WEEK_BY_ID = {};
  var DAY_BY_NUM = {};

  DATA.weeks.forEach(function (w) {
    WEEK_BY_ID[w.id] = w;
    w.days.forEach(function (d) {
      ALL_DAYS.push(Object.assign({}, d, { weekId: w.id, weekNum: w.num, weekTheme: w.theme, phase: w.phase, isFinale: false }));
    });
  });
  ALL_DAYS.push(Object.assign({}, DATA.finale, { weekId: "w7", weekNum: 7, weekTheme: "成果转化", isFinale: true }));
  ALL_DAYS.sort(function (a, b) { return a.d - b.d; });
  ALL_DAYS.forEach(function (d) { DAY_BY_NUM[d.d] = d; });

  var TOTAL_DAYS = ALL_DAYS.length; // 50
  var CHECK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';

  /* ============================================================
     State
     ============================================================ */
  var state = {
    startISO: todayISO(),
    done: [],
    budget: "full",
    activeWeek: "w1",
    openDays: {}
  };

  function loadState() {
    var savedStart = store.get("ai50.start", "");
    var sd = parseISO(savedStart) || parseISO(todayISO());
    state.startISO = toISO(sd);
    if (!savedStart) store.set("ai50.start", state.startISO);

    var rawDone = store.get("ai50.done", "[]");
    try { state.done = JSON.parse(rawDone); } catch (e) { state.done = []; }
    if (!Array.isArray(state.done)) state.done = [];
    var seen = {};
    state.done = state.done.filter(function (n) {
      n = Number(n);
      if (!Number.isInteger(n) || n < 1 || n > TOTAL_DAYS || seen[n]) return false;
      seen[n] = true;
      return true;
    }).sort(function (a, b) { return a - b; });

    state.budget = store.get("ai50.budget", "full") === "lean" ? "lean" : "full";
  }

  function isDone(n) { return state.done.indexOf(n) !== -1; }

  function doneCountIn(list) {
    return list.filter(function (d) { return isDone(d.d); }).length;
  }
  function doneMinutes(kind) {
    var total = 0;
    state.done.forEach(function (n) {
      var d = DAY_BY_NUM[n];
      if (!d) return;
      if (kind !== "stretch") total += sumMin(d.core);
      if (kind !== "core") total += sumMin(d.stretch);
    });
    return total;
  }

  function todayInfo() {
    var now = parseISO(todayISO());
    var start = parseISO(state.startISO);
    var offset = diffDays(start, now); // 0 = Day 1
    if (offset < 0) {
      return { phase: "before", dayNum: 1, offset: offset, date: start, day: DAY_BY_NUM[1], daysUntil: -offset };
    }
    if (offset >= TOTAL_DAYS) {
      return {
        phase: "after", dayNum: TOTAL_DAYS, offset: offset,
        date: addDays(start, TOTAL_DAYS - 1), day: DAY_BY_NUM[TOTAL_DAYS],
        daysSince: offset - (TOTAL_DAYS - 1)
      };
    }
    return { phase: "during", dayNum: offset + 1, offset: offset, date: now, day: DAY_BY_NUM[offset + 1] };
  }

  /* ============================================================
     Toast
     ============================================================ */
  var toastTimer = null;
  function showToast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ============================================================
     Capability chart (dumbbell) + table
     ============================================================ */
  var capMode = "";
  var capHideTimer = null;

  function capModeNow() {
    return (window.matchMedia && window.matchMedia("(max-width: 700px)").matches) ? "mobile" : "desktop";
  }

  function renderCapChart() {
    var chartEl = $("#capChart");
    if (!chartEl) return;
    var mode = capModeNow();
    capMode = mode;
    chartEl.removeAttribute("role");
    chartEl.removeAttribute("aria-label");

    var mobile = mode === "mobile";
    var W = mobile ? 360 : 820;
    var plotL = mobile ? 6 : 208;
    var plotR = mobile ? 326 : 744;
    var rowTop = mobile ? 14 : 42;
    var rowH = mobile ? 82 : 53.5;
    var plotW = plotR - plotL;
    var bottom = rowTop + DATA.chart.length * rowH;
    var H = mobile ? bottom + 26 : bottom + 30;

    function x(v) { return plotL + (v / 10) * plotW; }

    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="能力画像哑铃图：七项能力从 Day 1 起点到 Day 50 目标，可按 Tab 逐项查看">';

    // grid lines + x ticks
    for (var t = 0; t <= 10; t += 2) {
      var gx = x(t).toFixed(1);
      if (!mobile) {
        out += '<line class="' + (t === 0 ? "cap-grid-base" : "cap-grid") + '" x1="' + gx + '" y1="' + (rowTop - 8) + '" x2="' + gx + '" y2="' + bottom + '"/>';
      }
      out += '<text class="cap-axis" x="' + gx + '" y="' + (bottom + 17) + '" text-anchor="middle">' + t + '</text>';
    }
    if (!mobile) {
      out += '<text class="cap-axis" x="0" y="' + (bottom + 17) + '">自评（0–10）</text>';
    }

    DATA.chart.forEach(function (c, i) {
      var cy = rowTop + i * rowH + (mobile ? 40 : rowH / 2);
      var x1 = x(c.start);
      var x2 = x(c.target);
      var gain = (c.target - c.start).toFixed(1);
      var aria = c.label + "：Day 1 起点 " + c.start.toFixed(1) + "，Day 50 目标 " + c.target.toFixed(1) + "，提升 " + gain + "。验收证据：" + c.evidence;

      out += '<g class="cap-row" data-idx="' + i + '">';
      out += '<rect class="cap-row-hit" x="0" y="' + (rowTop + i * rowH) + '" width="' + W + '" height="' + rowH + '" rx="6" tabindex="0" role="img" aria-label="' + esc(aria) + '"/>';
      if (mobile) {
        out += '<text class="cap-label" x="0" y="' + (rowTop + i * rowH + 16) + '">' + esc(c.label) + '</text>';
      } else {
        out += '<text class="cap-label" x="0" y="' + (cy + 4.5).toFixed(1) + '">' + esc(c.label) + '</text>';
      }
      out += '<line class="cap-track" x1="' + plotL + '" y1="' + cy.toFixed(1) + '" x2="' + plotR + '" y2="' + cy.toFixed(1) + '"/>';
      out += '<line class="cap-connector" x1="' + x1.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + cy.toFixed(1) + '"/>';
      out += '<circle class="cap-start" cx="' + x1.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5.5"/>';
      out += '<circle class="cap-target" cx="' + x2.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="6.5"/>';
      out += '<text class="cap-target-val" x="' + (x2 + (mobile ? 13 : 14)).toFixed(1) + '" y="' + (cy + 4.5).toFixed(1) + '">' + c.target.toFixed(1) + '</text>';
      out += '</g>';
    });

    out += '</svg>';
    chartEl.innerHTML = out;
  }

  function renderCapTable() {
    var body = $("#capTableBody");
    if (!body) return;
    var rows = "";
    DATA.chart.forEach(function (c) {
      var gain = (c.target - c.start).toFixed(1);
      rows += '<tr><th scope="row">' + esc(c.label) + '</th><td>' + c.start.toFixed(1) + '</td><td>' + c.target.toFixed(1) + '</td><td>+' + gain + '</td><td>' + esc(c.evidence) + '</td></tr>';
    });
    body.innerHTML = rows;
  }

  function bindCapChart() {
    var chartEl = $("#capChart");
    var wrap = $("#capChartWrap");
    var tip = $("#capTooltip");
    if (!chartEl || !wrap || !tip) return;

    var touchPinned = false;

    function clearActive() {
      $$(".cap-row.is-active", chartEl).forEach(function (r) { r.classList.remove("is-active"); });
    }

    function showTip(idx, clientX, clientY) {
      var c = DATA.chart[idx];
      if (!c) return;
      var gain = (c.target - c.start).toFixed(1);
      clearTimeout(capHideTimer);
      clearActive();
      var row = $('.cap-row[data-idx="' + idx + '"]', chartEl);
      if (row) row.classList.add("is-active");

      tip.innerHTML = '<span class="tt-title">' + esc(c.label) + '</span>' +
        '<span class="tt-row"><span><i class="tt-key k-start"></i>Day 1 起点</span><b>' + c.start.toFixed(1) + '</b></span>' +
        '<span class="tt-row"><span><i class="tt-key k-target"></i>Day 50 目标</span><b>' + c.target.toFixed(1) + '</b></span>' +
        '<span class="tt-row"><span>提升</span><b>+' + gain + '</b></span>';

      var wr = wrap.getBoundingClientRect();
      var tw = tip.offsetWidth || 168;
      var th = tip.offsetHeight || 88;
      var px = clientX - wr.left;
      var py = clientY - wr.top;
      var minX = tw / 2 + 6;
      var maxX = Math.max(minX, wr.width - tw / 2 - 6);
      px = Math.max(minX, Math.min(maxX, px));
      py = Math.max(th + 16, py); // keep tooltip inside/above the wrapper
      tip.style.left = px + "px";
      tip.style.top = py + "px";
      tip.classList.add("show");
      tip.setAttribute("aria-hidden", "false");
    }

    function hideTip() {
      clearActive();
      tip.classList.remove("show");
      tip.setAttribute("aria-hidden", "true");
    }

    chartEl.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var row = e.target && e.target.closest ? e.target.closest(".cap-row") : null;
      if (!row) { hideTip(); return; }
      showTip(+row.dataset.idx, e.clientX, e.clientY);
    });
    chartEl.addEventListener("pointerleave", function (e) {
      if (touchPinned && e.pointerType === "touch") return;
      hideTip();
    });
    chartEl.addEventListener("pointerdown", function (e) {
      var row = e.target && e.target.closest ? e.target.closest(".cap-row") : null;
      if (!row) return;
      if (e.pointerType === "touch") touchPinned = true;
      showTip(+row.dataset.idx, e.clientX, e.clientY);
    });
    document.addEventListener("pointerdown", function (e) {
      if (!touchPinned) return;
      if (e.target && e.target.closest && e.target.closest("#capChart")) return;
      touchPinned = false;
      hideTip();
    });
    chartEl.addEventListener("focusin", function (e) {
      var hit = e.target && e.target.closest ? e.target.closest(".cap-row-hit") : null;
      if (!hit) return;
      var row = hit.closest(".cap-row");
      var target = row ? row.querySelector(".cap-target") : null;
      if (!row || !target) return;
      var wr = wrap.getBoundingClientRect();
      var tr = target.getBoundingClientRect();
      showTip(+row.dataset.idx, tr.left + tr.width / 2, tr.top - wr.top + 4);
    });
    chartEl.addEventListener("focusout", function (e) {
      if (e.target && e.target.closest && e.target.closest(".cap-row-hit")) hideTip();
    });
    chartEl.addEventListener("keydown", function (e) {
      if (e.key === "Escape") hideTip();
    });
  }

  function bindCapToggle() {
    var btn = $("#capTableToggle");
    var wrap = $("#capTableWrap");
    if (!btn || !wrap) return;
    btn.addEventListener("click", function () {
      var show = wrap.hidden;
      wrap.hidden = !show;
      btn.setAttribute("aria-expanded", show ? "true" : "false");
      btn.textContent = show ? "收起数据表" : "查看数据表";
    });
  }

  /* ============================================================
     Day grid (50 tiles)
     ============================================================ */
  function tileTopHTML(d, done) {
    var right = "";
    if (done) right = '<span class="tile-state" aria-hidden="true">' + CHECK_SVG + '</span>';
    else if (d.review) right = '<span class="tile-tag">' + (d.isFinale ? "终章" : "复盘") + '</span>';
    else right = '<span class="tile-state" aria-hidden="true"></span>';
    return '<span class="tile-d">D' + pad2(d.d) + '</span>' + right;
  }

  function tileLabel(d, done, isToday) {
    return "D" + pad2(d.d) + " " + d.title + " · 第 " + d.weekNum + " 周" +
      (d.review ? " · 复盘交付日" : "") + (done ? " · 已完成" : "") + (isToday ? " · 今天" : "") +
      "。点击打开当天任务";
  }

  function renderDayGrid() {
    var grid = $("#dayGrid");
    if (!grid) return;
    var html = "";
    DATA.weeks.forEach(function (w) {
      html += '<div class="dg-week-label"><b>W' + w.num + '</b><span>' + esc(w.short) + '</span></div>';
      w.days.forEach(function (d) {
        var full = DAY_BY_NUM[d.d];
        var done = isDone(d.d);
        var cls = "day-tile" + (d.review ? " is-review" : "") + (done ? " is-done" : "");
        html += '<button type="button" class="' + cls + '" data-day="' + d.d + '" data-week="' + w.id + '" aria-label="' + esc(tileLabel(full, done, false)) + '" title="' + esc("D" + pad2(d.d) + " · " + d.title) + '">' +
          '<span class="tile-top">' + tileTopHTML(full, done) + '</span>' +
          '<span class="tile-title">' + esc(d.title) + '</span>' +
          '</button>';
      });
    });
    var fin = DAY_BY_NUM[TOTAL_DAYS];
    var finDone = isDone(TOTAL_DAYS);
    html += '<div class="dg-week-label"><b>FIN</b><span>终章</span></div>';
    html += '<button type="button" class="day-tile is-review is-finale' + (finDone ? " is-done" : "") + '" data-day="' + TOTAL_DAYS + '" data-week="finale" aria-label="' + esc(tileLabel(fin, finDone, false)) + '" title="' + esc("D50 · " + fin.title) + '">' +
      '<span class="tile-top">' + tileTopHTML(fin, finDone) + '</span>' +
      '<span class="tile-title">' + esc(fin.title) + '</span>' +
      '</button>';
    grid.innerHTML = html;
    updateTiles();
  }

  function markActiveTile(n) {
    $$(".day-tile", $("#dayGrid")).forEach(function (t) {
      t.classList.toggle("is-active", +t.dataset.day === n);
    });
  }

  function updateTiles() {
    var grid = $("#dayGrid");
    if (!grid) return;
    var info = todayInfo();
    var todayNum = info.phase === "during" ? info.dayNum : 0;
    var activeTile = $(".day-tile.is-active", grid);
    var activeNum = activeTile ? +activeTile.dataset.day : 0;
    $$(".day-tile", grid).forEach(function (btn) {
      var n = +btn.dataset.day;
      var d = DAY_BY_NUM[n];
      if (!d) return;
      var done = isDone(n);
      var isToday = n === todayNum;
      btn.classList.toggle("is-done", done);
      btn.classList.toggle("is-today", isToday);
      btn.classList.toggle("is-active", n === activeNum);
      var top = $(".tile-top", btn);
      if (top) top.innerHTML = tileTopHTML(d, done);
      btn.setAttribute("aria-label", tileLabel(d, done, isToday));
    });
  }

  /* ============================================================
     Week tabs + panels
     ============================================================ */
  function renderWeekTabs() {
    var el = $("#weekTabs");
    if (!el) return;
    var html = "";
    DATA.weeks.forEach(function (w) {
      html += '<button type="button" class="week-tab" role="tab" id="tab-' + w.id + '" data-week="' + w.id + '" aria-selected="false" aria-controls="panel-' + w.id + '" tabindex="-1">' +
        '<span class="wt-num">W' + w.num + '</span><span>' + esc(w.short) + '</span><span class="wt-count" aria-hidden="true">0/7</span>' +
        '</button>';
    });
    html += '<button type="button" class="week-tab" role="tab" id="tab-finale" data-week="finale" aria-selected="false" aria-controls="panel-finale" tabindex="-1">' +
      '<span class="wt-num">FIN</span><span>终章</span><span class="wt-count" aria-hidden="true">0/1</span>' +
      '</button>';
    el.innerHTML = html;
  }

  function taskListHTML(items) {
    return items.map(function (x) {
      return '<li><span class="task-time">' + esc(x.t) + '</span><p>' + esc(x.text) + '</p></li>';
    }).join("");
  }

  function dayCardHTML(d) {
    var n = d.d;
    var open = !!state.openDays[n];
    var coreM = sumMin(d.core);
    var stM = sumMin(d.stretch);

    var chips = '<span class="kind-chip' + (d.isFinale ? " is-finale" : d.review ? " is-review" : "") + '">' + esc(d.kind) + '</span>';
    if (d.review && !d.isFinale) chips += '<span class="kind-chip">交付日</span>';
    if (d.mid) chips += '<span class="kind-chip is-mid">期中校准</span>';
    if (d.isFinale) chips += '<span class="kind-chip is-review">终章</span>';

    return '<article class="day-card' + (d.review ? " is-review" : "") + (open ? " open" : "") + '" id="day-' + n + '" data-day="' + n + '">' +
      '<div class="day-head">' +
        '<button type="button" class="day-toggle" id="day-toggle-' + n + '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="day-body-' + n + '" data-day-toggle="' + n + '">' +
          '<span class="day-num">D' + pad2(n) + '</span>' +
          '<span class="day-head-main">' +
            '<span class="day-tags">' + chips + '</span>' +
            '<span class="day-title">' + esc(d.title) + '</span>' +
            '<span class="day-meta">保底 ' + coreM + '′<span class="meta-stretch"> · 加餐 ' + stM + '′</span></span>' +
          '</span>' +
          '<span class="chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>' +
        '</button>' +
        '<button type="button" class="day-check" data-complete="' + n + '" aria-pressed="false" aria-label="标记 D' + pad2(n) + ' 为已完成">' +
          '<span class="check-box" aria-hidden="true">' + CHECK_SVG + '</span>' +
          '<span class="check-label">完成</span>' +
        '</button>' +
      '</div>' +
      '<div class="day-body" id="day-body-' + n + '"' + (open ? "" : " hidden") + '>' +
        '<div class="day-body-inner">' +
          '<div class="day-content">' +
            '<p class="day-goal"><span>今日目标 / GOAL</span>' + esc(d.goal) + '</p>' +
            '<div class="task-block core-block">' +
              '<h4><span class="block-label">保底</span>必做<span class="block-sub">约 ' + coreM + '′ · 即使只有一小时，也先完成这部分</span></h4>' +
              '<ul class="task-list">' + taskListHTML(d.core) + '</ul>' +
            '</div>' +
            '<div class="task-block stretch-block">' +
              '<h4><span class="block-label">加餐</span>进阶<span class="block-sub">约 ' + stM + '′ · 时间允许再做，不做不影响主线</span></h4>' +
              '<ul class="task-list">' + taskListHTML(d.stretch) + '</ul>' +
            '</div>' +
          '</div>' +
          '<aside class="day-side">' +
            '<div class="side-box deliver-box"><h4>今日交付 / DELIVERABLE</h4><p>' + esc(d.deliver) + '</p></div>' +
            '<div class="side-box res-box"><h4>资源锚点 / RESOURCES</h4><p>' + esc(d.res) + '</p></div>' +
          '</aside>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function weekPanelHTML(w) {
    var p = DATA.phases[w.phase];
    var coreM = w.days.reduce(function (a, d) { return a + sumMin(d.core); }, 0);
    var stM = w.days.reduce(function (a, d) { return a + sumMin(d.stretch); }, 0);
    return '<section class="week-panel" id="panel-' + w.id + '" role="tabpanel" aria-labelledby="tab-' + w.id + '" data-week="' + w.id + '" hidden>' +
      '<div class="week-hero" style="--phase-color: var(--phase-' + w.phase + ')">' +
        '<div class="week-index" aria-hidden="true"><span>WEEK</span><b>' + pad2(w.num) + '</b></div>' +
        '<div class="week-hero-main">' +
          '<p class="week-eyebrow"><i class="phase-dot p' + w.phase + '"></i>W' + w.num + ' · ' + esc(p.name) + ' <span>·</span> ' + esc(w.en) + '</p>' +
          '<h3>' + esc(w.theme) + '<small>' + esc(w.subtitle) + '</small></h3>' +
          '<p class="week-why">' + esc(w.why) + '</p>' +
          '<div class="week-question"><span>本周问题</span><p>' + esc(w.question) + '</p></div>' +
          (w.techNote ? '<p class="week-tech-note"><strong>实现栈建议：</strong>' + esc(w.techNote) + '</p>' : '') +
        '</div>' +
        '<div class="week-output-card">' +
          '<span class="mini-label">本周交付 / WEEKLY OUTPUT</span>' +
          '<strong>' + esc(w.output.name) + '</strong>' +
          '<p>' + esc(w.output.detail) + '</p>' +
          '<div class="week-mini-progress"><span>完成度</span><div class="wbar"><i></i></div><b>0/7</b></div>' +
        '</div>' +
      '</div>' +
      '<div class="week-days-toolbar">' +
        '<span data-week-summary="' + w.id + '">保底 ' + coreM + '′ · 加餐约 ' + stM + '′ · 已完成 0/' + w.days.length + '</span>' +
        '<button class="text-btn" type="button" data-expand-week="' + w.id + '" aria-expanded="false">展开本周全部</button>' +
      '</div>' +
      '<div class="day-list">' + w.days.map(function (d) { return dayCardHTML(DAY_BY_NUM[d.d]); }).join("") + '</div>' +
    '</section>';
  }

  function finalePanelHTML() {
    var d = DAY_BY_NUM[TOTAL_DAYS];
    var coreM = sumMin(d.core);
    var stM = sumMin(d.stretch);
    return '<section class="week-panel" id="panel-finale" role="tabpanel" aria-labelledby="tab-finale" data-week="finale" hidden>' +
      '<div class="week-hero" style="--phase-color: var(--phase-3)">' +
        '<div class="week-index" aria-hidden="true"><span>FINALE</span><b>50</b></div>' +
        '<div class="week-hero-main">' +
          '<p class="week-eyebrow"><i class="phase-dot p3"></i>终章 · 成果路演 <span>·</span> SHOWCASE &amp; NEXT 90 DAYS</p>' +
          '<h3>成果路演与再出发<small>把 50 天讲成一个 60 分钟的故事</small></h3>' +
          '<p class="week-why">今天不再学新知识点，而是把 7 周的作品串成一条叙事：你解决什么问题、拿什么证据、下一步做什么。听众不需要懂技术细节，只需要记住你的研究身份。</p>' +
          '<div class="week-question"><span>终章问题</span><p>如果只能用 6 页证明这 50 天没有白费，你会讲哪 6 件事？</p></div>' +
        '</div>' +
        '<div class="week-output-card">' +
          '<span class="mini-label">终章交付 / FINAL OUTPUT</span>' +
          '<strong>路演材料 + 反馈记录 + 90 天计划 v2 + 作品集索引</strong>' +
          '<p>6 页路演材料、至少 2 位听众的反馈、修订后的 90 天计划，以及 7 件作品的总索引。</p>' +
          '<div class="week-mini-progress"><span>完成度</span><div class="wbar"><i></i></div><b>0/1</b></div>' +
        '</div>' +
      '</div>' +
      '<div class="week-days-toolbar">' +
        '<span data-week-summary="finale">保底 ' + coreM + '′ · 加餐约 ' + stM + '′ · 已完成 0/1</span>' +
        '<button class="text-btn" type="button" data-expand-week="finale" aria-expanded="true">收起终章</button>' +
      '</div>' +
      '<div class="day-list">' + dayCardHTML(d) + '</div>' +
    '</section>';
  }

  function renderWeekPanels() {
    var el = $("#weekPanels");
    if (!el) return;
    el.innerHTML = DATA.weeks.map(weekPanelHTML).join("") + finalePanelHTML();
  }

  function setActiveWeek(id, focusTab) {
    var ok = id === "finale" || !!WEEK_BY_ID[id];
    if (!ok) id = "w1";
    state.activeWeek = id;
    $$(".week-tab", $("#weekTabs")).forEach(function (b) {
      var on = b.dataset.week === id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on && focusTab) b.focus();
    });
    $$(".week-panel", $("#weekPanels")).forEach(function (p) {
      p.hidden = p.dataset.week !== id;
    });
    // 移动端周标签横向滚动：把当前标签滚到可见区域（只滚标签条，不动页面）
    var tabsEl = $("#weekTabs");
    if (tabsEl && tabsEl.scrollWidth > tabsEl.clientWidth + 2) {
      var activeTab = $('.week-tab[aria-selected="true"]', tabsEl);
      if (activeTab) {
        var tr = activeTab.getBoundingClientRect();
        var br = tabsEl.getBoundingClientRect();
        var delta = (tr.left - br.left) - (br.width - tr.width) / 2;
        tabsEl.scrollTo({ left: Math.max(0, tabsEl.scrollLeft + delta) });
      }
    }
  }

  function weekKeyOfDay(n) {
    var d = DAY_BY_NUM[n];
    if (!d) return "w1";
    return d.isFinale ? "finale" : d.weekId;
  }

  function updateExpandAllLabel(weekKey) {
    var panel = $('.week-panel[data-week="' + weekKey + '"]', $("#weekPanels"));
    if (!panel) return;
    var btn = $("[data-expand-week]", panel);
    if (!btn) return;
    var cards = $$(".day-card", panel);
    var allOpen = cards.length > 0 && cards.every(function (c) { return c.classList.contains("open"); });
    btn.textContent = allOpen ? (weekKey === "finale" ? "收起终章" : "收起本周全部") : (weekKey === "finale" ? "展开终章" : "展开本周全部");
    btn.setAttribute("aria-expanded", allOpen ? "true" : "false");
  }

  function setDayOpen(n, open) {
    var card = document.getElementById("day-" + n);
    if (!card) return;
    card.classList.toggle("open", open);
    var body = document.getElementById("day-body-" + n);
    if (body) body.hidden = !open;
    var tgl = $(".day-toggle", card);
    if (tgl) tgl.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { state.openDays[n] = true; markActiveTile(n); }
    else delete state.openDays[n];
    updateExpandAllLabel(weekKeyOfDay(n));
  }

  function focusDay(n, doScroll) {
    var d = DAY_BY_NUM[n];
    if (!d) return;
    setActiveWeek(weekKeyOfDay(n), false);
    setDayOpen(n, true);
    var card = document.getElementById("day-" + n);
    if (!card) return;
    var tgl = $(".day-toggle", card);
    if (tgl && doScroll) {
      try { tgl.focus({ preventScroll: true }); } catch (e) { /* older browsers */ }
    }
    if (doScroll !== false) {
      requestAnimationFrame(function () {
        var header = $("#siteHeader");
        var offset = (header ? header.offsetHeight : 68) + 14;
        var top = card.getBoundingClientRect().top + (window.pageYOffset || window.scrollY) - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced() ? "auto" : "smooth" });
      });
    }
  }

  /* ============================================================
     Completion state + syncing
     ============================================================ */
  function toggleDone(n) {
    if (!(n >= 1 && n <= TOTAL_DAYS)) return;
    var i = state.done.indexOf(n);
    var adding = i === -1;
    if (adding) state.done.push(n); else state.done.splice(i, 1);
    state.done.sort(function (a, b) { return a - b; });
    store.set("ai50.done", JSON.stringify(state.done));
    syncAll();
    if (adding) {
      showToast(state.done.length === TOTAL_DAYS ? "D" + pad2(n) + " 已完成 · 50 天全部走完，了不起！" : "D" + pad2(n) + " 已标记完成");
    } else {
      showToast("已取消 D" + pad2(n) + " 的完成标记");
    }
  }

  function updateDayCards() {
    $$(".day-card", $("#weekPanels")).forEach(function (card) {
      var n = +card.dataset.day;
      var done = isDone(n);
      card.classList.toggle("is-done", done);
      var chk = $(".day-check", card);
      if (!chk) return;
      chk.setAttribute("aria-pressed", done ? "true" : "false");
      chk.setAttribute("aria-label", (done ? "取消 D" : "标记 D") + pad2(n) + (done ? " 的完成状态" : " 为已完成"));
      var label = $(".check-label", chk);
      if (label) label.textContent = done ? "已完成" : "完成";
    });
  }

  function updateWeekProgress() {
    DATA.weeks.forEach(function (w) {
      var doneN = doneCountIn(w.days);
      var tabCount = $('.week-tab[data-week="' + w.id + '"] .wt-count', $("#weekTabs"));
      if (tabCount) tabCount.textContent = doneN + "/" + w.days.length;
      var panel = $('.week-panel[data-week="' + w.id + '"]', $("#weekPanels"));
      if (!panel) return;
      var bar = $(".wbar i", panel);
      if (bar) bar.style.width = (doneN / w.days.length * 100).toFixed(1) + "%";
      var num = $(".week-mini-progress b", panel);
      if (num) num.textContent = doneN + "/" + w.days.length;
      var sum = $("[data-week-summary]", panel);
      if (sum) {
        sum.textContent = "保底 " + w.days.reduce(function (a, d) { return a + sumMin(d.core); }, 0) +
          "′ · 加餐约 " + w.days.reduce(function (a, d) { return a + sumMin(d.stretch); }, 0) +
          "′ · 已完成 " + doneN + "/" + w.days.length;
      }
    });
    // finale
    var finDone = isDone(TOTAL_DAYS) ? 1 : 0;
    var fCount = $('.week-tab[data-week="finale"] .wt-count', $("#weekTabs"));
    if (fCount) fCount.textContent = finDone + "/1";
    var fPanel = $('.week-panel[data-week="finale"]', $("#weekPanels"));
    if (fPanel) {
      var fBar = $(".wbar i", fPanel);
      if (fBar) fBar.style.width = (finDone * 100) + "%";
      var fNum = $(".week-mini-progress b", fPanel);
      if (fNum) fNum.textContent = finDone + "/1";
      var d50 = DAY_BY_NUM[TOTAL_DAYS];
      var fSum = $("[data-week-summary]", fPanel);
      if (fSum) fSum.textContent = "保底 " + sumMin(d50.core) + "′ · 加餐约 " + sumMin(d50.stretch) + "′ · 已完成 " + finDone + "/1";
    }
  }

  function updateHeaderProgress() {
    var ring = $("#headerProgressRing");
    var txt = $("#headerProgressText");
    var doneN = state.done.length;
    var C = 2 * Math.PI * 14.5;
    if (ring) {
      ring.style.strokeDasharray = C.toFixed(2);
      ring.style.strokeDashoffset = (C * (1 - doneN / TOTAL_DAYS)).toFixed(2);
    }
    if (txt) txt.textContent = doneN + "/" + TOTAL_DAYS;
    var hp = $(".header-progress");
    if (hp) hp.setAttribute("aria-label", "学习总进度：" + doneN + " / " + TOTAL_DAYS + " 天");
  }

  /* ============================================================
     Today card + launch pad
     ============================================================ */
  function renderToday() {
    var info = todayInfo();
    var day = info.day;
    var done = isDone(info.dayNum);
    var dayEl = $("#todayDayNum");
    var dateEl = $("#todayDateText");
    var weekEl = $("#todayWeek");
    var titleEl = $("#todayTitle");
    var goalEl = $("#todayGoal");
    var firstEl = $("#todayFirst");
    var jumpBtn = $("#todayJump");
    var doneBtn = $("#todayDone");
    var card = $("#todayCard");

    if (dayEl) dayEl.textContent = "D" + pad2(info.dayNum);
    if (card) card.classList.toggle("is-done", info.phase !== "before" && done);

    if (info.phase === "before") {
      if (dateEl) dateEl.textContent = "距启动还有 " + info.daysUntil + " 天";
      if (weekEl) weekEl.textContent = "待启动 · 第 1 周 · 地基重构";
      if (titleEl) titleEl.textContent = "先定好启动日，再把今天的第一步走完";
      if (goalEl) goalEl.textContent = "计划从 " + mdCN(info.date) + " 开始（周" + weekdayCN(info.date) + "）。你可以修改启动日，也可以提前预览第 1 天：写下 3 个真实问题、做 7 维基线自评、搭好环境。";
      if (firstEl) firstEl.innerHTML = "<b>提前准备（D01 · " + esc(day.core[0].t) + "）：</b>" + esc(day.core[0].text);
      if (jumpBtn) { jumpBtn.textContent = "预览第 1 天"; jumpBtn.dataset.target = "1"; }
      if (doneBtn) { doneBtn.disabled = true; doneBtn.setAttribute("aria-pressed", "false"); doneBtn.textContent = "尚未启动"; }
      return;
    }

    if (info.phase === "during") {
      if (dateEl) dateEl.textContent = mdCN(info.date) + " · 周" + weekdayCN(info.date);
      if (weekEl) weekEl.textContent = (day.isFinale ? "终章 · 成果路演" : "第 " + day.weekNum + " 周 · " + day.weekTheme) + " · 第 " + info.dayNum + " / " + TOTAL_DAYS + " 天";
      if (titleEl) titleEl.textContent = day.title;
      if (goalEl) goalEl.textContent = day.goal;
      if (firstEl) {
        if (done) {
          firstEl.innerHTML = "<b>今天已完成 ✓</b> 若还有精力，可以选做加餐：" + esc(day.stretch[0].text);
        } else {
          firstEl.innerHTML = "<b>第一步（" + esc(day.core[0].t) + "）：</b>" + esc(day.core[0].text);
        }
      }
      if (jumpBtn) { jumpBtn.textContent = "定位到今天"; jumpBtn.dataset.target = String(info.dayNum); }
      if (doneBtn) {
        doneBtn.disabled = false;
        doneBtn.dataset.day = String(info.dayNum);
        doneBtn.setAttribute("aria-pressed", done ? "true" : "false");
        doneBtn.textContent = done ? "已完成 ✓" : "标记完成";
      }
      return;
    }

    // after day 50
    if (dateEl) dateEl.textContent = "计划周期已结束";
    if (weekEl) weekEl.textContent = "终章 · 成果路演 · 第 " + TOTAL_DAYS + " / " + TOTAL_DAYS + " 天";
    if (titleEl) titleEl.textContent = day.title;
    if (goalEl) goalEl.textContent = day.goal;
    if (firstEl) {
      firstEl.innerHTML = done
        ? "<b>50 天计划已走完 ✓</b> 接下来按 90 天计划推进三个硬节点：申报书提交、论文投出、教学包实施。"
        : "<b>下一步：</b>查看第 50 天路演任务；若已完成路演，可在右侧补记 D50 完成。";
    }
    if (jumpBtn) { jumpBtn.textContent = "查看第 50 天"; jumpBtn.dataset.target = String(TOTAL_DAYS); }
    if (doneBtn) {
      doneBtn.disabled = false;
      doneBtn.dataset.day = String(TOTAL_DAYS);
      doneBtn.setAttribute("aria-pressed", done ? "true" : "false");
      doneBtn.textContent = done ? "已完成 ✓" : "补记完成";
    }
  }

  function renderLaunchInfo() {
    var start = parseISO(state.startISO);
    var end = addDays(start, TOTAL_DAYS - 1);
    var rangeText = dotISO(state.startISO) + " 启动 · " + dotISO(toISO(end)) + " 路演";
    var planEl = $("#planRangeText");
    if (planEl) planEl.textContent = rangeText;
    var todayRange = $("#todayRange");
    if (todayRange) todayRange.textContent = "计划周期：" + dotISO(state.startISO) + " — " + dotISO(toISO(end)) + " · 共 50 天";
    var sumEl = $("#progressSummary");
    if (sumEl) {
      var totalM = doneMinutes("all");
      var coreM = doneMinutes("core");
      var stM = doneMinutes("stretch");
      sumEl.textContent = "已完成 " + state.done.length + " / " + TOTAL_DAYS + " 天 · 累计约 " + fmtH(totalM / 60) +
        " 小时（保底 " + fmtH(coreM / 60) + " h + 加餐 " + fmtH(stM / 60) + " h）";
    }
    var sd = $("#startDate");
    var sdb = $("#startDateBottom");
    if (sd && sd.value !== state.startISO) sd.value = state.startISO;
    if (sdb && sdb.value !== state.startISO) sdb.value = state.startISO;
  }

  function syncAll() {
    updateHeaderProgress();
    renderToday();
    renderLaunchInfo();
    updateDayCards();
    updateTiles();
    updateWeekProgress();
  }

  function setStartDate(val) {
    var d = parseISO(val);
    if (!d) {
      var sd = $("#startDate"); var sdb = $("#startDateBottom");
      if (sd) sd.value = state.startISO;
      if (sdb) sdb.value = state.startISO;
      return;
    }
    state.startISO = toISO(d);
    store.set("ai50.start", state.startISO);
    syncAll();
    var end = addDays(d, TOTAL_DAYS - 1);
    showToast("启动日已设为 " + mdDateCN(d) + "，第 50 天为 " + mdDateCN(end));
  }

  /* ============================================================
     Budget toggle + theme
     ============================================================ */
  function setBudget(mode, silent) {
    state.budget = mode === "lean" ? "lean" : "full";
    store.set("ai50.budget", state.budget);
    document.body.dataset.budget = state.budget;
    $$("#budgetToggle button").forEach(function (b) {
      var on = b.dataset.budget === state.budget;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var note = $("#budgetNote");
    if (note) {
      note.textContent = state.budget === "lean"
        ? "60′ 保底模式：只显示每天的核心任务，加餐已隐藏。先保证不断链，余力再切回完整模式。"
        : "完整模式：保底任务 + 进阶加餐全部显示。只有 1 小时的日子，切到“60′ 保底”即可。";
    }
    if (!silent) {
      showToast(state.budget === "lean" ? "已切换到 60′ 保底模式，加餐已隐藏" : "已切换到 90–120′ 完整模式，加餐已显示");
    }
  }

  function updateThemeButton() {
    var btn = $("#themeToggle");
    if (!btn) return;
    var dark = root.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-label", dark ? "切换到浅色模式" : "切换到深色模式");
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    btn.title = dark ? "切换到浅色模式" : "切换到深色模式";
  }

  /* ============================================================
     Markdown export
     ============================================================ */
  function pushDayMd(L, d, level) {
    var hashes = new Array(level + 1).join("#");
    var done = isDone(d.d);
    L.push("");
    L.push(hashes + " D" + pad2(d.d) + " · [" + d.kind + "] " + d.title + (done ? " ✅ 已完成" : ""));
    L.push("");
    L.push("- **今日目标**：" + d.goal);
    L.push("- **保底任务（约 " + sumMin(d.core) + "′）**");
    d.core.forEach(function (x) { L.push("  - " + x.t + " " + x.text); });
    L.push("- **进阶加餐（约 " + sumMin(d.stretch) + "′）**");
    d.stretch.forEach(function (x) { L.push("  - " + x.t + " " + x.text); });
    L.push("- **今日交付**：" + d.deliver);
    L.push("- **资源锚点**：" + d.res);
  }

  function buildMarkdown() {
    var L = [];
    var start = parseISO(state.startISO);
    var end = addDays(start, TOTAL_DAYS - 1);
    var now = new Date();
    var stamp = toISO(now) + " " + pad2(now.getHours()) + ":" + pad2(now.getMinutes());

    L.push("# " + DATA.meta.title);
    L.push("");
    L.push("> " + DATA.meta.subtitle + " · 每天 1–2 小时，50 天从筑基到成果");
    L.push("");
    L.push("- 启动日：" + state.startISO + "（" + mdDateCN(start) + "）");
    L.push("- 结营路演：" + toISO(end) + "（" + mdDateCN(end) + "，第 50 天）");
    L.push("- 当前进度：" + state.done.length + " / " + TOTAL_DAYS + " 天");
    L.push("- 累计投入：约 " + fmtH(doneMinutes("all") / 60) + " 小时（保底 " + fmtH(doneMinutes("core") / 60) + " h + 加餐 " + fmtH(doneMinutes("stretch") / 60) + " h）");
    L.push("- 导出时间：" + stamp);
    L.push("");
    L.push("---");
    L.push("");
    L.push("## 能力画像（Day 1 起点 → Day 50 目标）");
    L.push("");
    L.push("| 能力维度 | 起点 | 目标 | 提升 | 第 50 天验收证据 |");
    L.push("| --- | ---: | ---: | ---: | --- |");
    DATA.chart.forEach(function (c) {
      L.push("| " + mdCell(c.label) + " | " + c.start.toFixed(1) + " | " + c.target.toFixed(1) + " | +" + (c.target - c.start).toFixed(1) + " | " + mdCell(c.evidence) + " |");
    });
    L.push("");
    L.push("## 三阶段结构");
    L.push("");
    [1, 2, 3].forEach(function (k) {
      var p = DATA.phases[k];
      L.push("- **" + p.name + "（" + p.range + "）**：" + p.desc);
    });
    L.push("");
    L.push("---");

    DATA.weeks.forEach(function (w) {
      var doneN = doneCountIn(w.days);
      var coreM = w.days.reduce(function (a, d) { return a + sumMin(d.core); }, 0);
      var stM = w.days.reduce(function (a, d) { return a + sumMin(d.stretch); }, 0);
      L.push("");
      L.push("## 第 " + w.num + " 周 · " + w.theme + "（" + w.subtitle + "）");
      L.push("");
      L.push("- 阶段：" + DATA.phases[w.phase].name + " · " + DATA.phases[w.phase].range);
      L.push("- 本周问题：" + w.question);
      L.push("- 本周产出：**" + w.output.name + "** —— " + w.output.detail);
      L.push("- 完成度：" + doneN + " / " + w.days.length + " 天 · 保底约 " + coreM + "′ + 加餐约 " + stM + "′");
      L.push("- 设计意图：" + w.why);
      if (w.techNote) L.push("- 实现栈建议：" + w.techNote);
      w.days.forEach(function (d) { pushDayMd(L, DAY_BY_NUM[d.d], 3); });
    });

    L.push("");
    L.push("---");
    L.push("");
    L.push("## 终章 · Day 50：成果路演与再出发");
    pushDayMd(L, DATA.finale, 3);
    L.push("");
    L.push("---");
    L.push("");
    L.push("## 第 51–90 天 · 延伸计划");
    L.push("");
    L.push("- **第 51–62 天 · 定稿与提交**：申报书按评审意见定稿并提交；论文按红队意见修改后投出或上预印本；教学包在课堂开始第一轮实施并收集前测数据。");
    L.push("- **第 63–76 天 · 实验与数据**：完成主实验或数据收集，保持每周实验日志；记录教学前测 / 后测、学生反馈与失败案例；每两周一次同行交流。");
    L.push("- **第 77–90 天 · 复盘与扩圈**：处理投稿 / 返修，或把教学实施写成教改论文初稿；启动 1 项学生大创 / 竞赛；更新“职业韧性仪表盘”并设定下一个假期冲刺主题。");
    L.push("");
    L.push("## 执行规则（摘要）");
    L.push("");
    L.push("- 每天 60 分钟保底，状态好时再加 25–55 分钟加餐；断档时使用 20 分钟“最小可行日”。");
    L.push("- 每周第 7 天复盘：交付验收、证据盘点、认知更新、精力审计、下周取舍。");
    L.push("- 学术红线：不编造文献 / 数据 / 结果 / 引用；不让 AI 代替核心论证与写作；按学校、期刊与基金要求声明 AI 使用。");
    L.push("- 职称、课题、期刊与合规要求，以所在学校、主管部门、期刊与基金官方最新文件为准。");
    L.push("");
    return L.join("\n");
  }

  function exportMarkdown() {
    var md = buildMarkdown();
    var blob = new Blob(["﻿" + md], { type: "text/markdown;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "AI50-50天学习计划.md";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    showToast("已导出完整计划（含当前进度与启动日）");
  }

  function resetProgress() {
    if (state.done.length === 0) {
      showToast("当前没有完成记录，无需清空");
      return;
    }
    var ok = false;
    try {
      ok = window.confirm("确定清空全部 " + state.done.length + " 条完成记录吗？\n启动日、时间预算与主题偏好会保留；此操作无法撤销。");
    } catch (e) { ok = false; }
    if (!ok) return;
    state.done = [];
    store.set("ai50.done", "[]");
    syncAll();
    showToast("已清空 50 天完成记录");
  }

  /* ============================================================
     Navigation: scrollspy, back-to-top, header height
     ============================================================ */
  var navLinks = $$(".nav a[data-nav]");
  var spySections = navLinks.map(function (a) { return document.getElementById(a.dataset.nav); }).filter(Boolean);

  function headerHeight() {
    var h = $("#siteHeader");
    return h ? h.offsetHeight : 68;
  }

  function updateHeaderVar() {
    var h = headerHeight();
    if (h > 0) root.style.setProperty("--header-h", h + "px");
  }

  function updateSpy(y) {
    var offset = y + headerHeight() + 130;
    var current = "";
    spySections.forEach(function (sec) {
      if (sec.offsetTop <= offset) current = sec.id;
    });
    var doc = document.documentElement;
    if (y + window.innerHeight >= doc.scrollHeight - 6) current = "toolkit";
    navLinks.forEach(function (a) {
      var on = a.dataset.nav === current;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
  }

  var scrollTicking = false;
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var header = $("#siteHeader");
    if (header) header.classList.toggle("scrolled", y > 6);
    var toTop = $("#toTop");
    if (toTop) toTop.classList.toggle("show", y > 680);
    updateSpy(y);
  }

  /* ============================================================
     Reveal on scroll
     ============================================================ */
  var revealEls = [];
  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
  function initReveal() {
    revealEls = $$(".reveal");
    if (!("IntersectionObserver" in window) || prefersReduced()) {
      revealAll();
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
    window.addEventListener("beforeprint", revealAll);
  }

  /* ============================================================
     Event bindings
     ============================================================ */
  function bindEvents() {
    // theme
    var themeBtn = $("#themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var dark = root.getAttribute("data-theme") === "dark";
        var next = dark ? "light" : "dark";
        root.setAttribute("data-theme", next);
        store.set("ai50.theme", next);
        var meta = $('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", next === "dark" ? "#0b141b" : "#0e1820");
        updateThemeButton();
        showToast(next === "dark" ? "已切换到深色模式" : "已切换到浅色模式");
      });
    }

    // print
    ["#printTop", "#printPlan"].forEach(function (sel) {
      var b = $(sel);
      if (b) b.addEventListener("click", function () {
        revealAll();
        try { window.print(); } catch (e) {}
      });
    });

    // today card
    var jumpBtn = $("#todayJump");
    if (jumpBtn) jumpBtn.addEventListener("click", function () {
      focusDay(+jumpBtn.dataset.target || 1, true);
    });
    var doneBtn = $("#todayDone");
    if (doneBtn) doneBtn.addEventListener("click", function () {
      if (doneBtn.disabled) return;
      var n = +doneBtn.dataset.day;
      if (n) toggleDone(n);
    });

    // start date inputs
    ["#startDate", "#startDateBottom"].forEach(function (sel) {
      var inp = $(sel);
      if (!inp) return;
      inp.addEventListener("change", function () { setStartDate(inp.value); });
    });

    // day grid
    var grid = $("#dayGrid");
    if (grid) grid.addEventListener("click", function (e) {
      var tile = e.target.closest ? e.target.closest(".day-tile") : null;
      if (tile) focusDay(+tile.dataset.day, true);
    });

    // week tabs
    var tabsEl = $("#weekTabs");
    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        var tab = e.target.closest ? e.target.closest(".week-tab") : null;
        if (tab) setActiveWeek(tab.dataset.week, false);
      });
      tabsEl.addEventListener("keydown", function (e) {
        var tab = e.target.closest ? e.target.closest(".week-tab") : null;
        if (!tab) return;
        var tabs = $$(".week-tab", tabsEl);
        var idx = tabs.indexOf(tab);
        var next = -1;
        if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next >= 0) {
          e.preventDefault();
          setActiveWeek(tabs[next].dataset.week, true);
        }
      });
    }

    // week panels: accordion, completion, expand-all
    var panelsEl = $("#weekPanels");
    if (panelsEl) panelsEl.addEventListener("click", function (e) {
      var t = e.target;
      var toggle = t.closest ? t.closest(".day-toggle") : null;
      if (toggle) {
        var card = toggle.closest(".day-card");
        setDayOpen(+card.dataset.day, !card.classList.contains("open"));
        return;
      }
      var chk = t.closest ? t.closest(".day-check") : null;
      if (chk) {
        toggleDone(+chk.dataset.complete);
        return;
      }
      var exp = t.closest ? t.closest("[data-expand-week]") : null;
      if (exp) {
        var key = exp.dataset.expandWeek;
        var panel = $('.week-panel[data-week="' + key + '"]', panelsEl);
        if (!panel) return;
        var cards = $$(".day-card", panel);
        var allOpen = cards.every(function (c) { return c.classList.contains("open"); });
        cards.forEach(function (c) {
          var n = +c.dataset.day;
          var open = !allOpen;
          c.classList.toggle("open", open);
          var body = $("#day-body-" + n);
          if (body) body.hidden = !open;
          var tgl = $(".day-toggle", c);
          if (tgl) tgl.setAttribute("aria-expanded", open ? "true" : "false");
          if (open) state.openDays[n] = true; else delete state.openDays[n];
        });
        updateExpandAllLabel(key);
        markActiveTile(0);
      }
    });

    // budget toggle
    var budgetEl = $("#budgetToggle");
    if (budgetEl) budgetEl.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-budget]") : null;
      if (b) setBudget(b.dataset.budget, false);
    });

    // chart table toggle
    bindCapToggle();

    // launch pad actions
    var jumpTodayBtn = $("#jumpTodayBtn");
    if (jumpTodayBtn) jumpTodayBtn.addEventListener("click", function () {
      var target = document.getElementById("today");
      if (!target) return;
      var top = target.getBoundingClientRect().top + (window.pageYOffset || window.scrollY) - headerHeight() - 10;
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced() ? "auto" : "smooth" });
    });

    var exportBtn = $("#exportMd");
    if (exportBtn) exportBtn.addEventListener("click", exportMarkdown);

    var resetBtn = $("#resetProgress");
    if (resetBtn) resetBtn.addEventListener("click", resetProgress);

    // back to top
    var toTop = $("#toTop");
    if (toTop) toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
    });

    // brand link to top
    var brand = $(".brand");
    if (brand) brand.addEventListener("click", function () {
      // allow default hash jump; nothing else needed
    });

    // scroll
    window.addEventListener("scroll", function () {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(function () {
          scrollTicking = false;
          onScroll();
        });
      }
    }, { passive: true });

    // resize: header height + chart mode
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        updateHeaderVar();
        onScroll();
        if (capModeNow() !== capMode) {
          renderCapChart();
          var tip = $("#capTooltip");
          if (tip) { tip.classList.remove("show"); tip.setAttribute("aria-hidden", "true"); }
        }
      }, 120);
    });
    if ("ResizeObserver" in window) {
      try {
        new ResizeObserver(function () { updateHeaderVar(); }).observe($("#siteHeader"));
      } catch (e) {}
    }
  }

  /* ============================================================
     Init
     ============================================================ */
  function init() {
    loadState();

    var info = todayInfo();
    if (info.phase === "before") state.openDays[1] = true;
    else if (info.phase === "during") state.openDays[info.dayNum] = true;
    else state.openDays[TOTAL_DAYS] = true;

    updateThemeButton();
    setBudget(state.budget, true);

    renderCapChart();
    renderCapTable();
    bindCapChart();

    renderWeekTabs();
    renderWeekPanels();
    renderDayGrid();

    var initWeek = info.phase === "during"
      ? (info.day.isFinale ? "finale" : info.day.weekId)
      : (info.phase === "before" ? "w1" : "finale");
    setActiveWeek(initWeek, false);

    $$(".week-panel", $("#weekPanels")).forEach(function (p) { updateExpandAllLabel(p.dataset.week); });

    syncAll();
    bindEvents();
    initReveal();

    updateHeaderVar();
    onScroll();
    if (document.readyState !== "complete") {
      window.addEventListener("load", function () { updateHeaderVar(); onScroll(); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
