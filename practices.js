// Common Practices on the home page.
// Paid sections (A, B, E): the section header carries the price tag; every animal row is tappable to unlock or open.
// Free sections (C, D): the header says "Free"; every animal row opens its guide.
// Prices and availability come from the server. Guide text is only sent after a confirmed payment (paid) or freely (free).
(function () {
  const list = document.getElementById("practices-list");
  if (!list || !window.sb) return;
  const msg = document.getElementById("practices-msg");
  const view = document.getElementById("practices-view");
  const money = (n) => `₦${Number(n).toLocaleString("en-NG")}`;
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const icon = (cls) => {
    const i = el("i", cls);
    i.setAttribute("aria-hidden", "true");
    return i;
  };
  const TONE = { bad: "text-red-700", good: "text-emerald-700", info: "text-slate-600" };
  const say = (text, kind = "info") => {
    msg.textContent = text;
    msg.className = `text-xs ${TONE[kind]}`;
    if (text) msg.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  let catalog = [];
  let owned = new Set();

  async function readGuide(p, needLogin) {
    const options = {};
    if (needLogin) {
      const { data: { session } } = await sb.auth.getSession();
      if (!session) return say("Please log in to open your plan. Open the menu and choose Client Login / Sign up.", "bad");
      options.headers = { Authorization: `Bearer ${session.access_token}` };
    }
    try {
      const r = await fetch(`/api/content?plan=${encodeURIComponent(p.code)}`, needLogin ? options : undefined);
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return say(j.error || "Could not open this guide.", "bad");
      say("");
      renderGuide(view, j.content);
      const close = el("button", "text-xs font-semibold text-brand-600 underline", "Close this guide");
      close.type = "button";
      close.addEventListener("click", () => { view.classList.add("hidden"); view.replaceChildren(); });
      view.prepend(close);
      view.classList.remove("hidden");
      view.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      say("Could not reach the server. Please check your connection and try again.", "bad");
    }
  }

  async function buyPlan(p, state) {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return say("Please log in or sign up first. Open the menu (☰) and choose Client Login / Sign up.", "bad");
    state.textContent = "Opening payment...";
    try {
      const r = await fetch("/api/pay?action=init", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ plan: p.code }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Could not start the payment.");
      window.location.href = j.authorization_url;
    } catch (error) {
      render();
      say(error.message, "bad");
    }
  }

  function row(p) {
    const b = el("button", "pr-row");
    b.type = "button";
    b.dataset.code = p.code;
    const state = el("span", "pr-state");
    if (!p.available) state.textContent = "Being prepared";
    else if (p.free) state.append(icon("fa-solid fa-chevron-right"));
    else if (owned.has(p.code)) state.append(icon("fa-solid fa-lock-open text-brand-600"), " Unlocked");
    else state.append(icon("fa-solid fa-lock"));
    b.append(el("span", "pr-icon", p.icon), el("span", "pr-name", p.animal), state);
    b.addEventListener("click", () => {
      if (!p.available) return say(`${p.animal}: this guide is being prepared. Please check back soon.`, "info");
      if (p.free) return readGuide(p, false);
      if (owned.has(p.code)) return readGuide(p, true);
      return buyPlan(p, state);
    });
    return b;
  }

  function render() {
    list.replaceChildren();
    const groups = new Map();
    catalog.forEach((p) => {
      if (!groups.has(p.group)) groups.set(p.group, { label: p.groupLabel, free: p.free, price: p.price, items: [] });
      groups.get(p.group).items.push(p);
    });
    groups.forEach((g, letter) => {
      const det = el("details", "pr-group");
      const head = el("summary", "pr-head");
      const pill = el("span", `pr-pill ${g.free ? "free" : "paid"}`);
      if (g.free) pill.textContent = "Free";
      else pill.append(icon("fa-solid fa-lock"), ` Unlock for ${money(g.price)}`);
      head.append(el("span", "pr-title", `${letter}. ${g.label}`), pill, icon("fa-solid fa-chevron-down pr-chev"));
      det.append(head);
      g.items.forEach((p) => det.append(row(p)));
      list.append(det);
    });
  }

  async function load() {
    try {
      const r = await fetch("/api/content?catalog=1");
      catalog = (await r.json()).plans || [];
    } catch (e) {
      say("Could not load the plans. Please check your connection and reload the page.", "bad");
      return;
    }
    const { data: { session } } = await sb.auth.getSession();
    if (session) {
      const { data } = await sb.from("purchases").select("plan_code").eq("status", "paid");
      owned = new Set((data || []).map((x) => x.plan_code));
    }
    render();
  }
  load();
})();
