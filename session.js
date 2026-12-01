// Signs the user out after a period with no activity, so a phone or laptop left open does not keep the account open.
// Activity in any open tab keeps every tab signed in (the last-active time is shared through localStorage).
(function () {
  const ACTIVE = "aubel:last-active";
  const NOTICE = "aubel:notice";
  let limit = 0;
  let timer = null;
  let lastWrite = 0;
  const now = () => Date.now();
  const lastSeen = () => {
    try { return Number(localStorage.getItem(ACTIVE)) || now(); } catch (e) { return now(); }
  };
  const mark = () => {
    if (now() - lastWrite < 5000) return;
    lastWrite = now();
    try { localStorage.setItem(ACTIVE, String(lastWrite)); } catch (e) { /* storage blocked */ }
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const check = async () => {
    if (now() - lastSeen() < limit) return;
    stop();
    try { localStorage.setItem(NOTICE, `You were signed out after ${Math.round(limit / 60000)} minutes without activity. Please log in again.`); } catch (e) { /* storage blocked */ }
    await sb.auth.signOut();
    location.reload();
  };
  window.AubelSession = {
    start(minutes) {
      limit = minutes * 60000;
      mark();
      if (!timer) ["pointerdown", "keydown", "touchstart", "scroll", "input"].forEach((ev) => document.addEventListener(ev, mark, { passive: true, capture: true }));
      stop();
      timer = setInterval(check, 15000);
    },
    stop,
    check,
  };
})();
