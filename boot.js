/* Sadara Studio (demo) — loader: pulls the demo cloud layer from the same folder as this script. */
(function () {
  var s = document.createElement('script');
  var base = (document.currentScript && document.currentScript.src) || location.href;
  s.src = new URL('cloud.js', base).href + '?t=' + Date.now();
  s.defer = true;
  document.head.appendChild(s);
})();
