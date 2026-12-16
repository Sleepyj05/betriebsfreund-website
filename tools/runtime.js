/* Übersetzt auf den fremdsprachigen Seiten Texte, die per JavaScript entstehen (Demo, Assistent, Wörter-Hero).
   Wörterbuch (von DeepL übersetzt) wird beim Build eingesetzt. */
(function () {
  var D = __DICT__;
  var exact = D.exact, tage = D.tage || {}, pats = [];
  Object.keys(D.pattern).forEach(function (k) {
    var re = "^" + k.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(\d+)\}/g, "(.+?)") + "$";
    var idx = []; k.replace(/\{(\d+)\}/g, function (m, n) { idx.push(+n); return m; });
    pats.push({ re: new RegExp(re), idx: idx, en: D.pattern[k], len: k.length });
  });
  pats.sort(function (a, b) { return b.len - a.len; });
  var DATE = /\b(\d{1,2})\.(\d{1,2})\.(?!\d)/g;
  var TAG = /\b(Mo|Di|Mi|Do|Fr|Sa|So)\b(?=[ ,.:]*\d)/g;
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  function tr(t, depth) {
    if (!t) return null;
    var raw = t.trim(), n = norm(raw);
    if (exact[raw] != null) return exact[raw];
    if (exact[n] != null) return exact[n];
    if (depth > 3) return null;
    for (var i = 0; i < pats.length; i++) {
      var m = pats[i].re.exec(n);
      if (!m) continue;
      var vals = {};
      pats[i].idx.forEach(function (num, j) { var c = m[j + 1]; var r = tr(c, depth + 1); var lead = c.match(/^\s*/)[0], trail = c.match(/\s*$/)[0]; vals[num] = lead + (r != null ? r : fallback(c.trim())) + trail; });
      return pats[i].en.replace(/\{(\d+)\}/g, function (x, num) { return vals[num] != null ? vals[num] : x; });
    }
    var f = fallback(n);
    return f !== n ? f : null;
  }
  function fallback(s) {
    s = s.replace(TAG, function (x) { return tage[x] || x; });
    return D.datum === "us" ? s.replace(DATE, "$2/$1") : s;
  }
  var skip = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  function doText(node) {
    var v = node.nodeValue;
    if (node.__en === v || !v || !/\S/.test(v)) return;
    var r = tr(v, 0);
    if (r == null || r === v.trim()) { node.__en = v; return; }
    var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
    node.__en = lead + r + trail; node.nodeValue = node.__en;
  }
  var ATTRS = ["aria-label", "placeholder", "title", "alt"];
  function doEl(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute && el.getAttribute(a);
      if (!v || (el.__enA && el.__enA[a] === v)) continue;
      var r = tr(v, 0);
      if (r != null && r !== v) { el.setAttribute(a, r); (el.__enA = el.__enA || {})[a] = r; }
    }
  }
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!root.parentNode || !skip[root.parentNode.nodeName]) doText(root); return; }
    if (root.nodeType !== 1 || skip[root.nodeName]) return;
    doEl(root);
    var w = document.createTreeWalker(root, 5, null), n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { if (!skip[n.parentNode.nodeName]) doText(n); } else if (!skip[n.nodeName]) doEl(n);
    }
  }
  function start() {
    scan(document.body);
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === "characterData") scan(m.target);
        else if (m.type === "attributes") doEl(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) scan(m.addedNodes[j]);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
