// PERSONALITZACIÓ: canvia estos valors i recarrega la pàgina
const CONFIG = {
  titol: "GISTER",           // nom del joc
  idioma: "ca",              // idioma inicial: ca, es o en
  subtitol: { ca: "Quin any sona? Escolteu, penseu i ordeneu les cançons", es: "Escuchad, pensad y ordenad las canciones", en: "Listen, think and sort the songs" },
  // text del peu de pàgina
  peu: "Creat per A. Gisbert",
  // correu: [abans de l'@, després de l'@]
  contacte: ["jmtx.news", "gmail.com"],
  logo: "logo.svg",          // "" per a no mostrar-ne
  // icona de la pestanya del navegador
  favicon: "logo.svg?v=2",
  // títol de la pestanya
  pestanya: "Gister - El joc d'ordenar cançons",
  // ---------- COLORS (totes les pantalles) ----------
  colors: {
    fons: "#f4f3fb",         // fons de la pàgina
    text: "#1d1b4c",         // text, vores i botons foscos
    textBoto: "#ffffff",     // text damunt dels botons foscos
    caixa: "#ffffff",        // fons de botons clars, targetes i controls
    accent: "#ffd23f",       // barra de progrés i selecció
    destacat: "#ff4f8b",     // caixa de la cançó en el mòbil
    equip1: "#2ed3c6",       // equip 1
    equip2: "#ff6b6b"        // equip 2
  },
  fonts: { titols: "Bungee", text: "Nunito" },   // noms de Google Fonts

  // ---------- MIDES ----------
  // Unitats: "vh" = % de l'alçària de la pantalla, "px" = píxels. "" = mida de sempre.
  mides: {
    tv: {                    // tele i ordinador
      logo: "18vh",          // alçària del logo en la principal
      titol: "10vh",         // lletra del títol
      subtitol: "3.5vh",     // lletra del subtítol
      altBoto: "23vh",       // alçària dels dos botons grans
      ampleBotons: "760px",  // amplària del conjunt dels dos botons
      textBoto: "4.6vh",     // lletra dels botons grans
      textDavall: "2.6vh",   // lletra menuda davall de cada botó
      targetesAnys: "11.5vh",// targetes d'anys decoratives
      botoCanco: "3vh",      // lletra del botó «Reprodueix»
      cartaJoc: "",          // costat de cada carta en la partida per equips
      vinil: "15vh",         // disc de la partida per equips
      cartaSolo: "72px",     // portada de cada carta en el mode individual
    },
    mobil: {                 // pantalles menudes
      logo: "88px", titol: "40px", subtitol: "16px", altBoto: "120px", ampleBotons: "100%",
      textBoto: "15px", textDavall: "12px", targetesAnys: "40px", botoCanco: "16px",
      cartaJoc: "", vinil: "96px",
      cartaSolo: "72px",     // portada de cada carta en el mode individual
    },
  },

  // ---------- REGLES DEL JOC ----------
  segonsCompte: 5,           // segons que tarda a omplir-se «Reprodueix»
  espera: 5,                 // equips: segons abans de passar el torn
  vides: 3,                  // individual: errades permeses
  cancons: 10,               // individual: cançons per partida
  objectiuRapid: 10,         // partida ràpida: punts per a guanyar
  // (si canvies vides o cançons, revisa també el text d'ajuda)

  // Targetes d'anys de la principal. [] = cap
  targetes: ["1964", "1978", "1985", "?", "1999", "2010", "2021"],

  // ---------- TEXTOS ----------
  // La part de l'esquerra és l'identificador: NO la canvies. Canvia ca, es i en.
  textos: {
    // --- Pantalla principal: botons
    "Individual": { ca: "Individual", es: "Individual", en: "Solo" },
    "En equip": { ca: "En equip", es: "En equipo", en: "Teams" },
    "Repte diari": { ca: "Repte diari", es: "Reto diario", en: "Daily challenge" },
    "Joc lliure": { ca: "Joc lliure", es: "Juego libre", en: "Free play" },
    "Joc normal": { ca: "Joc normal", es: "Juego normal", en: "Classic game" },
    "Partida ràpida": { ca: "Partida ràpida", es: "Partida rápida", en: "Quick game" },
    "← Enrere": { ca: "← Enrere", es: "← Atrás", en: "← Back" },
    // --- Text menut davall de cada botó
    "Jugar en mòbil": { ca: "Jugar en mòbil", es: "Jugar en el móvil", en: "Play on your phone" },
    "TV i dos mòbils": { ca: "TV i dos mòbils", es: "TV y dos móviles", en: "TV and two phones" },
    "El mateix per a tothom": { ca: "El mateix per a tothom", es: "El mismo para todos", en: "Same for everyone" },
    "Trieu la llista": { ca: "Trieu la llista", es: "Elegid la lista", en: "Pick the playlist" },
    "Per torns": { ca: "Per torns", es: "Por turnos", en: "Take turns" },
    "Qui abans l'encerte": { ca: "Qui abans l'encerte", es: "Quien antes acierte", en: "Fastest wins" },
    // --- Tria de llista i sala
    "Quina música voleu hui?": { ca: "Quina música voleu hui?", es: "¿Qué música queréis hoy?", en: "What music is it today?" },
    "Que sone la música!": { ca: "Que sone la música!", es: "¡Que suene la música!", en: "Let the music play!" },
    "Equip {0}": { ca: "Equip {0}", es: "Equipo {0}", en: "Team {0}" },
    "Nom de l'equip": { ca: "Nom de l'equip", es: "Nombre del equipo", en: "Team name" },
    "Sense mòbil": { ca: "Sense mòbil", es: "Sin móvil", en: "No phone" },
    "Mòbil connectat ✓": { ca: "Mòbil connectat ✓", es: "Móvil conectado ✓", en: "Phone connected ✓" },
    // --- Durant la partida ({0}, {1}... són noms o números: no els lleves)
    "Carregant…": { ca: "Carregant…", es: "Cargando…", en: "Loading…" },
    "Reprodueix": { ca: "Reprodueix", es: "Reproducir", en: "Play" },
    "De quin any soc?": { ca: "De quin any soc?", es: "¿De qué año soy?", en: "What year am I?" },
    "Col·loca ací": { ca: "Col·loca ací", es: "Colocar aquí", en: "Place here" },
    "Toca una altra vegada per a confirmar": { ca: "Toca una altra vegada per a confirmar", es: "Toca otra vez para confirmar", en: "Tap again to confirm" },
    "Correcte!": { ca: "Correcte!", es: "¡Correcto!", en: "Correct!" },
    "Ui, no anava ahí!": { ca: "Ui, no anava ahí!", es: "¡Uy, no iba ahí!", en: "Oops, not there!" },
    "{0}: {1} de {2} cartes · {3} errades": { ca: "{0}: {1} de {2} cartes · {3} errades", es: "{0}: {1} de {2} cartas · {3} fallos", en: "{0}: {1} of {2} cards · {3} misses" },
    "▲ Més antigues": { ca: "▲ Més antigues", es: "▲ Más antiguas", en: "▲ Older" },
    "▼ Més noves": { ca: "▼ Més noves", es: "▼ Más nuevas", en: "▼ Newer" },
    // --- Final de partida
    "Guanya {0}!": { ca: "Guanya {0}!", es: "¡Gana {0}!", en: "{0} wins!" },
    "Empat!": { ca: "Empat!", es: "¡Empate!", en: "It’s a tie!" },
    "Torna a jugar": { ca: "Torna a jugar", es: "Jugar otra vez", en: "Play again" },
    "Torna a començar": { ca: "Torna a començar", es: "Volver a empezar", en: "Restart" },
    "Comparteix": { ca: "Comparteix", es: "Compartir", en: "Share" },
    "Rècord: {0}": { ca: "Rècord: {0}", es: "Récord: {0}", en: "Best: {0}" },
  },

  // Text de l'ajuda. {} = el d'idiomes.js. Exemple:
  // ajuda: { ca: [["Com es juga", "El meu text"], ["Equips", "Un altre apartat"]] },
  ajuda: {},

  // Per a qualsevol altra cosa: CSS lliure, s'aplica al final. Exemple:
  // css: "h1 { letter-spacing: 4px } #peu { display: none }"
  css: "",

  llistes: [                 // suggeriments: nom i número de llista pública
    // { nom: "Anys 80", id: "NUMERO_DE_LA_LLISTA" },
    { nom: "GISTER", id: "16167256163" },
    { nom: "METAL", id: "16169623103" },
    { nom: "INDIE", id: "16169639983" },
    { nom: "CINEMA", id: "16169635163" },
  ],
  llista: "",                // llista de Deezer per defecte
  objectiu: 10,              // cartes per a guanyar
    // missatge en compartir el repte diari
  compartir: {
    ca: "He encertat {encerts} cançons en el repte del {data}. Em superes?",
    es: "He acertado {encerts} canciones en el reto del {data}. ¿Me superas?",
    en: "I got {encerts} songs right in the {data} challenge. Can you beat me?"
  },       //missatge en compartir
  // correccions d'anys: "Títol": any
  anys: { "Take On Me": 1984, "Kijk Eens In De Poppetjes Van Mijn Ogen": 1951, "Waka Waka": 2010, "Surf City": 1963, "All I Have To Do Is Dream": 1984, "Of All Living Creatures, Why a Human Being?": 2009, "F.D.A.C.": 2017, "Revelación": 2019, "Enter Sandman": 1991, "Drink Up Me Hearties Yo Ho": 2007, "Carmina Burana/O Fortuna": 1981, "The Lord Of The Rings - Main Theme": 2001, "The Longest Day": 1962, "Back To The Future: Back To The Future": 1985, "Becoming one of 'The People' Becoming one with Neytiri": 2009, "Overture/And All That Jazz": 2002, "Axel F's Theme": 1984, "Somewhere in Time": 1980, "Amarcord": 1973, "Otto E Mezzo - 8 E Mezzo - Achteinhalb": 1963, "Psycho - Suite": 1960, "Diamonds Are A Girl's Best Friend": 1953, "$165 Million + Interest The Round Up": 2004, "Act I: Maria": 1961, "Adagio for Strings, Op. 11a": 1986, "The English Patient": 1996, "Fairytale": 2001, "Fame": 1980, "Black Suits Comin'": 2002, "Nocturne, B. 49: Lento con gran espressione in C-Sharp Minor": 2002, "Mad World": 2001, "Apollo 13": 1995, "Minor Swing": 2000, "August's Rhapsody": 2007, "Way Back Into Love": 2007, "Can't Fight The Moonlight": 2000, "Claudias Theme": 1992, "Pumpkin And Honey Bunny/Misirlou": 1994, "Yours Forever": 2000, "Star Wars Main Title / Ambush on Coruscant": 2002, "The Women Of Ireland/The Morning Dew": 1975, "A Love Before Time": 2000, "Lascia ch'io pianga": 1994, "You're So Cool": 1993, "The Departure": 1997, "In the Hall of the Mountain King": 2010, "Born Slippy": 1996, "Rapsody in Blue": 1979, "Lacrimosa Day of Tears": 2011, "Piscine Molitor Patel / Sous le Ciel de Paris": 2012, },          // correccions: "Títol": any
  // vídeo de cada carta: "Títol": "id de YouTube"
  videos: { "Take On Me": "djV11Xbc914" } // "Títol": "id de YouTube"
};
