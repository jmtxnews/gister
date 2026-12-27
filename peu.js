// Peu de pàgina: text, autor, llicència i contacte (l'adreça només es mostra en fer clic)
function posaPeu(text, etiqueta) {
  // Pestanya, favicon i color del navegador
  const p = CONFIG.pestanya || CONFIG.titol, idioma = document.documentElement.lang;
  document.title = typeof p === "object" ? p[idioma] || p.ca : p;
  const cap = (selector, etq, attrs) => {
    const e = document.querySelector(selector) || document.head.appendChild(document.createElement(etq));
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  };
  cap('link[rel="icon"]', "link", { rel: "icon", href: CONFIG.favicon || CONFIG.logo });
  cap('meta[name="theme-color"]', "meta", { name: "theme-color", content: CONFIG.colors.fons });
  const peu = document.querySelector("#peu");
  const enllac = (t, href) => Object.assign(document.createElement("a"), { textContent: t, href, target: "_blank", rel: "noopener" });
  peu.textContent = "";
  peu.append((text ? text + " · " : "") + (CONFIG.autor ? "© " + CONFIG.autor + " · " : ""),
    enllac("CC BY-NC-SA 4.0", "https://creativecommons.org/licenses/by-nc-sa/4.0/"));
  const [usuari, domini] = CONFIG.contacte || [];
  if (!usuari || !domini) return;
  const b = enllac(etiqueta, "#");
  b.removeAttribute("target");
  b.onclick = e => {
    if (b.href.startsWith("mailto:")) return;
    e.preventDefault();
    b.textContent = usuari + "@" + domini;
    b.href = "mailto:" + b.textContent;
  };
  peu.append(" · ", b);
}
