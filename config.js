// PERSONALITZACIÓ: canvia estos valors i recarrega la pàgina
const CONFIG = {
  titol: "GITSTER",
  idioma: "ca",              // idioma inicial: ca, es o en
  subtitol: { ca: "Quin any sona? Escolteu, penseu i ordeneu les cançons", es: "Escuchad, pensad y ordenad las canciones", en: "Listen, think and sort the songs" },
  peu: "Creat per A. Gisbert",
  contacte: ["jmtx.news", "gmail.com"],
  logo: "logo.svg",          // "" per a no mostrar-ne
  favicon: "logo.svg",
  pestanya: "Quin any sona? El joc de les cançons",
  colors: {
    fons: "#1d1b4c",         // fons de la pàgina
    clar: "#ffffff",         // text, targetes i botons
    fosc: "#1d1b4c",         // text de les targetes i botons
    accent: "#ffd23f",       // torn actiu i zona d'arrossegar
    destacat: "#ff4f8b"      // caixa de la cançó
  },
  fonts: { titols: "Bungee", text: "Nunito" },   // noms de Google Fonts
  llistes: [                 // suggeriments: nom i número de llista pública
    // { nom: "Anys 80", id: "NUMERO_DE_LA_LLISTA" },
    { nom: "GITSTER", id: "16167256163" },
    { nom: "METAL", id: "16169623103" },
    { nom: "INDIE", id: "16169639983" },
    { nom: "CINEMA", id: "16169635163" },
  ],
  llista: "",                // llista de Deezer per defecte
  objectiu: 10,              // cartes per a guanyar
    compartir: {
    ca: "He encertat {encerts} cançons en el repte del {data}. Em superes?",
    es: "He acertado {encerts} canciones en el reto del {data}. ¿Me superas?",
    en: "I got {encerts} songs right in the {data} challenge. Can you beat me?"
  },       //missatge en compartir
  anys: { "Take On Me": 1984, "Kijk Eens In De Poppetjes Van Mijn Ogen": 1951, "Waka Waka": 2010, "Surf City": 1963, "All I Have To Do Is Dream": 1984, "Of All Living Creatures, Why a Human Being?": 2009, "F.D.A.C.": 2017, "Revelación": 2019, "Enter Sandman": 1991 },          // correccions: "Títol": any
  videos: { "Take On Me": "djV11Xbc914" } // "Títol": "id de YouTube"
};
