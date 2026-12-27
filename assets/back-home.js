/* 全站统一返回按钮：自动定位所属主页（门户 / 分区首页） */
(function () {
  'use strict';
  if (window.__hwBackHomeLoaded) return;
  window.__hwBackHomeLoaded = true;

  var SECTIONS = {
    'book': '书库', 'stat': '统计学习', 'gongfa-archive': '功法资料库', 'op': '课程知识图谱',
    'library': '我的书库', 'research-writing': '科研写作教程', 'pan-topics': '网盘专题资料',
    'research': '科研支持', 'agents': '交互课件', 'student-development': '学生培养',
    'ai-paper-submission': '论文投稿专题', 'title-review': '职称评审', 'se-ai-agent': 'AI 研究助手',
    'summer-learning': '暑假学习', 'associate-professor': '副教授评审', 'book-to-skill': '学术投稿指南',
    'ai-reading-notes': 'AI 读书笔记', 'course-group': '课程群', 'jiaochuang-sai': '教创赛资料库',
    'nav': '资源导航', 'pan-docs': '网盘文档资料库', 'pan-video': '网盘视频资源库',
    'project-initiation': '项目立项资料', 'sci-tutorial': 'SCI 写作教程', 'teach': '教学知识库', 'xuni': '运筹智仿'
  };

  function scriptSrc() {
    if (document.currentScript && document.currentScript.src) return document.currentScript.src;
    var ss = document.querySelectorAll('script[src*="assets/back-home.js"]');
    return ss.length ? ss[ss.length - 1].src : '';
  }
  var me = scriptSrc();
  if (!me) return;
  var root = me.replace(/assets\/back-home\.js(?:\?.*)?$/i, '');
  if (root.slice(-1) !== '/') root += '/';

  function computeTarget() {
    var origin = location.origin;
    var rootPath = root.replace(/^[a-z][a-z0-9+.-]*:\/\/[^\/]+/i, '');
    if (rootPath.slice(-1) !== '/') rootPath += '/';
    var path = location.pathname;
    if (path.indexOf(rootPath) !== 0) {
      return { href: root, label: '数字资源中心' };
    }
    var rel = path.slice(rootPath.length).replace(/^\/+/, '');
    var parts = rel.split('/').filter(Boolean);
    if (parts.length === 0 || (parts.length === 1 && /^index\.html?$/i.test(parts[0]))) {
      return { href: origin + '/', label: 'aheelv 首页' };
    }
    if (parts.length === 1) return { href: root, label: '数字资源中心' };
    var top = parts[0];
    if (parts.length === 2 && /^index\.html?$/i.test(parts[1])) return { href: root, label: '数字资源中心' };
    if (Object.prototype.hasOwnProperty.call(SECTIONS, top)) {
      return { href: root + top + '/', label: SECTIONS[top] + '首页' };
    }
    return { href: root, label: '数字资源中心' };
  }

  function inject() {
    if (document.getElementById('hw-back-home')) return;
    var t = computeTarget();
    if (!document.getElementById('hw-back-home-style')) {
      var style = document.createElement('style');
      style.id = 'hw-back-home-style';
      style.textContent = '#hw-back-home{position:fixed;left:18px;bottom:18px;z-index:2147483000;display:inline-flex;align-items:center;gap:5px;padding:9px 15px;border-radius:999px;background:#17395c;color:#fff !important;font:700 13.5px/1 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.2px;text-decoration:none !important;border:1px solid rgba(255,255,255,.45);box-shadow:0 4px 16px rgba(15,36,64,.35);cursor:pointer;transition:background .15s,transform .15s;opacity:.96}#hw-back-home:hover{background:#0f2440;opacity:1;transform:translateY(-1px)}#hw-back-home:focus-visible{outline:3px solid #7fb3f0;outline-offset:2px}@media(max-width:600px){#hw-back-home{left:10px;bottom:10px;padding:8px 12px;font-size:12.5px}}@media print{#hw-back-home{display:none}}';
        (document.head || document.documentElement).appendChild(style);
    }
    var a = document.createElement('a');
    a.id = 'hw-back-home';
    a.className = 'hw-back-home';
    a.href = t.href;
    a.textContent = '← 返回首页';
    a.title = '返回：' + t.label;
    a.setAttribute('aria-label', '返回：' + t.label);
    a.setAttribute('data-target', t.href);
    document.body.appendChild(a);
  }

  if (document.body) inject();
  else document.addEventListener('DOMContentLoaded', inject);
})();
