// PERSONALITZACIÓ: canvia estos valors i recarrega la pàgina
const CONFIG = {
  titol: "GITSTER",
  idioma: "ca",              // idioma inicial: ca, es o en
  subtitol: { ca: "Quin any sona? Escolteu, penseu i ordeneu les cançons", es: "Escuchad, pensad y ordenad las canciones", en: "Listen, think and sort the songs" },
  peu: "Creat per A. Gisbert",
  contacte: ["jmtx.news", "gmail.com"],
  logo: "logo.svg",          // "" per a no mostrar-ne
  favicon: "logo.svg?v=2",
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
  anys: { "Take On Me": 1984, "Kijk Eens In De Poppetjes Van Mijn Ogen": 1951, "Waka Waka": 2010, "Surf City": 1963, "All I Have To Do Is Dream": 1984, "Of All Living Creatures, Why a Human Being?": 2009, "F.D.A.C.": 2017, "Revelación": 2019, "Enter Sandman": 1991, "Drink Up Me Hearties Yo Ho": 2007, "Carmina Burana/O Fortuna": 1981, "The Lord Of The Rings - Main Theme": 2001, "The Longest Day": 1962, "Back To The Future: Back To The Future": 1985, "Becoming one of 'The People' Becoming one with Neytiri": 2009, "Overture/And All That Jazz": 2002, "Axel F's Theme": 1984, "Somewhere in Time": 1980, "Amarcord": 1973, "Otto E Mezzo - 8 E Mezzo - Achteinhalb": 1963, "Psycho - Suite": 1960, "Diamonds Are A Girl's Best Friend": 1953, "$165 Million + Interest The Round Up": 2004, "Act I: Maria": 1961, "Adagio for Strings, Op. 11a": 1986, "The English Patient": 1996, "Fairytale": 2001, "Fame": 1980, "Black Suits Comin'": 2002, "Nocturne, B. 49: Lento con gran espressione in C-Sharp Minor": 2002, "Mad World": 2001, "Apollo 13": 1995, "Minor Swing": 2000, "August's Rhapsody": 2007, "Way Back Into Love": 2007, "Can't Fight The Moonlight": 2000, "Claudias Theme": 1992, "Pumpkin And Honey Bunny/Misirlou": 1994, "Yours Forever": 2000, "Star Wars Main Title / Ambush on Coruscant": 2002, "The Women Of Ireland/The Morning Dew": 1975, "A Love Before Time": 2000, "Lascia ch'io pianga": 1994, "You're So Cool": 1993, "The Departure": 1997, "In the Hall of the Mountain King": 2010, "Born Slippy": 1996, "Rapsody in Blue": 1979, "Lacrimosa Day of Tears": 2011, "Piscine Molitor Patel / Sous le Ciel de Paris": 2012, },          // correccions: "Títol": any
  videos: { "Take On Me": "djV11Xbc914" } // "Títol": "id de YouTube"
};
