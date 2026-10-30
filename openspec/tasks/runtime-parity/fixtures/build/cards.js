/* The build page, rendered by React into #root. The element tree is the reference's
   element tree: same tags, same order, same text; only class names and the styles they
   pull in differ. */
(function () {
  const h = React.createElement;
  const { useState } = React;
  const { createRoot } = ReactDOM;

  const NAV = [["Cards", "/build/cards.html"], ["Modal", "/build/modal.html"], ["Motion", "/build/motion.html"]];

  function Nav() {
    return h(
      "header",
      { className: "border-b border-zinc-200 pb-3" },
      h(
        "nav",
        { className: "flex items-center justify-between", "aria-label": "Main" },
        h("a", { className: "text-lg font-bold text-zinc-900 no-underline", href: "/build/cards.html" }, "Parity Fixture"),
        h(
          "ul",
          { className: "flex gap-4 list-none m-0 p-0" },
          NAV.map(([label, href]) =>
            h("li", { key: href }, h("a", { className: "text-blue-600 no-underline hover:underline", href }, label)),
          ),
        ),
      ),
    );
  }

  function Card({ n, title, text }) {
    return h(
      "article",
      { className: "p-[18px] border border-zinc-200 rounded-[10px] bg-white shadow-sm transition hover:-translate-y-1", "data-card": String(n) },
      h("h2", { className: "mt-0 mb-1.5 text-xl font-bold" }, title),
      h("p", { className: "mt-0 mb-3 text-zinc-600" }, text),
      h("a", { className: "text-blue-600 no-underline border-b border-blue-600", href: "/build/modal.html" }, "Quick view"),
    );
  }

  function App() {
    const [open, setOpen] = useState(false);
    return h(
      "div",
      { className: "mx-auto max-w-4xl p-6" },
      h(Nav),
      h(
        "main",
        { className: "py-6" },
        h(
          "section",
          { className: "pt-4 pb-6" },
          h("h1", { className: "m-0 mb-2 text-3xl font-bold leading-tight" }, "A small page with a grid"),
          h("p", { className: "mt-0 mb-4 text-lg text-zinc-600" }, "Three cards. Every node kept, every rule compared."),
          h(
            "button",
            {
              className: "px-4 py-2 border-0 rounded-lg bg-blue-600 text-white text-[15px] cursor-pointer hover:bg-blue-700",
              type: "button",
              "data-action": "highlight",
              onClick: () => setOpen((v) => !v),
            },
            "Highlight cards",
          ),
        ),
        h(
          "section",
          { className: "grid grid-cols-3 gap-4 m-0 p-0 list-none", "aria-label": "Cards" },
          h(Card, { n: 1, title: "First", text: "The first card, with a short sentence." }),
          h(Card, { n: 2, title: "Second", text: "The second card, same shape as the first." }),
          h(Card, { n: 3, title: "Third", text: "The third card, the one the style test changes." }),
        ),
        h(
          "section",
          { className: open ? "mt-6 p-4 border border-zinc-200 rounded-[10px] bg-white" : "hidden mt-6 p-4 border border-zinc-200 rounded-[10px] bg-white", "data-panel": "details" },
          h("h2", { className: "mt-0 mb-2 text-lg font-semibold" }, "Details"),
          h("p", { className: "mt-0 mb-3 text-zinc-600" }, "A panel that opens when the button is pressed."),
        ),
      ),
      h(
        "footer",
        { className: "border-t border-zinc-200 pt-3 text-zinc-500 text-sm" },
        h("p", null, "Fixture footer — one line of text."),
        h("p", { className: "text-[13px] text-zinc-600 tracking-[0.01em]" }, "A note styled by a style element inside the body."),
      ),
    );
  }

  createRoot(document.getElementById("root")).render(h(App));
})();
