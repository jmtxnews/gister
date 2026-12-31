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
  targetes: ["1969", "1978", "1983", "?", "1999", "2014", "2026"],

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
    { nom: "ROCK", id: "16169623103" },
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
anys: {

  "5283333": 1939, // Over the Rainbow - Judy Garland [FONT:CINEMA]

  "2017992337": 1940, // When You Wish Upon a Star - Cliff Edwards [FONT:CINEMA]

  "3667656642": 1949, // Zither Man (Instrumental) - Anton Karas [FONT:CINEMA]

  "1085552132": 1952, // High Noon (Do Not Forsake Me) - Tex Ritter [FONT:CINEMA]

  "347949561": 1953, // Diamonds Are a Girl's Best Friend (Original Mix) - Marilyn Monroe [FONT:CINEMA]

  "10317163": 1956, // Que Sera Sera - Doris Day [FONT:CINEMA]

  "358392191": 1957, // Jailhouse Rock - Elvis Presley [FONT:CINEMA, REPETIDA (mateixa cançó/artista)]

  "62512981": 1961, // Moon River (1) - Audrey Hepburn [FONT:CINEMA]

  "854016932": 1962, // James Bond Theme - John Barry [FONT:CINEMA]

  "956613": 1963, // The Pink Panther Theme (Official Audio) - Henry Mancini [FONT:CINEMA]

  "10427302": 1964, // Goldfinger (Main Title) - Shirley Bassey [FONT:CINEMA]

  "116348602": 1964, // A Hard Day's Night (Remastered 2015) - The Beatles [FONT:CINEMA]

  "3118718": 1964, // Supercalifragilisticexpialidocious - Julie Andrews [FONT:CINEMA]

  "3089012": 1966, // The Good, The Bad And The Ugly (2004 Remaster) - Ennio Morricone [FONT:CINEMA]

  "130320338": 1967, // The Bare Necessities - Phil Harris [FONT:CINEMA]

  "677806": 1967, // Mrs. Robinson (LP Version) - Paul Simon [FONT:CINEMA]

  "540202122": 1969, // Born To Be Wild - Steppenwolf [FONT:CINEMA, REPETIDA (mateix ISRC / versió en l'altra llista)]

  "828614832": 1969, // Raindrops Keep Fallin' On My Head - B. J. Thomas [FONT:CINEMA]

  "3040782": 1972, // Love Theme From "The Godfather" - Nino Rota [FONT:CINEMA]

  "647797132": 1980, // Fame - Irene Cara [FONT:CINEMA]

  "992937": 1980, // 9 to 5 - Dolly Parton [FONT:CINEMA]

  "2202130847": 1981, // Chariots of Fire - Vangelis [FONT:CINEMA]

  "1198104702": 1981, // Indiana Jones Theme - Hollywood Studio Orchestra [FONT:CINEMA]

  "831249132": 1982, // Eye of the Tiger (Theme from "Rocky 3") - 80's Greatest Hits [FONT:CINEMA]

  "13143577": 1982, // Flying Theme (From "E.T. the Extra-Terrestrial") - John Williams [FONT:CINEMA]

  "62419007": 1983, // Flashdance...What a Feeling (Radio Edit) - Irene Cara [FONT:CINEMA]

  "4715021": 1983, // Maniac (Flashdance Version) (Re-Recorded / Remastered) - Michael Sembello [FONT:CINEMA]

  "128547767": 1984, // Ghostbusters - Ray Parker, Jr. [FONT:CINEMA]

  "134012978": 1984, // Footloose (From "Footloose" Soundtrack) - Kenny Loggins [FONT:CINEMA]

  "80538212": 1984, // Axel F (From "Beverly Hills Cop" Soundtrack) - Harold Faltermeyer [FONT:CINEMA]

  "4615481": 1984, // Never Ending Story - Limahl [FONT:CINEMA, REPETIDA (mateixa cançó/artista)]

  "2806039702": 1984, // Purple Rain - Prince [FONT:CINEMA, REPETIDA (mateix ISRC / versió en l'altra llista)]

  "1906824577": 1985, // Back To The Future (Original Score/End Credits) - The Outatime Orchestra [FONT:CINEMA]

  "3158150": 1985, // Don't You (Forget About Me) (2001 Remastered Version) - Simple Minds [FONT:CINEMA]

  "2238201037": 1985, // We Don't Need Another Hero (Thunderdome) (Extended Version) - Tina Turner [FONT:CINEMA]

  "3130429": 1985, // A View to a Kill - Duran Duran [FONT:CINEMA]

  "7675055": 1986, // Take My Breath Away (Love Theme from "Top Gun") - Berlin [FONT:CINEMA]

  "7675051": 1986, // Danger Zone (From "Top Gun" Original Soundtrack) - Kenny Loggins [FONT:CINEMA]

  "93592720": 1987, // (I've Had) The Time Of My Life (theme from the motion picture "Dirty Dancing") - Bill Medley [FONT:CINEMA, REPETIDA (mateixa cançó/artista)]

  "4094775": 1987, // Who's That Girl - Madonna [FONT:CINEMA]

  "3091987": 1988, // Kokomo - The Beach Boys [FONT:CINEMA]

  "145187392": 1989, // Under the Sea - Samuel E. Wright [FONT:CINEMA]

  "97085034": 1990, // It Must Have Been Love (From the Film "Pretty Woman") - Roxette [FONT:CINEMA]

  "1104054": 1990, // Blaze Of Glory (From "Young Guns II" Soundtrack) - Jon Bon Jovi [FONT:CINEMA]

  "1182159": 1991, // (Everything I Do) I Do It For You - Bryan Adams [FONT:CINEMA]

  "2381496065": 1991, // Beauty and the Beast (Duet) - Peabo Bryson [FONT:CINEMA]

  "120917666": 1992, // A Whole New World - Lea Salonga [FONT:CINEMA]

  "2296192": 1993, // Theme From Jurassic Park - John Williams [FONT:CINEMA]

  "900973": 1993, // Streets of Philadelphia - Bruce Springsteen [FONT:CINEMA]

  "24307691": 1994, // Circle of Life - Elton John [FONT:CINEMA]

  "24307621": 1994, // Hakuna Matata - Nathan Lane [FONT:CINEMA]

  "1932780137": 1995, // Gangsta's Paradise - Coolio [FONT:CINEMA, REPETIDA (mateixa cançó/artista)]

  "6813638": 1995, // You've Got a Friend in Me - Randy Newman [FONT:CINEMA]

  "5093796": 1995, // Kiss from a Rose - Seal [FONT:CINEMA]

  "3118641": 1995, // Colors of the Wind - Judy Kuhn [FONT:CINEMA]

  "13147178": 1997, // Men In Black (From "Men In Black" Soundtrack) - Will Smith [FONT:CINEMA]

  "13131436": 1997, // My Heart Will Go On (Love Theme from "Titanic") - Céline Dion [FONT:CINEMA, REPETIDA (mateix ISRC / versió en l'altra llista)]

  "3118682": 1997, // Go The Distance (Single) - Michael Bolton [FONT:CINEMA]

  "624823": 1998, // I Don't Want To Miss A Thing - Aerosmith [FONT:CINEMA]

  "4209117": 1998, // Iris - The Goo Goo Dolls [FONT:CINEMA]

  "3041345": 1998, // The Prince Of Egypt (When You Believe) - Mariah Carey [FONT:CINEMA]

  "15690471": 1999, // Wild Wild West (feat. Dru Hill & Kool Mo Dee) (Album Version With Intro) - Will Smith [FONT:CINEMA]

  "561875012": 1999, // You'll Be In My Heart - Glenn Close [FONT:CINEMA]

  "5510722": 1999, // Beautiful Stranger - Madonna [FONT:CINEMA]

  "13158668": 2000, // Independent Women, Pt. 1 - Destiny's Child [FONT:CINEMA]

  "75779611": 2000, // Can't Fight The Moonlight - LeAnn Rimes [FONT:CINEMA]

  "4494058111": 2001, // Hedwig's Theme - Imperial Orchestra [FONT:CINEMA]

  "14628832": 2001, // May It Be - Enya [FONT:CINEMA]

  "3598718": 2001, // There You'll Be - Faith Hill [FONT:CINEMA]

  "1412033722": 2001, // La valse d'Amélie - Yann Tiersen [FONT:CINEMA]

  "1579904": 2002, // Lose Yourself (From "8 Mile" Soundtrack) - Eminem [FONT:CINEMA]

  "3866895": 2002, // Hero (feat. Josey Scott) - Chad Kroeger [FONT:CINEMA]

  "24206451": 2003, // He's a Pirate - Klaus Badelt [FONT:CINEMA]

  "1565010": 2001, // All Star - Smash Mouth [FONT:CINEMA]

  "3114311": 2006, // Real Gone - Sheryl Crow [FONT:CINEMA]

  "15042181": 2007, // Falling Slowly - Glen Hansard [FONT:CINEMA]

  "71935172": 2008, // Another Way to Die - Jack White [FONT:CINEMA]

  "3185022381": 2008, // Jai Ho - Sukhwinder Singh [FONT:CINEMA]

  "4232526": 2009, // Married Life - Michael Giacchino [FONT:CINEMA]

  "6524423": 2010, // Time - Hans Zimmer [FONT:CINEMA]

  "82715364": 2012, // Skyfall - Adele [FONT:CINEMA]

  "72371930": 2013, // Let It Go (From "Frozen"/Soundtrack Version) - Idina Menzel [FONT:CINEMA]

  "882820132": 2013, // Y.M.C.A. - The Minions [FONT:CINEMA]

  "66660698": 2013, // Young And Beautiful - Lana Del Rey [FONT:CINEMA]

  "647445312": 2014, // Everything Is AWESOME!!! (feat. The Lonely Island) - Tegan and Sara [FONT:CINEMA]

  "94664184": 2015, // Love Me Like You Do (From "Fifty Shades Of Grey") - Ellie Goulding [FONT:CINEMA]

  "3042619": 2001, // Furious - Ja Rule [FONT:CINEMA]

  "137727911": 2016, // Another Day Of Sun - La La Land Cast [FONT:CINEMA]

  "132635830": 2016, // CAN'T STOP THE FEELING! (Film Version) - Justin Timberlake [FONT:CINEMA]

  "136349966": 2016, // How Far I'll Go - Auli'i Cravalho [FONT:CINEMA]

  "435175512": 2017, // This Is Me - Keala Settle [FONT:CINEMA]

  "424600152": 2017, // Un Poco Loco - Luis Ángel Gómez Jaramillo [FONT:CINEMA]

  "561856742": 2018, // Shallow - Lady Gaga [FONT:CINEMA, REPETIDA (mateix ID en ambdues llistes)]

  "602456552": 2018, // Sunflower (Spider-Man: Into the Spider-Verse) - Post Malone [FONT:CINEMA]

  "803932632": 2019, // Show Yourself - Idina Menzel [FONT:CINEMA]

  "1503464212": 2021, // No Time To Die - Billie Eilish [FONT:CINEMA]

  "1557411292": 2021, // No se habla de Bruno - Carolina Gaitán - La Gaita [FONT:CINEMA]

  "1764283717": 2022, // Hold My Hand - Lady Gaga [FONT:CINEMA]

  "2371791295": 2023, // Pink ("Barbie” Opening Theme) - Mark Ronson [FONT:CINEMA]

  "348327531": 1942, // As Time Goes By (feat. Sam "The Man" Taylor) [Bonus Track] - Max Steiner [FONT:CINEMA]

  "487357532": 1952, // Singin' in the Rain - Gene Kelly [FONT:CINEMA]

  "14050311": 1935, // Cheek to Cheek - Fred Astaire [FONT:CINEMA]

  "1153007412": 1990, // Unchained Melody (From "Ghost" Soundtrack) (Orchestral Version) - Maurice Jarre [FONT:CINEMA]

  "1217345842": 1965, // The Sound Of Music - Charmian Carr [FONT:CINEMA]

  "427219162": 1977, // Stayin' Alive (From "Saturday Night Fever" Soundtrack) - Bee Gees [FONT:CINEMA, REPETIDA (mateixa cançó/artista)]

  "781563062": 1978, // You're The One That I Want (From “Grease”) - John Travolta [FONT:CINEMA]

  "193402301": 1977, // Episode IV - Main Title - John Williams [FONT:CINEMA]

  "65443651": 1975, // Main Title And First Victim - John Williams [FONT:CINEMA]

  "3018154671": 1973, // The Exorcist Movie Soundtrack/Theme Song - Tubular Bells - Movie Soundtrack All Stars [FONT:CINEMA]

  "1758570637": 1979, // Look On The Bright Side Of Life (All Things Dull And Ugly) (From "Life Of Brian" Original Motion Picture Soundtrack) - Monty Python [FONT:CINEMA]

  "3360270": 1986, // Gabriel's Oboe - Ennio Morricone [FONT:CINEMA]

  "75643386": 1988, // Cinema Paradiso (Main Theme) - Ennio Morricone [FONT:CINEMA]

  "7294851": 1994, // Misirlou (Single Version) - Dick Dale & His Del-tones [FONT:CINEMA]

  "82265248": 1996, // Born Slippy (Nuxx) - Underworld [FONT:CINEMA]

  "3880635": 1999, // Who Is Tyler Durden? - The Dust Brothers [FONT:CINEMA]

  "3055975": 2000, // Now We Are Free - Lisa Gerrard [FONT:CINEMA]

  "83151634": 2001, // Mad World - Michael Andrews [FONT:CINEMA]

  "1137370842": 2014, // Cornfield Chase - Hans Zimmer [FONT:CINEMA]

  "423589402": 2017, // Mystery of Love - Sufjan Stevens [FONT:CINEMA]

  "11554108": 1997, // La vita è bella - Nicola Piovani [FONT:CINEMA]

  "14617144": 1986, // Stand By Me - Ben E. King [FONT:CINEMA, REPETIDA (mateixa cançó/artista)]

  "7675403": 1992, // I Will Always Love You - Whitney Houston [FONT:CINEMA]

  "82108252": 1991, // My Girl - The Temptations [FONT:CINEMA]

  "78033230": 1990, // Oh, Pretty Woman - Roy Orbison [FONT:CINEMA, REPETIDA (mateix ID en ambdues llistes)]

  "17479922": 1994, // Forrest Gump Suite - Alan Silvestri [FONT:CINEMA]

  "1198104802": 1968, // 2001 a Space Odyssey - A Space Odyssey [FONT:CINEMA]

  "71154320": 1973, // Knockin' On Heaven's Door - Bob Dylan [FONT:CINEMA]

  "1097447": 1973, // The Entertainer (The Sting/Soundtrack Version/Orchestra Version) - Marvin Hamlisch [FONT:CINEMA]

  "700714222": 1980, // Call Me (Theme From "American Gigolo") - Blondie [FONT:CINEMA, REPETIDA (mateixa cançó/artista)]

  "2080942747": 1982, // Up Where We Belong (From "An Officer and a Gentleman") (Sped-Up Version) - Speed Geek [FONT:CINEMA]

  "119871440": 1999, // Main Title / Trinity Infinity (From "The Matrix") - Don Davis [FONT:CINEMA]

  "6066638": 1993, // Theme From Schindler's List - John Williams [FONT:CINEMA]

  "3358366": 1993, // The Heart Asks Pleasure First - Michael Nyman [FONT:CINEMA]

  "65442204": 1995, // Main Title - James Horner [FONT:CINEMA]

  "1108040": 1998, // Hymn To The Fallen (From "Saving Private Ryan" Soundtrack) - John Williams [FONT:CINEMA]

  "5416678": 2000, // Lux Aeterna - Clint Mansell [FONT:CINEMA]

  "2438245": 2001, // Lady Marmalade (From "Moulin Rouge" Soundtrack) - Christina Aguilera [FONT:CINEMA]

  "1120335972": 2001, // One Summer Day - Joe Hisaishi [FONT:CINEMA]

  "1749949": 1954, // Rock Around The Clock - Bill Haley & His Comets [FONT:ALTRE]

  "2689636": 1958, // Johnny B. Goode - Chuck Berry [FONT:ALTRE]

  "104816990": 1958, // La Bamba - Ritchie Valens [FONT:ALTRE]

  "3075136": 1955, // Tutti Frutti - Little Richard [FONT:ALTRE]

  "883648": 1969, // Fortunate Son - Creedence Clearwater Revival [FONT:ALTRE]

  "7677778": 1965, // (I Can't Get No) Satisfaction (Mono) - The Rolling Stones [FONT:ALTRE]

  "679958732": 1968, // Mrs. Robinson (Single Mix) - Simon & Garfunkel [FONT:ALTRE]

  "61292499": 1967, // Sunday Morning - The Velvet Underground [FONT:ALTRE]

  "126848591": 1967, // Strawberry Fields Forever - The Beatles [FONT:ALTRE]

  "126848599": 1968, // Lady Madonna - The Beatles [FONT:ALTRE]

  "475334062": 1966, // Eleanor Rigby - The Beatles [FONT:ALTRE]

  "475334042": 1966, // Yellow Submarine - The Beatles [FONT:ALTRE]

  "16447897": 1954, // Mr. Sandman - The Chordettes [FONT:ALTRE]

  "725689": 1967, // Can't Take My Eyes off You - Frankie Valli [FONT:ALTRE]

  "70835066": 1969, // My Way - Frank Sinatra [FONT:ALTRE]

  "468253402": 1955, // Unchained Melody - The Righteous Brothers [FONT:ALTRE]

  "3129926": 1947, // La Vie en rose - Édith Piaf [FONT:ALTRE]

  "71152963": 1939, // Moonlight Serenade - Glenn Miller [FONT:ALTRE]

  "3114985": 1954, // Fly Me To The Moon (In Other Words) - Julie London [FONT:ALTRE]

  "1732732517": 1954, // Dos Gardenias - La Sonora Matancera [FONT:ALTRE]

  "1083923": 1940, // Mira Que Eres Linda - Antonio Machín [FONT:ALTRE]

  "3223549241": 2009, // Malaguenya de Barxeta - Pep Gimeno ”Botifarra” [FONT:ALTRE]

  "722710": 1991, // 20 de abril - Celtas Cortos [FONT:ALTRE]

  "3255467721": 2021, // Tobogan - Zoo [FONT:ALTRE]

  "3376749": 2000, // Cómo hablar - Amaral [FONT:ALTRE]

  "3250731151": 2019, // Mediterrània - La Fúmiga [FONT:ALTRE]

  "3266403051": 2015, // I Tu, Sols Tu - El Diluvi [FONT:ALTRE]

  "80912282": 2014, // Esbarzers - La Gossa Sorda [FONT:ALTRE]

  "1268158892": 1996, // Freed from Desire (Edit Mix) - Gala [FONT:ALTRE]

  "84624685": 1992, // Because the Night (Radio Edit) - Co.Ro. [FONT:ALTRE]

  "3225646391": 1997, // Serenade - Dover [FONT:ALTRE]

  "1685337777": 2022, // MOTOMAMI - ROSALÍA [FONT:ALTRE]

  "858371": 1986, // The Final Countdown - Europe [FONT:ALTRE]

  "9943115": 1999, // Por la Raja de Tu Falda - Estopa [FONT:ALTRE]

  "1004213": 1968, // Corazón Contento - Marisol [FONT:ALTRE]

  "3123478": 1980, // Enamorado de la moda juvenil - Radio Futura [FONT:ALTRE]

  "3486123": 1990, // Entre dos tierras - Héroes del Silencio [FONT:ALTRE]

  "7701520": 1996, // So payaso - Extremoduro [FONT:ALTRE]

  "3297621211": 1999, // La Bomba - King África [FONT:ALTRE]

  "3864854": 2003, // La casa por el tejado - Fito y Fitipaldis [FONT:ALTRE]

  "3537465": 2001, // Nube de pegatina - Los Delinqüentes [FONT:ALTRE]

  "100362316": 1992, // Echo de Menos - Kiko Veneno [FONT:ALTRE]

  "807904": 1982, // Ayatolah! - Siniestro Total [FONT:ALTRE]

  "2255521597": 2016, // Alzira - Ona Nua [FONT:ALTRE]

  "3107395": 1993, // Are You Gonna Go My Way - Lenny Kravitz [FONT:ALTRE]

  "7905646": 2006, // Viaje De Estudios - Lori Meyers [FONT:ALTRE]

  "2453652": 2000, // Un Buen Dia - Los Planetas [FONT:ALTRE]

  "1022006": 1980, // Salta!!! - Tequila [FONT:ALTRE]

  "2192572": 2003, // Bulería - David Bisbal [FONT:ALTRE]

  "985745702": 1995, // Wonderwall - Oasis [FONT:ALTRE]

  "3102130": 1997, // Song 2 - Blur [FONT:ALTRE]

  "10866248": 2007, // Bon Dia - Els Pets [FONT:ALTRE]

  "11513142": 2008, // AL MAR! - Manel [FONT:ALTRE]

  "11014679": 2008, // Alegria - Antònia Font [FONT:ALTRE]

  "13654503": 1979, // Boys Don't Cry - The Cure [FONT:ALTRE]

  "345806681": 2008, // Copenhague - Vetusta Morla [FONT:ALTRE]

  "15608663": 1997, // Everybody (Backstreet's Back) (Radio Edit) - Backstreet Boys [FONT:ALTRE]

  "1049923": 1996, // El Vals del Obrero - Ska-P [FONT:ALTRE]

  "1083791": 1988, // Duba Duba (Western Mix) - Los Inhumanos [FONT:ALTRE]

  "4466147": 1986, // Sarri Sarri - Kortatu [FONT:ALTRE]

  "540175": 1998, // ...Baby One More Time - Britney Spears [FONT:ALTRE]

  "848836952": 1995, // Back for Good (Radio Mix) - Take That [FONT:ALTRE]

  "99360002": 1994, // Scatman (ski-ba-bop-ba-dop-bop) - Scatman John [FONT:ALTRE]

  "4029548821": 1990, // Ritmo De La Noche (New Version) (Remastered) - Mystic [FONT:ALTRE]

  "3748371": 2006, // A Cualquier Otra Parte - Dorian [FONT:ALTRE]

  "87042457": 1993, // Nos Vimos en Berlín - Soziedad Alkohólika [FONT:ALTRE]

  "2270585": 1972, // Un Beso Y Una Flor - Nino Bravo [FONT:ALTRE]

  "2270596": 1972, // Libre - Nino Bravo [FONT:ALTRE]

  "9943121": 1999, // Como Camarón - Estopa [FONT:ALTRE]

  "3544321091": 1976, // Ni Más Ni Menos - Los Chichos [FONT:ALTRE]

  "3544357131": 1977, // Quiero ser libre - Los Chichos [FONT:ALTRE]

  "3544357171": 1977, // Son ilusiones - Los Chichos [FONT:ALTRE]

  "3365352": 1994, // Cuando zarpa el amor - Camela [FONT:ALTRE]

  "16937214": 1997, // Corazón Indomable - Camela [FONT:ALTRE]

  "13259962": 1973, // Ansiedad - Albert Hammond [FONT:ALTRE]

  "75820477": 1984, // Me Va, Me Va - Julio Iglesias [FONT:ALTRE]

  "72217868": 1978, // Soy un Truhán, Soy un Señor - Julio Iglesias [FONT:ALTRE]

  "3537780": 1972, // Un rayo de sol - Los Diablos [FONT:ALTRE]

  "836458": 1973, // Eres Tú - Mocedades [FONT:ALTRE]

  "10114385": 1972, // Soy rebelde - Jeanette [FONT:ALTRE]

  "14393475": 1979, // Como Yo Te Amo - Rocio Jurado [FONT:ALTRE]

  "130415688": 1979, // Un Velero Llamado Libertad - Jose Luis Perales [FONT:ALTRE]

  "549281922": 1937, // Nice Work If You Can Get It (Single Version) - The Andrews Sisters [FONT:ALTRE]

  "1560809": 1941, // Boogie Woogie Bugle Boy (1941 Single Version) - The Andrews Sisters [FONT:ALTRE]

  "3131121": 1947, // Time After Time - Margaret Whiting [FONT:ALTRE]

  "14477354": 1965, // Like a Rolling Stone - Bob Dylan [FONT:ALTRE]

  "906625": 1967, // What A Wonderful World - Louis Armstrong [FONT:ALTRE]

  "2133626": 1968, // I Say a Little Prayer - Aretha Franklin [FONT:ALTRE]

  "904732": 1967, // Respect - Aretha Franklin [FONT:ALTRE]

  "4969003": 1966, // Hey Joe - Jimi Hendrix [FONT:ALTRE]

  "3155135": 1964, // House of the Rising Sun - The Animals [FONT:ALTRE]

  "1104538": 1968, // Son Of A Preacher Man - Dusty Springfield [FONT:ALTRE]

  "12809317": 1963, // Be My Baby - The Ronettes [FONT:ALTRE]

  "136710424": 1961, // Stand By Me - Ben E. King [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "136341550": 1965, // My Generation - The Who [FONT:ALTRE]

  "3614129": 1967, // Light My Fire - The Doors [FONT:ALTRE]

  "570650": 1967, // Somebody to Love - Jefferson Airplane [FONT:ALTRE]

  "6596867": 1957, // Jailhouse Rock - Elvis Presley [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "1382508": 1969, // Sugar Sugar - The Archies [FONT:ALTRE]

  "646290952": 1964, // You Never Can Tell - Chuck Berry [FONT:ALTRE]

  "13157911": 1961, // The Lion Sleeps Tonight (Wimoweh) - The Tokens [FONT:ALTRE]

  "2263033": 1978, // Sultans Of Swing - Dire Straits [FONT:ALTRE]

  "24949681": 1974, // Sweet Home Alabama - Lynyrd Skynyrd [FONT:ALTRE]

  "139138743": 1977, // Stayin Alive - Bee Gees [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "487484142": 1978, // September - Earth, Wind & Fire [FONT:ALTRE]

  "884025": 1976, // Dancing Queen - ABBA [FONT:ALTRE]

  "4077573": 1979, // Born to Be Alive (The Original) - Patrick Hernandez [FONT:ALTRE]

  "3248376": 1979, // My Sharona - The Knack [FONT:ALTRE]

  "596034702": 1972, // Superstition - Stevie Wonder [FONT:ALTRE]

  "4603408": 1982, // Billie Jean - Michael Jackson [FONT:ALTRE]

  "68515055": 1990, // Enjoy the Silence - Depeche Mode [FONT:ALTRE]

  "678372": 1986, // La Isla Bonita - Madonna [FONT:ALTRE]

  "664107": 1985, // Take on Me - a-ha [FONT:ALTRE]

  "2525864": 1983, // Every Breath You Take - The Police [FONT:ALTRE]

  "4763165": 1982, // Beat It - Michael Jackson [FONT:ALTRE]

  "532349": 1983, // Total Eclipse of the Heart - Bonnie Tyler [FONT:ALTRE]

  "72194071": 1983, // Girls Just Want to Have Fun - Cyndi Lauper [FONT:ALTRE]

  "15194531": 1984, // Wake Me Up Before You Go-Go - Wham! [FONT:ALTRE]

  "1173622": 1981, // Tainted Love - Soft Cell [FONT:ALTRE]

  "3104486": 1980, // Call Me - Blondie [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "3153778": 1980, // Enola Gay - Orchestral Manoeuvres in the Dark [FONT:ALTRE]

  "13791930": 1991, // Smells Like Teen Spirit - Nirvana [FONT:ALTRE]

  "138547415": 1992, // Creep - Radiohead [FONT:ALTRE]

  "13141170": 1999, // I Want It That Way - Backstreet Boys [FONT:ALTRE]

  "89629797": 1998, // Blue (Da Ba Dee) (Video Edit) - Eiffel 65 [FONT:ALTRE]

  "434625962": 1999, // Mambo No. 5 (a Little Bit of...) - Lou Bega [FONT:ALTRE]

  "3133738": 1996, // Wannabe - Spice Girls [FONT:ALTRE]

  "94676692": 1992, // All That She Wants - Ace of Base [FONT:ALTRE]

  "1115044": 1997, // Barbie Girl - Aqua [FONT:ALTRE]

  "6907036": 1994, // Saturday Night (Radio Edit) - Whigfield [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "869547": 1996, // Ready or Not - Fugees [FONT:ALTRE]

  "2122526": 1995, // Boombastic - Shaggy [FONT:ALTRE]

  "3098100": 2001, // Can't Get You out of My Head - Kylie Minogue [FONT:ALTRE]

  "2430338": 2006, // Promiscuous - Nelly Furtado [FONT:ALTRE]

  "1895402117": 2006, // Infra-Red - Placebo [FONT:ALTRE]

  "62417658": 2006, // Ain't No Other Man - Christina Aguilera [FONT:ALTRE]

  "15627387": 1999, // What a Girl Wants - Christina Aguilera [FONT:ALTRE]

  "673165762": 2009, // Sexy Bitch (feat. Akon) - David Guetta [FONT:ALTRE]

  "3981853781": 2025, // 2010YPICO - Quevedo [FONT:ALTRE]

  "14525574": 2011, // We Found Love - Rihanna [FONT:ALTRE]

  "17135108": 2010, // Teenage Dream - Katy Perry [FONT:ALTRE]

  "4619466": 2009, // I Gotta Feeling - Black Eyed Peas [FONT:ALTRE]

  "3153065": 1981, // Bette Davis Eyes - Kim Carnes [FONT:ALTRE]

  "958716372": 1958, // Volare (Nel Blu di Pinto di Blu) - Gipsy Kings [FONT:ALTRE]

  "111772878": 2004, // Sick and Tired - Anastacia [FONT:ALTRE]

  "13549172": 1966, // I'm a Believer - The Monkees [FONT:ALTRE]

  "69959333": 2012, // I Love It (feat. Charli XCX) - Icona Pop [FONT:ALTRE]

  "4209621": 2008, // 4 Minutes (feat. Justin Timberlake & Timbaland) - Madonna [FONT:ALTRE]

  "952788": 1994, // Zombie - The Cranberries [FONT:ALTRE]

  "569561": 1982, // Maneater - Daryl Hall & John Oates [FONT:ALTRE]

  "1586982962": 1975, // The Hustle - Original Mix - Van McCoy [FONT:ALTRE]

  "423517152": 1974, // Don't Be Cruel - Billy Swan [FONT:ALTRE]

  "78671026": 1969, // Whole Lotta Love (Remaster) - Led Zeppelin [FONT:ALTRE]

  "2203629": 1958, // Good Golly Miss Molly - Little Richard [FONT:ALTRE]

  "570273": 1939, // In The Mood - Glenn Miller [FONT:ALTRE]

  "16045403": 1956, // Day-O (The Banana Boat Song) - Harry Belafonte [FONT:ALTRE]

  "12216125": 1977, // Ca Plane Pour Moi - Plastic Bertrand [FONT:ALTRE]

  "616963582": 2019, // Don't Call Me Up - Mabel [FONT:ALTRE]

  "419139102": 1994, // Cotton Eye Joe - Rednex [FONT:ALTRE]

  "664444": 1987, // Everywhere - Fleetwood Mac [FONT:ALTRE]

  "698274": 1984, // Forever Young - Alphaville [FONT:ALTRE]

  "113876568": 2015, // Lean On - Major Lazer [FONT:ALTRE]

  "79572018": 1975, // December, 1963 (Oh, What a Night) - Frankie Valli & The Four Seasons [FONT:ALTRE]

  "3142379": 1989, // The Best - Tina Turner [FONT:ALTRE]

  "2502468": 1968, // Born To Be Wild - Steppenwolf [FONT:ALTRE, REPETIDA (mateix ISRC / versió en l'altra llista)]

  "4181750": 2001, // Murder On The Dancefloor - Sophie Ellis-Bextor [FONT:ALTRE]

  "834370": 2002, // Dilemma (feat. Kelly Rowland) - Nelly [FONT:ALTRE]

  "143026528": 1970, // Lola (Mono 'Cherry Cola' Single Version) - The Kinks [FONT:ALTRE]

  "65728152": 1988, // Orinoco Flow - Enya [FONT:ALTRE]

  "61891432": 1995, // Captain Jack (Short Mix) - Captain Jack [FONT:ALTRE]

  "6067352": 1986, // True Colors - Cyndi Lauper [FONT:ALTRE]

  "628266": 2003, // Hey Ya! - Outkast [FONT:ALTRE]

  "891619": 1978, // You Make Me Feel (Mighty Real) - Sylvester [FONT:ALTRE]

  "2322567": 1959, // Ich will keine Schokolade - Trude Herr [FONT:ALTRE, ALEMANYA]

  "393460732": 2017, // Without You - Avicii [FONT:ALTRE]

  "1303543792": 1851, // La donne e mobile - Enrico Caruso [FONT:ALTRE]

  "355108531": 1983, // White Wedding (Pt. 1) - Billy Idol [FONT:ALTRE]

  "4006595": 1958, // Johnny Be Goode - Chuck Berry [FONT:ALTRE]

  "131593760": 1977, // It's a Heartache - Bonnie Tyler [FONT:ALTRE]

  "2603558": 2008, // Poker Face - Lady Gaga [FONT:ALTRE]

  "72060062": 1978, // Le Freak - Chic [FONT:ALTRE]

  "927900": 1990, // Wind Of Change - Scorpions [FONT:ALTRE, ALEMANYA]

  "5679740": 1984, // Gimme Hope Jo'Anna - Eddy Grant [FONT:ALTRE]

  "2604913": 2007, // Do You Know? (The Ping Pong Song) - Enrique Iglesias [FONT:ALTRE]

  "61424044": 2012, // Can't Hold Us (feat. Ray Dalton) - Macklemore [FONT:ALTRE]

  "3067260": 1976, // Don't Leave Me This Way - Thelma Houston [FONT:ALTRE]

  "6599483": 1986, // You Can Call Me Al - Paul Simon [FONT:ALTRE]

  "675340022": 2018, // La Cintura - Alvaro Soler [FONT:ALTRE]

  "62529685": 1962, // Guajira Guantanamera - Joseìto Fernàndez [FONT:ALTRE]

  "101742167": 2015, // 7 Years - Lukas Graham [FONT:ALTRE]

  "16638774": 1958, // Sugar Baby - Peter Kraus [FONT:ALTRE, ALEMANYA]

  "757963432": 1970, // Have You Ever Seen the Rain? - Creedence Clearwater Revival Experience [FONT:ALTRE]

  "71137166": 2013, // Wrecking Ball - Miley Cyrus [FONT:ALTRE]

  "910173472": 2020, // Break My Heart - Dua Lipa [FONT:ALTRE]

  "3157454": 1991, // No Son Of Mine - Genesis [FONT:ALTRE]

  "1184309": 2005, // Gold Digger - Kanye West [FONT:ALTRE]

  "79621446": 1966, // You Can't Hurry Love - The Supremes [FONT:ALTRE]

  "394338442": 2013, // Happy - Pharrell Williams [FONT:ALTRE]

  "428850812": 1988, // She Drives Me Crazy - Fine Young Cannibals [FONT:ALTRE]

  "70179785": 2000, // Lady (Hear Me Tonight) - Modjo Band [FONT:ALTRE]

  "13205914": 1960, // (What A) Wonderful World - Sam Cooke [FONT:ALTRE]

  "2441438": 1998, // You Get What You Give - New Radicals [FONT:ALTRE]

  "14552280": 1997, // My Heart Will Go On (Love Theme from "Titanic") - Céline Dion [FONT:ALTRE, REPETIDA (mateix ISRC / versió en l'altra llista)]

  "905690": 1986, // Dancing On The Ceiling - Lionel Richie [FONT:ALTRE]

  "1123014": 1992, // Friday I'm In Love - The Cure [FONT:ALTRE]

  "61590162": 1993, // What Is Love (7" Mix) - Haddaway [FONT:ALTRE]

  "625643": 1981, // Don't Stop Believin' - Journey [FONT:ALTRE]

  "1687250217": 1992, // Sing Hallelujah! - Dr. Alban [FONT:ALTRE]

  "8086130": 2011, // Set Fire to the Rain - Adele [FONT:ALTRE]

  "13143799": 1977, // Paradise by the Dashboard Light (with Ellen Foley) - Meat Loaf [FONT:ALTRE]

  "58265611": 2011, // Maroon 5 feat. Christina Aguilera - Moves Like Jagger - Party Machine [FONT:ALTRE]

  "3134156": 1997, // Stop - Spice Girls [FONT:ALTRE]

  "785176": 1991, // Under the Bridge - Red Hot Chili Peppers [FONT:ALTRE]

  "882378": 2006, // Relax, Take It Easy - MIKA [FONT:ALTRE]

  "429125312": 2003, // In Da Club - 50 Cent [FONT:ALTRE]

  "3098217": 2002, // Feel - Robbie Williams [FONT:ALTRE]

  "541998": 1982, // Give It Up - KC & The Sunshine Band [FONT:ALTRE]

  "3208876": 1982, // Don't Go - Yazoo [FONT:ALTRE]

  "2141052707": 1987, // Got My Mind Set On You - George Harrison [FONT:ALTRE]

  "71828723": 2001, // How You Remind Me - Nickelback [FONT:ALTRE]

  "7923756": 2006, // Valerie (feat. Amy Winehouse) (Version Revisited) - Mark Ronson [FONT:ALTRE]

  "75981528": 1987, // I Wanna Dance with Somebody (Who Loves Me) - Whitney Houston [FONT:ALTRE]

  "24246391": 1995, // Don't Speak - No Doubt [FONT:ALTRE]

  "4677572": 1980, // Upside Down - Diana Ross [FONT:ALTRE]

  "608749": 1985, // Manic Monday - The Bangles [FONT:ALTRE]

  "14236071": 2011, // Hangover - Taio Cruz [FONT:ALTRE]

  "3161462": 1969, // He Ain't Heavy He's My Brother (2003 Remaster) - The Hollies [FONT:ALTRE]

  "3167846": 2000, // One More Time / Aerodynamic - Daft Punk [FONT:ALTRE]

  "3166614": 1987, // China In Your Hand (Single Version) - T'pau [FONT:ALTRE]

  "15777630": 1975, // Eine neue Liebe ist wie ein neues Leben (2009) - Jürgen Marcus [FONT:ALTRE, ALEMANYA]

  "145434430": 1969, // Sweet Caroline - Neil Diamond [FONT:ALTRE]

  "1930318867": 1964, // Do Wah Diddy Diddy (2007 Remaster) - Manfred Mann [FONT:ALTRE]

  "4125592": 1981, // Start Me Up (Remastered 2009) - The Rolling Stones [FONT:ALTRE]

  "1749900887": 2013, // Blurred Lines - Robin Thicke [FONT:ALTRE]

  "64638140": 1960, // The Twist - Chubby Checker [FONT:ALTRE]

  "476739462": 2002, // The Ketchup Song (Aserejé) (Spanish Version) - Las Ketchup [FONT:ALTRE]

  "58043931": 2010, // Duck Sauce - Barbra Streisand - DJ Top Gun [FONT:ALTRE]

  "735788": 1965, // I Got You Babe - Sonny & Cher [FONT:ALTRE]

  "766109": 1972, // You're So Vain - Carly Simon [FONT:ALTRE]

  "15475926": 1999, // If You Had My Love - Jennifer Lopez [FONT:ALTRE]

  "15586246": 1984, // Dancing In the Dark - Bruce Springsteen [FONT:ALTRE]

  "2177862": 1977, // Easy - Commodores [FONT:ALTRE]

  "4284272": 1984, // Never Ending Story (12" Mix) - Limahl [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "2466262": 2007, // No One - Alicia Keys [FONT:ALTRE]

  "1104838": 1979, // Moskau (2007 Version) - Dschinghis Khan [FONT:ALTRE, ALEMANYA]

  "604840": 1996, // Più bella cosa - Eros Ramazzotti [FONT:ALTRE]

  "16433509": 1987, // I Knew You Were Waiting (For Me) - George Michael [FONT:ALTRE]

  "9809444": 1967, // Piece of My Heart - Erma Franklin [FONT:ALTRE]

  "120358320": 1996, // Wahnsinn - Wolfgang Petry [FONT:ALTRE, ALEMANYA]

  "86835021": 1993, // I Like to Move It (feat. The Mad Stuntman) (Erick "More" Club Mix) - Reel 2 Real [FONT:ALTRE]

  "992131": 1997, // Torn - Natalie Imbruglia [FONT:ALTRE]

  "3121437": 1960, // The Wanderer - Dion [FONT:ALTRE]

  "3092940": 1981, // Don't You Want Me - The Human League [FONT:ALTRE]

  "1038048": 1999, // Gettin' Jiggy Wit It - Will Smith [FONT:ALTRE]

  "13128250": 1987, // (I've Had) The Time Of My Life (From "Dirty Dancing" Soundtrack) - Bill Medley [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "830336932": 2019, // Adore You - Harry Styles [FONT:ALTRE]

  "3168937": 1989, // Right Here Waiting - Richard Marx [FONT:ALTRE]

  "2514683": 1985, // Walk Of Life - Dire Straits [FONT:ALTRE]

  "15627386": 1999, // Genie In a Bottle - Christina Aguilera [FONT:ALTRE]

  "721611": 1976, // Disco Inferno - The Trammps [FONT:ALTRE]

  "561836": 1983, // Sweet Dreams (Are Made of This) (2005 Remaster) - Eurythmics [FONT:ALTRE]

  "1378342592": 2021, // drivers license - Olivia Rodrigo [FONT:ALTRE]

  "1037414": 1976, // More Than a Feeling - Boston [FONT:ALTRE]

  "913092192": 1991, // Joyride - Roxette [FONT:ALTRE]

  "60200391": 2012, // Just Give Me a Reason (feat. Nate Ruess) - P!nk [FONT:ALTRE]

  "121921372": 1992, // Everybody Hurts - R.E.M. [FONT:ALTRE]

  "1411240392": 2003, // Dragostea din tei - O-Zone [FONT:ALTRE]

  "3616306": 1976, // If You Leave Me Now - Chicago [FONT:ALTRE]

  "4253142": 1965, // Siebzehn Jahr, blondes Haar - Udo Jürgens [FONT:ALTRE, ALEMANYA]

  "28126601": 1964, // Liebeskummer Lohnt Sich Nicht - Siw Malmkvist [FONT:ALTRE, ALEMANYA]

  "2176852": 2006, // Rehab - Amy Winehouse [FONT:ALTRE]

  "481901362": 1990, // Beinhart - Torfrock [FONT:ALTRE, ALEMANYA]

  "78527795": 2013, // Counting Stars - OneRepublic [FONT:ALTRE]

  "432946922": 1997, // Bitter Sweet Symphony - The Verve [FONT:ALTRE]

  "62506769": 1987, // Hungry Eyes (Originally Performed By Eric Carmen) [Full Vocal Version] - Paris Music [FONT:ALTRE]

  "3152791": 1983, // Karma Chameleon - Culture Club [FONT:ALTRE]

  "1080639": 1983, // 99 Red Balloons - Nena [FONT:ALTRE, ALEMANYA]

  "518458172": 1987, // Sweet Child O' Mine - Guns N' Roses [FONT:ALTRE]

  "1584589772": 1992, // Jump Around - House of Pain [FONT:ALTRE]

  "1456579392": 2006, // World Hold On (Children of the sky) - Bob Sinclar [FONT:ALTRE]

  "869548": 1971, // Killing Me Softly With His Song - Fugees [FONT:ALTRE]

  "3106506": 2005, // Talk - Coldplay [FONT:ALTRE]

  "553882302": 1957, // At The Hop - Danny and The Juniors [FONT:ALTRE]

  "105294954": 1963, // Surfin' U.S.A. - The Beach Boys [FONT:ALTRE]

  "2794654": 1984, // Purple Rain - Prince [FONT:ALTRE, REPETIDA (mateix ISRC / versió en l'altra llista)]

  "13142617": 2000, // Oops!...I Did It Again - Britney Spears [FONT:ALTRE]

  "17135111": 2010, // Firework - Katy Perry [FONT:ALTRE]

  "4188437": 2009, // Fireflies - Owl City [FONT:ALTRE]

  "1787569267": 1985, // Nothing Compares 2 U - Sinéad O'Connor [FONT:ALTRE]

  "880181": 1970, // Your Song - Elton John [FONT:ALTRE]

  "29794781": 1993, // Mr. Vain - Culture Beat [FONT:ALTRE]

  "1159670542": 1989, // Kaoma Lambada - Banda Kaoma [FONT:ALTRE]

  "3233916": 2001, // Whole Again - Atomic Kitten [FONT:ALTRE]

  "582143242": 2018, // Someone You Loved - Lewis Capaldi [FONT:ALTRE]

  "113420702": 2014, // All About That Bass - Meghan Trainor [FONT:ALTRE]

  "608346892": 1955, // See You Later Alligator - Bill Haley & His Comets [FONT:ALTRE]

  "70079770": 2013, // All of Me - John Legend [FONT:ALTRE]

  "691219": 1958, // All I Have to Do Is Dream (Single Version; 2006 Remaster) - The Everly Brothers [FONT:ALTRE]

  "763300": 1995, // Gangsta's Paradise (feat. L.V.) - Coolio [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "698905582": 2019, // Señorita - Shawn Mendes [FONT:ALTRE]

  "959183": 1999, // Fallin' - Alicia Keys [FONT:ALTRE]

  "67466760": 2012, // Euphoria - Loreen [FONT:ALTRE]

  "133577580": 1986, // Don't Dream It's Over - Crowded House [FONT:ALTRE]

  "2963317": 1967, // Love Is All Around (From "Four Weddings And A Funeral") - Wet Wet Wet [FONT:ALTRE]

  "546130": 2004, // Because of You - Kelly Clarkson [FONT:ALTRE]

  "24967291": 1985, // Part-Time Lover - Stevie Wonder [FONT:ALTRE]

  "662355": 1998, // The Boy Is Mine - Brandy [FONT:ALTRE]

  "76376889": 1974, // Waterloo - ABBA [FONT:ALTRE]

  "2174906": 1985, // Heaven - Bryan Adams [FONT:ALTRE]

  "91244404": 1962, // The Loco Motion - Little Eva and His Orchestra [FONT:ALTRE]

  "3156968": 1998, // Fly Away - Lenny Kravitz [FONT:ALTRE]

  "428735732": 1984, // Smalltown Boy - Bronski Beat [FONT:ALTRE]

  "856630": 1963, // Ring of Fire - Johnny Cash [FONT:ALTRE]

  "71323824": 1966, // These Boots Are Made for Walkin' - Nancy Sinatra [FONT:ALTRE]

  "14405185": 2010, // Price Tag - Jessie J [FONT:ALTRE]

  "14189399": 1958, // Itsy Bitsy Teenie Weenie Honolulu Strand Bikini - Caterina Valente [FONT:ALTRE]

  "3884974": 1992, // Informer - SNoW [FONT:ALTRE]

  "12179238": 1976, // When I Need You - Leo Sayer [FONT:ALTRE]

  "655095912": 2019, // bad guy - Billie Eilish [FONT:ALTRE]

  "3135015": 1976, // Let's Stick Together - Bryan Ferry [FONT:ALTRE]

  "121616226": 1953, // That's Amore - Dean Martin [FONT:ALTRE]

  "14333215": 1973, // Piano Man - Billy Joel [FONT:ALTRE]

  "528573601": 1969, // Space Oddity (Love You Til Tuesday version) - David Bowie [FONT:ALTRE]

  "1280165252": 2021, // Anyone - Justin Bieber [FONT:ALTRE]

  "676954": 2004, // Numb / Encore - JAY Z [FONT:ALTRE]

  "14176175": 1966, // Good Vibrations - The Beach Boys [FONT:ALTRE]

  "3092104": 1955, // Ain't That A Shame - Fats Domino [FONT:ALTRE]

  "786717": 1998, // Believe - Cher [FONT:ALTRE]

  "543150512": 1981, // Super Freak - Rick James [FONT:ALTRE]

  "2252935": 1998, // Save Tonight - Eagle-Eye Cherry [FONT:ALTRE]

  "561856742": 2018, // Shallow - Lady Gaga [FONT:ALTRE, REPETIDA (mateix ID en ambdues llistes)]

  "563683852": 2009, // Hey, Soul Sister - Train [FONT:ALTRE]

  "551383": 1961, // Can't Help Falling In Love - Elvis Presley [FONT:ALTRE]

  "340051261": 2004, // Call on Me - Eric Prydz [FONT:ALTRE]

  "4209649": 1966, // When a Man Loves a Woman - Percy Sledge [FONT:ALTRE]

  "81118250": 1958, // Lollipop - The Chordettes [FONT:ALTRE]

  "1583148": 1974, // No Woman No Cry - Bob Marley & The Wailers [FONT:ALTRE]

  "132196486": 1966, // I Heard It Through The Grapevine - Marvin Gaye [FONT:ALTRE]

  "10434104": 1977, // Dancing in the Moonlight - Toploader [FONT:ALTRE]

  "2477015": 1985, // Holding Back the Years (Extended Single Mix; 2008 Remaster) - Simply Red [FONT:ALTRE]

  "3919443": 1963, // Blue Bayou - Linda Ronstadt [FONT:ALTRE]

  "114422238": 1973, // Jolene - Dolly Parton [FONT:ALTRE]

  "2801132": 1979, // Escape (The Pina Colada Song) (Single Version) - Rupert Holmes [FONT:ALTRE]

  "528330501": 2017, // Thunder - Imagine Dragons [FONT:ALTRE]

  "78033230": 1964, // Oh, Pretty Woman - Roy Orbison [FONT:ALTRE, REPETIDA (mateix ID en ambdues llistes)]

  "371593461": 2017, // Feel It Still - Portugal. The Man [FONT:ALTRE]

  "120739016": 2015, // Scars To Your Beautiful - Alessia Cara [FONT:ALTRE]

  "1633312712": 1969, // Get Back (Rooftop Performance / Take 3) - The Beatles [FONT:ALTRE]

  "2181930737": 2010, // Waka Waka (This Time for Africa) - Shakira [FONT:ALTRE]

  "1106498962": 1970, // You Can Get It If You Really Want - Jimmy Cliff [FONT:ALTRE]

  "351548101": 1965, // Wooly Bully - Sam The Sham And The Pharaohs [FONT:ALTRE]

  "908604612": 2019, // Blinding Lights - The Weeknd [FONT:ALTRE]

  "12274786": 1981, // Under Pressure (Remastered 2011) - Queen [FONT:ALTRE]

  "94877938": 1992, // Das Boot - U96 [FONT:ALTRE, ALEMANYA]

  "131198242": 1998, // Praise You - Fatboy Slim [FONT:ALTRE]

  "765849122": 2000, // Could I Have This Kiss Forever - Enrique Iglesias [FONT:ALTRE]

  "1222024892": 1983, // Major Tom (Völlig losgelöst) (Single Version) - Peter Schilling [FONT:ALTRE, ALEMANYA]

  "1697351967": 2003, // Where Is The Love? - Black Eyed Peas [FONT:ALTRE]

  "2122532": 2000, // It Wasn't Me - Shaggy [FONT:ALTRE]

  "727924692": 2019, // Dance Monkey - Tones and I [FONT:ALTRE]

  "635465412": 1964, // It's In His Kiss - Betty Everett [FONT:ALTRE]

  "627560832": 1965, // I Got You (I Feel Good) - Verschillende artiesten [FONT:ALTRE]

  "2397629545": 2004, // Lonely - Akon [FONT:ALTRE]

  "2889773": 1992, // Why - Annie Lennox [FONT:ALTRE]

  "7665419": 1978, // Knock On Wood (Rivisited Version) - Amii Stewart [FONT:ALTRE]

  "2606173": 2008, // Mercy - Duffy [FONT:ALTRE]

  "3119484": 2006, // Put Your Records On - Corinne Bailey Rae [FONT:ALTRE]

  "3366332": 1990, // Ice Ice Baby - Vanilla Ice [FONT:ALTRE]

  "541621992": 1980, // Celebration - Kool & The Gang [FONT:ALTRE]

  "577487252": 2000, // It's My Life - Bon Jovi [FONT:ALTRE]

  "13138698": 2003, // Crazy In Love (feat. JAŸ-Z) - Beyoncé [FONT:ALTRE]

  "140521373": 1988, // The Living Years - Mike + The Mechanics [FONT:ALTRE]

  "118195184": 2015, // Cheap Thrills - Sia [FONT:ALTRE]

  "67649299": 1979, // We Are Family (Single Version) - Sister Sledge [FONT:ALTRE]

  "131302482": 1970, // In the Summertime - Mungo Jerry [FONT:ALTRE]

  "703748": 1995, // Return of the Mack - Mark Morrison [FONT:ALTRE]

  "1053435": 1991, // Nah Neh Nah - Vaya Con Dios [FONT:ALTRE]

  "747399352": 2019, // Circles - Post Malone [FONT:ALTRE]

  "2271563": 1988, // Fast Car - Tracy Chapman [FONT:ALTRE]

  "2145060": 1974, // Autobahn - Kraftwerk 1974 - Rheingold [FONT:ALTRE, ALEMANYA]

  "549298332": 1971, // She's A Lady - Tom Jones [FONT:ALTRE]

  "2103405097": 2023, // Shakira: Bzrp Music Sessions, Vol. 53/66 - Bizarrap [FONT:ALTRE]

  "420364332": 2016, // La Bicicleta - Carlos Vives [FONT:ALTRE]

  "15407606": 1998, // Ciega, Sordomuda - Shakira [FONT:ALTRE]

  "3981853831": 2025, // LA GRACIOSA - Quevedo [FONT:ALTRE]

  "3171003091": 2025, // CAFé CON RON - Bad Bunny [FONT:ALTRE]

  "3171002981": 2025, // NUEVAYoL - Bad Bunny [FONT:ALTRE]

  "13188546": 2005, // Atrévete-Te-Te - Calle 13 [FONT:ALTRE]

  "7583585": 2010, // Muerte En Hawaii - Calle 13 [FONT:ALTRE]

  "75541118": 2014, // El Aguante - Calle 13 [FONT:ALTRE]

  "71238374": 2006, // Cupid (Deluxe Edition Version) - Amy Winehouse [FONT:ALTRE]

  "143783500": 2017, // Despacito - Luis Fonsi [FONT:ALTRE]

  "2423913": 1977, // One Love / People Get Ready - Bob Marley & The Wailers [FONT:ALTRE]

  "86648035": 1977, // Natural Mystic - Bob Marley & The Wailers [FONT:ALTRE]

  "1974009": 1979, // Message to Rudy - The Specials [FONT:ALTRE]

  "834282": 1973, // Get Up, Stand Up - Peter Tosh [FONT:ALTRE]

  "137234014": 1998, // Why Don't You Get A Job - The Offspring [FONT:ALTRE]

  "143060940": 1979, // One Step Beyond (2009 - Remaster) - Madness [FONT:ALTRE]

  "1049319": 1996, // Cannabis - Ska-P [FONT:ALTRE]

  "724540": 1991, // Carousel - Mr. Bungle [FONT:ALTRE]

  "2303707": 1968, // 54-46 Was My Number - Toots & The Maytals [FONT:ALTRE]

  "1245953712": 1967, // Stop That Train - Keith & Tex [FONT:ALTRE]

  "10043138": 1967, // Pressure Drop - Toots & The Maytals [FONT:ALTRE]

  "4285685232": 2026, // Cuenta (feat. Meryl & Shay) - Ronisia [FONT:ALTRE]

  "71590746": 1998, // Desaparecido - Manu Chao [FONT:ALTRE]

  "61526401": 1997, // En la Noche - Amparanoia [FONT:ALTRE]

  "3648571362": 2011, // Tomasín - La Pegatina [FONT:ALTRE]

  "3225646371": 1997, // Devil Came to Me - Dover [FONT:ALTRE]

  "67855193": 1982, // Bailando - Alaska Y Los Pegamoides [FONT:ALTRE]

  "3225698611": 1997, // Al Amanecer - Los Fresones Rebeldes [FONT:ALTRE]

  "3248247701": 1998, // Train - Undrop [FONT:ALTRE]

  "105989824": 1999, // My Name Is - Eminem [FONT:ALTRE]

  "3913386": 1985, // El imperio contraataca - Los Nikis [FONT:ALTRE]

  "778736": 2002, // La luna me sabe a poco - Marea [FONT:ALTRE]

  "917142": 1995, // Oveja Negra - Barricada [FONT:ALTRE]

  "3011913": 2000, // Y Yo Sigo Aqui (Spanglish) - Paulina Rubio [FONT:ALTRE]

  "3255052": 2000, // Arrasando - Thalia [FONT:ALTRE]

  "370304431": 1988, // Mala Vida - Mano Negra [FONT:ALTRE]

  "13155988": 2011, // La Llave De Mi Corazón - Hechos Contra El Decoro [FONT:ALTRE]

  "492214992": 2006, // Opa Yo Viaze Un Corra - El Koala [FONT:ALTRE]

  "767923": 1993, // Sin documentos - Los Rodriguez [FONT:ALTRE]

  "3432592": 2004, // The World Is Mine - Joachim Garraud [FONT:ALTRE]

  "3103991": 1999, // A Lo Cubano - Orishas [FONT:ALTRE]

  "3537033": 1985, // Rock and Roll Star - Loquillo [FONT:ALTRE]

  "692479": 1986, // El calor del amor en un bar - Gabinete Caligari [FONT:ALTRE]

  "463906152": 2018, // Cayetano - Carolina Durante [FONT:ALTRE]

  "2455868": 1997, // Veintegenarios - Albert Plá [FONT:ALTRE]

  "751659": 1984, // Lobo-hombre en París - La Unión [FONT:ALTRE]

  "111969270": 1990, // Cosas de la Edad - Modestia Aparte [FONT:ALTRE]

  "1357177": 1993, // Estrellas de Mil Colores - Camela [FONT:ALTRE]

  "3437028581": 1971, // Borriquito - Peret [FONT:ALTRE]

  "14620249": 1991, // Pisando fuerte - Alejandro Sanz [FONT:ALTRE]

  "3876478": 2003, // Uno más uno son 7 - Fran Perea [FONT:ALTRE]

  "2149463907": 2023, // Coti x Coti - The Tyets [FONT:ALTRE]

  "1154732": 2000, // Tengo Un Trato - Mala Rodríguez [FONT:ALTRE]

  "2451638": 2005, // Zapatillas - El Canto del Loco [FONT:ALTRE]

  "786580": 1997, // Flaca - Andrés Calamaro [FONT:ALTRE]

  "3502251": 1996, // La flaca - Jarabe de Palo [FONT:ALTRE]

  "7408934": 2001, // Dile Que La Quiero - David Civera [FONT:ALTRE]

  "3277457081": 2024, // Espresso Macchiato - Tommy Cash [FONT:ALTRE]

  "3238712461": 1964, // Al Vent - Raimon [FONT:ALTRE]

  "6907031": 1994, // Saturday Night (Radio Mix) - Whigfield [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "1802253167": 1998, // Boom, Boom, Boom, Boom!! - Vengaboys [FONT:ALTRE]

  "15604765": 2006, // Me Voy - Julieta Venegas [FONT:ALTRE]

  "912486": 1987, // With Or Without You (Remastered 2007) - U2 [FONT:ALTRE]

  "958109": 2001, // Last Nite - The Strokes [FONT:ALTRE]

  "137233982": 1998, // Pretty Fly (For A White Guy) - The Offspring [FONT:ALTRE]

  "1010522812": 1997, // Alicia (Expulsada al País de las Maravillas) - Bunbury [FONT:ALTRE]

  "13785973": 1986, // There Is a Light That Never Goes Out (2011 Remaster) - The Smiths [FONT:ALTRE]

  "678336": 1984, // Like a Virgin - Madonna [FONT:ALTRE]

  "1583134": 1973, // Get Up, Stand Up - Bob Marley & The Wailers [FONT:ALTRE]

  "1895558227": 1997, // Nancy Boy - Placebo [FONT:ALTRE]

  "3266775981": 2018, // Rural - Tesa [FONT:ALTRE]

  "2464060745": 2023, // Balansiya - Xavi Sarrià [FONT:ALTRE]

  "68718267": 2013, // Vicio - Reincidentes [FONT:ALTRE]

  "893129552": 1995, // El Aborto de la Gallina - Manolo Kabezabolo [FONT:ALTRE]

  "797508672": 1969, // I Wanna Be Your Dog (2019 Remaster) - The Stooges [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "7230321": 1969, // I Wanna Be Your Dog - The Stooges [FONT:ALTRE, REPETIDA (mateixa cançó/artista)]

  "3129775": 1997, // Around the World - Daft Punk [FONT:ALTRE]

  "67238735": 2013, // Get Lucky (feat. Pharrell Williams and Nile Rodgers) - Daft Punk [FONT:ALTRE]

  "3157972": 2008, // Viva La Vida - Coldplay [FONT:ALTRE]

  "14993990": 2011, // Somebody That I Used To Know - Gotye [FONT:ALTRE]

  "3904673": 2001, // La lista de la compra (feat. María Jiménez) - La Cabra Mecánica [FONT:ALTRE]

  "3887925": 1998, // A-Ba-Ni-Bi - El Chaval De La Peca [FONT:ALTRE]

  "1761718797": 1997, // Tubthumping - Chumbawamba [FONT:ALTRE]

  "10028304": 1987, // Ponte la peluca - La Orquesta Mondragón [FONT:ALTRE]

  "3339637": 2003, // Mi rumbita pa tus pies (2003 Remastered Version) - Melendi [FONT:ALTRE]

  "3238325401": 1990, // Boig Per Tu - Sau [FONT:ALTRE]

  "3266740131": 2015, // L'herència - Aspencat [FONT:ALTRE]

  "3263448691": 2016, // Entre poetas y presos - La Raíz [FONT:ALTRE]

  "131744724": 1976, // Blitzkrieg Bop (2016 Remaster) - Ramones [FONT:ALTRE]

  "3266400911": 2013, // Arròs al Forn - Tio Fredo [FONT:ALTRE]
  "3274237351": 1937, // Heigh-Ho (Snow White and the Seven Dwarfs)
"12913048": 1952, // Moses Supposes (Singin' in the Rain)
"117846688": 1958, // Vertigo Suite (Vertigo)
"123818654": 1960, // Prelude (Psycho)
"145187392": 1989, // Under the Sea (The Little Mermaid)
"1097358": 1990, // Ice Dance (Edward Scissorhands)
"1377537512": 1998, // I'll Make a Man Out of You (Mulan)
"7599979": 2010, // When Will My Life Begin? (Tangled)
"35087811": 2012, // Touch the Sky (Brave)
"137729417": 2016, // I'm Still Standing (Sing)
"3412534541": 2025, // TAKEDOWN (KPop Demon Hunters)

},          // correccions: "Títol": any
  // vídeo de cada carta: "Títol": "id de YouTube"
  videos: { "Take On Me": "djV11Xbc914" } // "Títol": "id de YouTube"
};
