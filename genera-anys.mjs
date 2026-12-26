// L'executa GitHub: calcula l'any original de cada cançó de les llistes de config.js
import fs from "node:fs";
const llig = f => fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "";
const CONFIG = new Function(llig("config.js") + ";return CONFIG")();

// MusicBrainz demana identificar qui fa les peticions
const fetchNet = globalThis.fetch;
globalThis.fetch = (url, o = {}) => fetchNet(url, { ...o, headers: { "User-Agent": "gitster/1.0 (https://github.com/jmtxnews/gitster)" } });
const mb = new Function(llig("anys.js") + ";return { busca: anyOriginal, fallades: () => mbFallades, zero: () => mbFallades = 0 }")();

const vell = llig("anys-llistes.js").match(/=\s*(\{[\s\S]*\})/);
const taula = vell ? JSON.parse(vell[1]) : {};
const desa = () => fs.writeFileSync("anys-llistes.js", "const ANYS_PISTA = " + JSON.stringify(taula, null, 1) + "\n");

const llistes = new Set([...(CONFIG.llistes || []).map(l => l.id), CONFIG.diaria, CONFIG.llista].filter(Boolean));
for (const id of llistes) {
  let url = `https://api.deezer.com/playlist/${id}/tracks?limit=100`;
  while (url) {
    const pag = await (await fetchNet(url)).json();
    if (pag.error) { console.log("Llista", id, pag.error.message); break; }
    for (const t of pag.data) {
      if (t.id in taula) continue; // ja calculada
      const titol = t.title.replace(/\s*[([].*?[)\]]|\s+-\s+.*remaster.*$/gi, "").trim();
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
