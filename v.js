// Visit counter for Stephan's daily outreach email. One beacon per page load
// to the app, with the path, the referring page and whether the URL carried
// an outreach tag. No cookie, no identifier, nothing stored in the browser.
(function () {
  try {
    if (navigator.webdriver || !navigator.sendBeacon) return;
    var body = JSON.stringify({
      p: location.pathname,
      r: document.referrer || '',
      t: /[?&]r=/.test(location.search) ? 1 : 0
    });
    navigator.sendBeacon('https://app.valadisse.com/api/visit', new Blob([body], { type: 'text/plain' }));
  } catch (e) {}
})();
