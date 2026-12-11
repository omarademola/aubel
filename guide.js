// Draws a guide (plain text only: no HTML from the server is ever inserted into the page).
window.renderGuide = function (view, c) {
  const h = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  view.replaceChildren();
  view.append(h("h2", "font-serif font-bold text-xl text-navy-900", c.title));
  if (c.intro) view.append(h("p", "text-sm", c.intro));
  c.sections.forEach((s) => {
    const box = h("div", "space-y-2 border-t border-slate-200 pt-3");
    box.append(h("h3", "font-bold text-sm", s.heading));
    (s.paragraphs || []).forEach((t) => box.append(h("p", "text-sm", t)));
    if (s.table) {
      const wrap = h("div", "overflow-x-auto");
      const t = h("table", "w-full text-xs border border-slate-200");
      const head = h("thead", "bg-slate-50");
      const hr = h("tr");
      s.table.head.forEach((x) => hr.append(h("th", "text-left p-2 font-semibold", x)));
      head.append(hr);
      const tb = h("tbody");
      s.table.rows.forEach((row) => {
        const tr = h("tr", "border-t border-slate-200");
        row.forEach((cell) => tr.append(h("td", "p-2 align-top h-8", cell)));
        tb.append(tr);
      });
      t.append(head, tb);
      wrap.append(t);
      box.append(wrap);
      if (s.table.copyable) {
        const bar = h("div", "flex flex-wrap items-center gap-3");
        const btn = h("button", "text-xs font-bold text-white bg-brand-600 hover:bg-brand-500 rounded-lg px-3 py-2", "Copy table");
        btn.type = "button";
        const note = h("span", "text-xs");
        btn.addEventListener("click", async () => {
          const blank = s.table.head.map(() => "          ").join(" | ");
          const text = [s.table.head.join(" | "), ...Array.from({ length: 12 }, () => blank)].join("\n");
          let copied = false;
          try {
            await navigator.clipboard.writeText(text);
            copied = true;
          } catch (e) {
            const area = document.createElement("textarea");
            area.value = text;
            area.style.cssText = "position:fixed;opacity:0";
            document.body.append(area);
            area.select();
            try { copied = document.execCommand("copy"); } catch (e2) { /* not allowed */ }
            area.remove();
          }
          note.textContent = copied ? "Copied. Paste it into your phone notes and fill it in." : "Could not copy. Press and hold the table to select it.";
          note.className = `text-xs ${copied ? "text-emerald-700" : "text-red-700"}`;
        });
        bar.append(btn, note);
        box.append(bar);
      }
    }
    if (s.bullets) {
      const ul = h("ul", "list-disc pl-5 text-sm space-y-1");
      s.bullets.forEach((b) => ul.append(h("li", "", b)));
      box.append(ul);
    }
    if (s.vetNote) box.append(h("p", "text-xs font-semibold text-red-800 bg-red-50 border border-red-200 rounded-lg p-2", `Vet note: ${s.vetNote}`));
    view.append(box);
  });
  if (c.note) view.append(h("p", "text-xs text-slate-500", c.note));
  view.append(h("p", "text-xs text-slate-600 border-t border-slate-200 pt-3", c.disclaimer));
};
