/* The build motion page: the dot pulses with Tailwind's animation and the clock is React state. */
(function () {
  const h = React.createElement;
  const { useEffect, useState } = React;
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

  function Clock() {
    const [now, setNow] = useState(() => new Date().toISOString().slice(11, 19));
    useEffect(() => {
      const id = setInterval(() => setNow(new Date().toISOString().slice(11, 19)), 1000);
      return () => clearInterval(id);
    }, []);
    return h("span", { className: "tabular-nums text-zinc-600", "data-clock": "" }, now);
  }

  function App() {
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
          h("h1", { className: "m-0 mb-2 text-3xl font-bold leading-tight" }, "A page that moves"),
          h("p", { className: "mt-0 mb-4 text-lg text-zinc-600" }, "The dot pulses forever and the clock changes every second."),
        ),
        h(
          "div",
          { className: "flex items-center gap-3 my-6" },
          h("span", { className: "w-6 h-6 rounded-full bg-blue-600 animate-pulse", "data-motion": "dot" }),
          h(Clock),
        ),
        h(
          "section",
          { className: "mt-6 p-4 border border-zinc-200 rounded-[10px] bg-white", "data-panel": "details" },
          h("h2", { className: "mt-0 mb-2 text-lg font-semibold" }, "Fixed content"),
          h("p", { className: "mt-0 mb-3 text-zinc-600" }, "This part does not move and must compare exactly."),
        ),
      ),
      h("footer", { className: "border-t border-zinc-200 pt-3 text-zinc-500 text-sm" }, h("p", null, "Fixture footer — one line of text.")),
    );
  }

  createRoot(document.getElementById("root")).render(h(App));
})();
