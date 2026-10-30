/* The build modal page: same content, but the dialog is mounted through a React portal at the
   end of <body> — the position difference the parity check must catch. */
(function () {
  const h = React.createElement;
  const { createPortal } = ReactDOM;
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
      { className: "p-[18px] border border-zinc-200 rounded-[10px] bg-white shadow-sm", "data-card": String(n) },
      h("h2", { className: "mt-0 mb-1.5 text-xl font-bold" }, title),
      h("p", { className: "mt-0 mb-3 text-zinc-600" }, text),
    );
  }

  const dialog = h(
    "div",
    {
      className: "mt-6 p-5 border border-zinc-200 rounded-xl bg-white",
      id: "quickview",
      role: "dialog",
      "aria-label": "Quick view",
      "data-state": "closed",
    },
    h("h2", { className: "mt-0 mb-2 text-xl font-bold" }, "Quick view"),
    h("p", { className: "mt-0 mb-3 text-zinc-600" }, "This dialog is inline in the reference document."),
    h(
      "button",
      { className: "px-4 py-2 border-0 rounded-lg bg-blue-600 text-white text-[15px] cursor-pointer", type: "button", "data-action": "close" },
      "Close",
    ),
  );

  function App() {
    return h(
      React.Fragment,
      null,
      h(
        "div",
        { className: "mx-auto max-w-4xl p-6" },
        h(Nav),
        h(
          "main",
          { className: "py-6" },
          h(
            "section",
            { className: "pt-4 pb-6" },
            h("h1", { className: "m-0 mb-2 text-3xl font-bold leading-tight" }, "A page with a dialog"),
            h("p", { className: "mt-0 mb-4 text-lg text-zinc-600" }, "In the reference the dialog sits inline, between the grid and the footer."),
            h(
              "button",
              { className: "px-4 py-2 border-0 rounded-lg bg-blue-600 text-white text-[15px] cursor-pointer", type: "button", "data-action": "open", onClick: () => { document.getElementById("quickview").dataset.state = "open"; document.getElementById("quickview").style.display = "block"; } },
              "Open quick view",
            ),
          ),
          h(
            "section",
            { className: "grid grid-cols-3 gap-4 m-0 p-0 list-none", "aria-label": "Cards" },
            h(Card, { n: 1, title: "First", text: "The first card." }),
            h(Card, { n: 2, title: "Second", text: "The second card." }),
            h(Card, { n: 3, title: "Third", text: "The third card." }),
          ),
        ),
        h("footer", { className: "border-t border-zinc-200 pt-3 text-zinc-500 text-sm" }, h("p", null, "Fixture footer — one line of text.")),
      ),
      createPortal(dialog, document.body),
    );
  }

  createRoot(document.getElementById("root")).render(h(App));
})();
