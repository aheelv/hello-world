/* ==========================================================================
   portal.js — 站点合集首页的渐进增强（零依赖）
   首页卡片是纯静态 HTML：禁用 JS / 离线打开时内容依旧完整可见。
   本脚本只提供：即时搜索、主题域/分组/页面计数、空分组与空主题域折叠、无结果提示。
   结构：.pcard（页面）⊂ .pgroup（分组）⊂ .cluster（主题域），新增页面无需改本文件。
   ========================================================================== */
(function () {
  "use strict";

  var cards = Array.prototype.slice.call(document.querySelectorAll(".pcard"));
  var groups = Array.prototype.slice.call(document.querySelectorAll(".pgroup"));
  var clusters = Array.prototype.slice.call(document.querySelectorAll(".cluster"));
  var input = document.getElementById("portal-search");
  var hint = document.getElementById("search-hint");
  var empty = document.getElementById("noresult");
  var countEl = document.getElementById("match-count");

  function textOf(card) {
    return (card.getAttribute("data-search") || card.textContent || "")
      .replace(/\s+/g, " ").toLowerCase();
  }
  cards.forEach(function (c) {
    if (!c.getAttribute("data-search")) c.setAttribute("data-search", textOf(c));
  });

  var total = cards.length;
  var statPages = document.getElementById("stat-pages");
  var statGroups = document.getElementById("stat-groups");
  var statClusters = document.getElementById("stat-clusters");
  if (statPages) statPages.textContent = String(total);
  if (statGroups) statGroups.textContent = String(groups.length);
  if (statClusters) statClusters.textContent = String(clusters.length);

  function apply(q) {
    var words = q.toLowerCase().replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
    var shown = 0;
    cards.forEach(function (c) {
      var hay = c.getAttribute("data-search") || "";
      var ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
      c.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach(function (g) {
      var visible = g.querySelectorAll(".pcard:not([hidden])").length;
      g.hidden = visible === 0;
    });
    clusters.forEach(function (cl) {
      var visible = cl.querySelectorAll(".pcard:not([hidden])").length;
      cl.hidden = visible === 0;
    });
    if (countEl) countEl.textContent = String(shown);
    if (hint) {
      hint.textContent = words.length
        ? "找到 " + shown + " / " + total + " 个页面 · 清空输入框恢复全部"
        : "共 " + total + " 个入口 · 支持按名称、简介、标签或路径筛选";
    }
    if (empty) empty.style.display = (words.length && shown === 0) ? "block" : "none";
  }

  if (input) {
    input.addEventListener("input", function () { apply(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { input.value = ""; apply(""); input.blur(); }
    });
    /* 浏览器回填搜索词时同步一次 */
    if (input.value) apply(input.value);
  }

  /* 供校验脚本读取的只读信息 */
  window.PORTAL = {
    total: total,
    groups: groups.length,
    clusters: clusters.length,
    search: function (q) { if (input) { input.value = q; } apply(q); },
    visible: function () { return cards.filter(function (c) { return !c.hidden; }).length; }
  };
})();
