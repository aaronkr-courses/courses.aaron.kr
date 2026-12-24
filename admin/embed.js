// Loaded by /attend/admin.html, /feedback/admin.html and /live/admin.html.
// When one of them is shown inside the /admin/ hub (an iframe on the same site), hide what the hub already
// has: its sign-in screen, sign-out button, theme toggle, e-mail and links to the other pages. Opened on its own, it
// forwards to the hub (/admin/#attend …) unless the URL has ?direct. The sign-in is shared automatically (same site, same browser tab → same session storage).
(function () {
  var inHub = false;
  try { inHub = window.top !== window.self && window.top.location.pathname.indexOf('/admin/') >= 0; } catch (e) { inHub = false; }
  var APPS = { attend: 'attend', feedback: 'feedback', live: 'live' };
  if (!inHub) {
    // Opened on its own → go to the hub (it signs in once for all apps), before anything draws.
    // ?direct keeps the old stand-alone page (fallback if the hub is ever broken).
    var app = APPS[location.pathname.split('/').slice(-2)[0]];
    if (app && !/[?&]direct\b/.test(location.search) && window.top === window.self) location.replace('../admin/#' + app);
    return;
  }
  document.documentElement.classList.add('in-admin-hub');
  // Links between apps (e.g. attend → "Talk feedback app") switch the hub tab instead of loading inside this frame.
  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="admin.html"]'); if (!a) return;
    var to = APPS[a.getAttribute('href').split('/').slice(-2)[0]]; if (!to) return;
    e.preventDefault(); window.top.location.hash = to;
  });
  var css = document.createElement('style');
  css.textContent =
    // The hub already signed in (shared session), so the app's own sign-in screen never shows here —
    // it used to flash for a moment while Firebase restored the session.
    'html.in-admin-hub #auth-screen, html.in-admin-hub #auth { display: none !important; }' +
    'html.in-admin-hub #theme-toggle, html.in-admin-hub #user-email, html.in-admin-hub .who,' +
    'html.in-admin-hub [onclick*="signOut"], html.in-admin-hub [onclick*="SignOut"],' +
    'html.in-admin-hub .tb-link, html.in-admin-hub .topbar a[href="../"] { display: none !important; }';
  document.head.appendChild(css);
  // Follow the hub's light / dark switch (it writes localStorage 'attend-theme').
  addEventListener('storage', function (e) {
    if (e.key === 'attend-theme' && document.body) document.body.classList.toggle('dark', e.newValue === 'dark');
  });
})();
