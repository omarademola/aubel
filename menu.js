// Site menu, to the LEFT of the logo.
// Desktop: opens when you hover. Click the icon to keep it open; it closes when you click the icon again, click anywhere else, or press Escape.
// Mobile: slides in from the left under the header (swipe right from the left edge, or tap the icon).
(function () {
  const host = document.getElementById("site-menu");
  if (!host || !window.sb) return;
  const desktop = () => window.matchMedia("(min-width: 768px)").matches;
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const trigger = make("button", "menu-btn");
  trigger.type = "button";
  trigger.setAttribute("aria-label", "Menu");
  trigger.setAttribute("aria-haspopup", "true");
  trigger.setAttribute("aria-expanded", "false");
  trigger.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  const dot = make("span", "menu-dot hidden");
  trigger.append(dot);
  const panel = make("nav", "menu-panel");
  panel.setAttribute("aria-label", "Site menu");
  const overlay = make("div", "menu-overlay hidden");
  host.append(trigger, overlay, panel);

  let pinned = false;
  let closeTimer = null;
  const isOpen = () => panel.classList.contains("open");
  const setNavHeight = () => {
    const nav = host.closest("nav");
    if (nav) document.documentElement.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
  };
  const open = (pin) => {
    clearTimeout(closeTimer);
    setNavHeight();
    pinned = !!pin;
    panel.classList.add("open");
    overlay.classList.toggle("hidden", desktop());
    trigger.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    clearTimeout(closeTimer);
    pinned = false;
    panel.classList.remove("open");
    overlay.classList.add("hidden");
    trigger.setAttribute("aria-expanded", "false");
  };

  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isOpen() && desktop() && !pinned) { pinned = true; return; }
    if (isOpen()) close();
    else open(desktop());
  });
  host.addEventListener("mouseenter", () => { clearTimeout(closeTimer); if (desktop() && !isOpen()) open(false); });
  host.addEventListener("mouseleave", () => { if (desktop() && !pinned) closeTimer = setTimeout(close, 200); });
  document.addEventListener("click", (event) => { if (isOpen() && !host.contains(event.target)) close(); });
  overlay.addEventListener("click", close);
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });

  let start = null;
  document.addEventListener("touchstart", (e) => { start = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (!start || desktop()) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = Math.abs(e.changedTouches[0].clientY - start.y);
    if (dy < 50 && dx > 70 && start.x < 60) open(true);
    if (dy < 50 && dx < -70 && isOpen()) close();
    start = null;
  }, { passive: true });

  const item = (label, href, count) => {
    const a = make("a", "menu-item", label);
    a.href = href;
    if (count) a.append(make("span", "menu-badge", String(count)));
    a.addEventListener("click", close);
    return a;
  };
  const isActive = (href) => {
    const url = new URL(href, location.href);
    const path = (p) => p.replace(/\.html$/, "").replace(/\/$/, "") || "/";
    if (path(url.pathname) !== path(location.pathname)) return false;
    if (url.search) return location.search === url.search;
    return (location.hash || "#dashboard") === (url.hash || "#dashboard");
  };
  const markActive = () => panel.querySelectorAll("a.menu-item").forEach((a) => {
    if (isActive(a.href)) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  async function render() {
    const { data: { session } } = await sb.auth.getSession();
    const nodes = [];
    let total = 0;
    if (!session) {
      nodes.push(item("Client Login / Sign up", "/account?as=client"), item("Admin Login", "/account?as=admin"));
    } else {
      const { data: me } = await sb.from("profiles").select("role").eq("id", session.user.id).single();
      if (me && me.role === "admin") {
        const { data: n } = await sb.rpc("admin_badge");
        total = n || 0;
        nodes.push(item("Dashboard", "/account#dashboard"), item("Notification", "/account#notifications", total), item("Purchased Plans", "/account#plans"));
      } else {
        const { count } = await sb.from("notifications").select("id", { count: "exact", head: true }).eq("user_id", session.user.id).eq("read", false);
        total = count || 0;
        nodes.push(item("Dashboard", "/account#dashboard"), item("Purchased plans", "/account#plans"), item("Notification", "/account#notifications", total), item("Registration Number", "/account#regno"), item("Complaint", "/account#complaint"));
      }
      const out = make("button", "menu-item danger", "Sign out");
      out.type = "button";
      out.addEventListener("click", async () => {
        if (window.AubelSession) AubelSession.stop();
        await sb.auth.signOut();
        location.href = "/";
      });
      nodes.push(out);
    }
    panel.replaceChildren(...nodes);
    dot.classList.toggle("hidden", !total);
    markActive();
  }
  window.refreshMenu = render;
  window.addEventListener("hashchange", markActive);
  render();
  sb.auth.onAuthStateChange(() => setTimeout(render, 0));
})();
