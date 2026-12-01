// Common Practices on the home page. Prices and what is available come from the server.
// Guide text is only sent by the server after a confirmed payment.
(function () {
  const list = document.getElementById("practices-list");
  if (!list || !window.sb) return;
  const msg = document.getElementById("practices-msg");
  const money = (n) => `₦${Number(n).toLocaleString("en-NG")}`;
  const say = (text, bad) => { msg.textContent = text; msg.className = `text-xs ${bad ? "text-red-700" : "text-emerald-700"}`; };
  const icon = (cls) => { const i = document.createElement("i"); i.className = cls; i.setAttribute("aria-hidden", "true"); return i; };
  let catalog = [];
  let owned = new Set();

  function row(p) {
    const r = document.createElement("div");
    r.className = "flex items-center justify-between gap-2 py-2 border-t border-slate-100 text-xs";
    const label = document.createElement("span");
    label.className = "flex items-center gap-2 text-slate-800";
    label.append(icon(p.free ? "fa-solid fa-book-open text-brand-600" : owned.has(p.code) ? "fa-solid fa-lock-open text-brand-600" : "fa-solid fa-lock text-slate-400"), p.animal);
    const right = document.createElement("span");
    right.className = "flex items-center gap-2";
    const price = document.createElement("span");
    price.className = "font-semibold";
    price.textContent = p.free ? "Free" : money(p.price);
    right.append(price);
    if (p.free && p.available) {
      const read = document.createElement("button");
      read.type = "button";
      read.className = "bg-brand-600 hover:bg-brand-500 text-white font-bold px-3 py-1.5 rounded-lg";
      read.textContent = "Read";
      read.addEventListener("click", () => readGuide(p.code));
      right.append(read);
    } else if (owned.has(p.code)) {
      const open = document.createElement("a");
      open.href = "/account#plans";
      open.className = "bg-brand-600 text-white font-bold px-3 py-1.5 rounded-lg";
      open.textContent = "Open";
      right.append(open);
    } else if (!p.available) {
      const soon = document.createElement("span");
      soon.className = "text-slate-500";
      soon.textContent = "Being prepared";
      right.append(soon);
    } else {
      const buy = document.createElement("button");
      buy.type = "button";
      buy.className = "bg-brand-600 hover:bg-brand-500 text-white font-bold px-3 py-1.5 rounded-lg";
      buy.textContent = `Unlock ${money(p.price)}`;
      buy.addEventListener("click", () => buyPlan(p, buy));
      right.append(buy);
    }
    r.append(label, right);
    return r;
  }

  function render() {
    list.replaceChildren();
    const groups = new Map();
    catalog.forEach((p) => {
      if (!groups.has(p.group)) groups.set(p.group, { label: p.groupLabel, items: [] });
      groups.get(p.group).items.push(p);
    });
    groups.forEach((g, letter) => {
      const det = document.createElement("details");
      det.className = "border border-slate-200 rounded-xl p-3";
      const sum = document.createElement("summary");
      sum.className = "cursor-pointer font-bold text-sm text-slate-800";
      sum.textContent = `${letter}. ${g.label}`;
      det.append(sum);
      g.items.forEach((p) => det.append(row(p)));
      list.append(det);
    });
  }

  async function readGuide(code) {
    const view = document.getElementById("practices-view");
    try {
      const r = await fetch(`/api/content?plan=${encodeURIComponent(code)}`);
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return say(j.error || "Could not open this guide.", true);
      msg.textContent = "";
      renderGuide(view, j.content);
      const close = document.createElement("button");
      close.type = "button";
      close.className = "text-xs font-semibold text-brand-600 underline";
      close.textContent = "Close this guide";
      close.addEventListener("click", () => { view.classList.add("hidden"); view.replaceChildren(); });
      view.prepend(close);
      view.classList.remove("hidden");
      view.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      say("Could not reach the server. Please check your connection and try again.", true);
    }
  }

  async function buyPlan(p, button) {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return say("Please log in or sign up first. Open the menu (☰) and choose Client Login / Sign up.", true);
    button.disabled = true;
    button.textContent = "Opening payment...";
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
      button.disabled = false;
      button.textContent = `Unlock ${money(p.price)}`;
      say(error.message, true);
    }
  }

  async function load() {
    try {
      const r = await fetch("/api/content?catalog=1");
      catalog = (await r.json()).plans || [];
    } catch (e) {
      say("Could not load the plans. Please check your connection and reload the page.", true);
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
