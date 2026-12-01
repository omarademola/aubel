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
  view.append(h("h3", "font-bold text-sm pt-2", "Sources"));
  const ul = h("ul", "list-disc pl-5 text-xs space-y-1");
  (c.sources || []).forEach((s) => {
    const li = h("li");
    const a = h("a", "text-brand-600 underline", s.name);
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    li.append(a);
    ul.append(li);
  });
  view.append(ul);
  view.append(h("p", "text-xs text-slate-600 border-t border-slate-200 pt-3", c.disclaimer));
};
