// Loaded by /attend/admin.html, /feedback/admin.html and /live/admin.html.
// When one of them is shown inside the /admin/ hub (an iframe on the same site), hide what the hub already
// has: its sign-out button, theme toggle, e-mail and links to the other pages. Opened on its own, nothing
// changes. The sign-in is shared automatically (same site, same browser tab → same session storage).
(function () {
  var inHub = false;
  try { inHub = window.top !== window.self && window.top.location.pathname.indexOf('/admin/') >= 0; } catch (e) { inHub = false; }
  if (!inHub) return;
  document.documentElement.classList.add('in-admin-hub');
  var css = document.createElement('style');
  css.textContent =
    'html.in-admin-hub #theme-toggle, html.in-admin-hub #user-email, html.in-admin-hub .who,' +
    'html.in-admin-hub [onclick*="signOut"], html.in-admin-hub [onclick*="SignOut"],' +
    'html.in-admin-hub .tb-link, html.in-admin-hub .topbar a[href="../"] { display: none !important; }';
  document.head.appendChild(css);
  // Follow the hub's light / dark switch (it writes localStorage 'attend-theme').
  addEventListener('storage', function (e) {
    if (e.key === 'attend-theme' && document.body) document.body.classList.toggle('dark', e.newValue === 'dark');
  });
})();
