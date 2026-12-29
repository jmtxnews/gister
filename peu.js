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

// Aplica la personalització de config.js
addEventListener("DOMContentLoaded", () => {
  const C = CONFIG, k = C.colors, m = C.mides || {};
  Object.assign(AJUDA, C.ajuda || {});
  const M = "body.lobby:not([data-pas=joc]):not([data-pas=lliure])";
  const regles = {
    logo: [M + " #logo", "height"], titol: [M + " h1", "font-size"], subtitol: [M + " #subtitol", "font-size"],
    altBoto: [M + " #menu button", "height"], ampleBotons: [M + " #menu", "width"],
    textBoto: [M + " #menu button", "font-size"], textDavall: [M + " #menu button::after", "font-size"],
    targetesAnys: ["#targetes i", "width", "height"], botoCanco: ["body #sona", "font-size"],
    cartaJoc: ["body.tv .carta", "width", "height"], vinil: ["body.tv #vinil", "width", "height"],
    cartaSolo: [".carta img", "width", "height"]
  };
  const css = o => Object.entries(o || {}).filter(([n, v]) => v && regles[n])
    .map(([n, v]) => { const [s, ...p] = regles[n]; return s + "{" + p.map(x => x + ":" + v + "!important").join(";") + "}"; }).join("");
  const vars = { fons: k.fons, paper: k.text, clar: k.text, tinta: k.textBoto, fosc: k.textBoto, targeta: k.caixa,
    groc: k.accent, accent: k.accent, rosa: k.destacat, destacat: k.destacat, equip1: k.equip1, equip2: k.equip2 };
  const e = document.createElement("style");
  e.textContent = "body,body.lobby{" + Object.entries(vars).map(([n, v]) => "--" + n + ":" + v).join(";") + "}"
    + css(m.tv) + "@media (max-width:700px),(max-height:500px){" + css(m.mobil) + "}"
    + "#sona.omplint{animation-duration:" + (C.segonsCompte || 5) + "s}" + (C.css || "");
  document.body.append(e);
  const t = document.querySelector("#targetes");
  if (t && C.targetes) {
    const tons = [k.equip1, k.destacat, k.text, k.accent, k.equip2];
    t.replaceChildren(...C.targetes.map((any, i) => Object.assign(document.createElement("i"), {
      textContent: any,
      style: "background:" + tons[i % 5] + ";color:" + (i % 5 === 2 ? k.textBoto : k.text) + ";rotate:" + [-6, 3, -2, 5, -4][i % 5] + "deg"
    })));
  }
});
