// Analytics choice. Google Analytics is loaded ONLY after the visitor presses Accept.
// "Decline" switches it off and clears its cookies. The choice is kept in this browser and can be changed from the footer.
(function () {
  const KEY = "aubel:analytics";
  const GA_ID = "G-LNP6NC2N04";
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = (value) => { try { localStorage.setItem(KEY, value); } catch (e) { /* storage blocked */ } };
  const clearCookies = () => {
    const names = document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n === "_ga" || n.startsWith("_ga_"));
    const parts = location.hostname.split(".");
    const domains = ["", location.hostname, `.${location.hostname}`, parts.length > 2 ? `.${parts.slice(-2).join(".")}` : ""];
    names.forEach((n) => domains.forEach((d) => { document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`; }));
  };
  const load = () => {
    window[`ga-disable-${GA_ID}`] = false;
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(s);
  };
  const apply = (value) => {
    if (value === "yes") load();
    else { window[`ga-disable-${GA_ID}`] = true; clearCookies(); }
  };
  let box = null;
  const close = () => { if (box) { box.remove(); box = null; } };
  const choose = (value) => { save(value); apply(value); close(); };

  function open() {
    close();
    box = document.createElement("div");
    box.className = "consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookie choices");
    const text = document.createElement("p");
    text.className = "text-xs";
    text.append("Aubel Veterinary on the Go uses Google Analytics cookies to count visits and see which pages help people. They are switched on only if you accept, and the site works fully either way. See our ");
    const link = document.createElement("a");
    link.href = "/privacy#cookies";
    link.className = "underline font-semibold";
    link.textContent = "Privacy Notice";
    text.append(link, ".");
    const row = document.createElement("div");
    row.className = "flex gap-2 mt-3";
    const button = (label, value, cls) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.className = `consent-btn ${cls}`;
      b.addEventListener("click", () => choose(value));
      return b;
    };
    row.append(button("Accept", "yes", "consent-yes"), button("Decline", "no", "consent-no"));
    box.append(text, row);
    document.body.append(box);
  }

  window.AubelConsent = { open };
  document.addEventListener("click", (event) => {
    const t = event.target.closest && event.target.closest("[data-cookie-settings]");
    if (t) { event.preventDefault(); open(); }
  });
  const saved = read();
  if (saved === "yes" || saved === "no") apply(saved);
  else open();
})();
