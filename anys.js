// Busca a MusicBrainz l'any de la primera publicació d'una cançó.
// Es queda amb el més antic entre eixe i el de Deezer, i el recorda en el dispositiu.
let mbTorn = Promise.resolve();
const mbNet = x => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/\s*[([].*?[)\]]|\s+-\s+.*$/g, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");

async function anyOriginal(titol, autor, anyDeezer) {
  const clau = "any:" + mbNet(autor) + "|" + mbNet(titol);
  try { if (localStorage[clau]) return +localStorage[clau]; } catch (e) {}
  // una petició cada 1,1 segons, com demana MusicBrainz
  const meu = mbTorn;
  mbTorn = meu.then(() => new Promise(ok => setTimeout(ok, 1100)));
  await meu;
  try {
    const cita = x => '"' + x.replace(/["\\]/g, " ") + '"';
    const q = `recording:${cita(titol)} AND artist:${cita(autor)}`;
    const tall = new AbortController(), t = setTimeout(() => tall.abort(), 6000);
    const r = await fetch("https://musicbrainz.org/ws/2/recording?fmt=json&limit=100&query=" + encodeURIComponent(q), { signal: tall.signal });
    clearTimeout(t);
    if (!r.ok) return anyDeezer;
    const anys = (await r.json()).recordings
      .filter(x => mbNet(x.title) === mbNet(titol) && x["artist-credit"]?.some(a => mbNet(a.name) === mbNet(autor)))
      .map(x => parseInt(x["first-release-date"]))
      .filter(a => a > 1900);
    const any = Math.min(...anys, anyDeezer || Infinity);
    if (!isFinite(any)) return anyDeezer;
    try { localStorage[clau] = any; } catch (e) {}
    return any;
  } catch (e) { return anyDeezer; }
}
