// Busca a MusicBrainz l'any de la primera publicació d'una cançó.
// Es queda amb el més antic entre eixe i el de Deezer, i el recorda en el dispositiu.
let mbTorn = Promise.resolve(), mbFallades = 0;
const mbNet = x => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/\s*[([].*?[)\]]|\s+-\s+.*$/g, "").replace(/^(the|els|los|las|les)\s+/, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");

function anota(text) {
  try {
    const l = JSON.parse(localStorage.anylog || "[]");
    l.push(text); localStorage.anylog = JSON.stringify(l.slice(-30));
  } catch (e) {}
}

async function anyOriginal(titol, autor, anyDeezer) {
  const clau = "any2:" + mbNet(autor) + "|" + mbNet(titol);
  try { if (localStorage[clau]) { anota(`${autor} - ${titol}: ${localStorage[clau]} (guardat)`); return +localStorage[clau]; } } catch (e) {}
  // una petició cada 1,1 segons, com demana MusicBrainz
  const meu = mbTorn;
  mbTorn = meu.then(() => new Promise(ok => setTimeout(ok, 1100)));
  await meu;
  try {
    const cita = x => '"' + x.replace(/["\\]/g, " ") + '"';
    const q = `recording:${cita(titol)} AND artist:${cita(autor)}`;
    // MusicBrainz respon 503 quan està ocupat: fins a 4 intents, esperant cada vegada més
    const url = "https://musicbrainz.org/ws/2/recording?fmt=json&limit=100&query=" + encodeURIComponent(q);
    let r;
    for (const espera of [0, 1500, 3000, 5000]) {
      await new Promise(ok => setTimeout(ok, espera));
      const tall = new AbortController(), t = setTimeout(() => tall.abort(), 15000);
      try { r = await fetch(url, { signal: tall.signal }); if (r.ok) r.dades = await r.json(); }
      catch (e) { r = null; }
      clearTimeout(t);
      if (r?.ok) break;
    }
    if (!r?.ok) {
      anota(`${autor} - ${titol}: Deezer ${anyDeezer}, MusicBrainz no respon (${r?.status || "xarxa"})`);
      // 0 = el joc salta a una altra cançó. Si falla dues voltes seguides, val l'any de Deezer
      return ++mbFallades > 2 ? anyDeezer : 0;
    }
    mbFallades = 0;
    const anys = r.dades.recordings
      .filter(x => mbNet(x.title) === mbNet(titol) && x["artist-credit"]?.some(a => mbNet(a.name) === mbNet(autor)))
      .map(x => parseInt(x["first-release-date"]))
      .filter(a => a > 1900);
    const any = Math.min(...anys, anyDeezer || Infinity);
    if (!anys.length) console.warn("Any no trobat a MusicBrainz:", autor, "-", titol);
    anota(`${autor} - ${titol}: Deezer ${anyDeezer}, coincidències ${anys.length}, triat ${isFinite(any) ? any : anyDeezer}`);
    if (!isFinite(any)) return anyDeezer;
    try { if (anys.length) localStorage[clau] = any; } catch (e) {}
    return any;
  } catch (e) { anota(`${autor} - ${titol}: Deezer ${anyDeezer}, fallada (${e.message})`); return anyDeezer; }
}
