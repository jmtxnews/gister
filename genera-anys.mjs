// L'executa GitHub: calcula l'any original de cada cançó de les llistes de config.js
import fs from "node:fs";
const llig = f => fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "";
const CONFIG = new Function(llig("config.js") + ";return CONFIG")();

// MusicBrainz demana identificar qui fa les peticions
const fetchNet = globalThis.fetch;
globalThis.fetch = (url, o = {}) => fetchNet(url, { ...o, headers: { "User-Agent": "gister/1.0 (https://github.com/jmtxnews/gister)" } });
const mb = new Function(llig("anys.js") + ";return { busca: anyOriginal, fallades: () => mbFallades, zero: () => mbFallades = 0 }")();

const vell = llig("anys-llistes.js").match(/=\s*(\{[\s\S]*\})/);
const taula = vell ? JSON.parse(vell[1]) : {};
const desa = () => fs.writeFileSync("anys-llistes.js", "const ANYS_PISTA = " + JSON.stringify(taula, null, 1) + "\n");

const llistes = new Set([...(CONFIG.llistes || []).map(l => l.id), CONFIG.diaria, CONFIG.llista].filter(Boolean));
const cancons = new Map(); // pista -> dades per a l'informe
const nomLlista = id => (CONFIG.llistes || []).find(l => l.id === id)?.nom || id;
const fallides = [];
for (const id of llistes) {
  let url = `https://api.deezer.com/playlist/${id}/tracks?limit=100`;
  while (url) {
    const pag = await (await fetchNet(url)).json();
    if (pag.error) { console.log("Llista", id, pag.error.message); fallides.push(nomLlista(id)); break; }
    for (const t of pag.data) {
      const titol = t.title.replace(/\s*[([].*?[)\]]|\s+-\s+.*remaster.*$/gi, "").trim();
      const c = cancons.get(t.id) || { id: t.id, titol, sencer: t.title, autor: t.artist.name, disc: t.album?.title || "", llistes: new Set() };
      c.llistes.add(nomLlista(id));
      cancons.set(t.id, c);
      if (t.id in taula) continue; // ja calculada
      mb.zero();
      const any = await mb.busca(titol, t.artist.name, 0);
      if (mb.fallades()) continue; // MusicBrainz no ha respost: la pròxima vegada
      taula[t.id] = any; // 0 = no trobada: el joc la saltarà
      console.log(any || "????", t.artist.name, "-", titol);
      desa();
    }
    url = pag.next;
  }
}
desa();

// ---------- Informe: es veu en GitHub, pestanya Actions, dins de cada execució ----------
const manual = CONFIG.anys || {};
const anyDe = c => manual[c.id] || manual[c.titol] || taula[c.id] || 0;
const net = x => String(x).replace(/[|\r\n]+/g, " ");
const totes = [...cancons.values()];
const taulaMd = (cap, files) => files.length
  ? [`| ${cap.join(" | ")} |`, `|${cap.map(() => "---").join("|")}|`, ...files.map(f => `| ${f.map(net).join(" | ")} |`)].join("\n")
  : "Cap.";
const fila = c => [c.id, c.autor, c.sencer, anyDe(c) || "?", [...c.llistes].join(", ")];
const CAP = ["Pista", "Artista", "Títol", "Any", "Llista"];
const sense = totes.filter(c => !anyDe(c));
const dubtoses = totes.filter(c => anyDe(c) && !manual[c.id] &&
  /\b(live|en directo|en directe|version|versión|versió|re-?recorded|remix|acoustic|unplugged|edit)\b/i.test(c.sencer + " " + c.disc));
const perTitol = totes.filter(c => manual[c.titol] && !manual[c.id]);
const decades = {};
for (const c of totes) {
  const a = anyDe(c);
  if (!a) continue;
  const d = Math.floor(a / 10) * 10;
  for (const l of c.llistes) (decades[l] ||= {})[d] = (decades[l][d] || 0) + 1;
}
const ds = [...new Set(Object.values(decades).flatMap(o => Object.keys(o)))].sort();
const cinema = totes.filter(c => [...c.llistes].some(l => /cinema|cine/i.test(l)));
const informe = [
  "# Informe d’anys",
  fallides.length ? `**Atenció:** no s’han pogut llegir estes llistes: ${fallides.join(", ")}.` : "",
  "Per a corregir una cançó, afig en `anys`, dins de `config.js`, una línia com `\"123456\": 1982,` amb el número de pista.",
  `## Sense any: el joc les salta (${sense.length})`, taulaMd(CAP, sense.map(fila)),
  `## Correccions per títol: passa-les a número (${perTitol.length})`,
  perTitol.length ? "```\n" + perTitol.map(c => `"${c.id}": ${manual[c.titol]}, // ${net(c.titol)} - ${net(c.autor)}`).join("\n") + "\n```" : "Cap.",
  `## Versions, directes i remescles per a revisar (${dubtoses.length})`, taulaMd(CAP, dubtoses.map(fila)),
  "## Cançons per dècada", taulaMd(["Llista", ...ds], Object.entries(decades).map(([l, o]) => [l, ...ds.map(d => o[d] || 0)])),
  `## Cinema (${cinema.length})`, taulaMd(["Pista", "Títol", "Disc", "Any"], cinema.map(c => [c.id, c.sencer, c.disc, anyDe(c) || "?"]))
].filter(Boolean).join("\n\n") + "\n";
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, informe);
else console.log(informe);
