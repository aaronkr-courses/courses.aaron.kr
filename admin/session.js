// Shared sign-in rules for every professor page: /admin/, /attend/admin.html, /feedback/admin.html.
//
//   AdminSession.apply(auth, { idleMinutes: 30, keepAlive: () => false })
//
// • Session persistence: the sign-in lives in this browser tab/window only. Moving between pages,
//   reloading, or leaving and coming back keeps you signed in; closing the window ends it
//   (Incognito keeps nothing either way).
// • Idle sign-out: no click, key, scroll or touch for idleMinutes → signed out. Checked every 30 s and
//   whenever the tab becomes visible again, so coming back to a tab left open for an hour signs out.
// • keepAlive(): return true while something must not be interrupted (a live attendance session).
(function () {
  const KEY = 'admin-last-active';
  function now() { return Date.now(); }
  window.AdminSession = {
    apply(auth, opts) {
      opts = opts || {};
      const mins = opts.idleMinutes || 30;
      const keep = opts.keepAlive || (() => false);
      auth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(() => {});
      let t = 0;
      const touch = () => { const n = now(); if (n - t > 5000) { t = n; sessionStorage.setItem(KEY, String(n)); } };
      ['click', 'keydown', 'scroll', 'touchstart', 'mousemove'].forEach(e => addEventListener(e, touch, { passive: true }));
      const check = () => {
        const u = auth.currentUser;
        if (!u || u.isAnonymous) return;
        if (keep()) { touch(); return; }
        const last = Number(sessionStorage.getItem(KEY) || 0);
        if (!last) { touch(); return; }
        if (now() - last > mins * 60000) {
          sessionStorage.removeItem(KEY);
          auth.signOut();
          const el = document.getElementById('auth-err');
          if (el) { el.textContent = 'Signed out after ' + mins + ' minutes without activity.'; el.style.display = ''; }
        }
      };
      setInterval(check, 30000);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
      auth.onAuthStateChanged(u => { if (u && !u.isAnonymous) check(); });
    }
  };
})();
