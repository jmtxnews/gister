// Traduccions. La clau és el text en valencià; {0} i {1} són noms o números.
const I18N = { es:{}, en:{} };
[
["Enllaç o número de la llista de Deezer (ha de ser pública)","Enlace o número de la lista de Deezer (debe ser pública)","Deezer playlist link or number (must be public)"],
["Equip {0}","Equipo {0}","Team {0}"],["Nom de l'equip","Nombre del equipo","Team name"],["Nom del vostre equip","Nombre de vuestro equipo","Your team name"],
["Sense mòbil","Sin móvil","No phone"],["Mòbil connectat ✓","Móvil conectado ✓","Phone connected ✓"],
["Que sone la música!","¡Que suene la música!","Let the music play!"],["Inscriu l'equip","Inscribir equipo","Join"],
["De quin any soc?","¿De qué año soy?","What year am I?"],
["Escolta","Escuchar","Listen"],
["Passa el torn","Pasar turno","End turn"],["Torna a jugar","Jugar otra vez","Play again"],
["Codi per als mòbils","Código para los móviles","Code for phones"],["Torna a començar","Volver a empezar","Restart"],["Segur? Torna a polsar","¿Seguro? Pulsa otra vez","Sure? Press again"],
["Sí","Sí","Yes"],["No","No","No"],["? Ajuda","? Ayuda","? Help"],["Tanca","Cerrar","Close"],
["La col·loquem ací?","¿La colocamos aquí?","Place it here?"],["Col·loca ací","Colocar aquí","Place here"],
["No he pogut carregar prou cançons.","No se han podido cargar suficientes canciones.","Couldn’t load enough songs."],
["Carregant la cançó…","Cargando la canción…","Loading song…"],["No queden cançons.","No quedan canciones.","No songs left."],["Empat!","¡Empate!","It’s a tie!"],["Guanya {0}!","¡Gana {0}!","{0} wins!"],
["Correcte!","¡Correcto!","Correct!"],["Ui, no anava ahí!","¡Uy, no iba ahí!","Oops, not there!"],
["Prem Escolta en la pantalla principal.","Pulsa Escuchar en la pantalla principal.","Press Listen on the main screen."],
["Trieu una llista i comenceu.","Elegid una lista y empezad.","Pick a playlist and start."],
["Escaneja per a jugar des del mòbil: {0}","Escanea para jugar desde el móvil: {0}","Scan to play on your phone: {0}"],
["{0}: {1} de {2} cartes · {3} errades","{0}: {1} de {2} cartas · {3} fallos","{0}: {1} of {2} cards · {3} misses"],
["Connectant…","Conectando…","Connecting…"],["Inscrits: {0}. Espereu que comence la partida.","Inscritos: {0}. Esperad a que empiece.","Joined: {0}. Wait for the game to start."],["Poseu nom al vostre equip.","Poned nombre a vuestro equipo.","Name your team."],
["S'ha perdut la connexió. Recarrega la pàgina.","Se ha perdido la conexión. Recarga la página.","Connection lost. Reload the page."],["No s'ha trobat la sala. Torna a escanejar el codi.","No se ha encontrado la sala. Escanea otra vez.","Room not found. Scan the code again."],
["Quina música voleu hui?","¿Qué música queréis hoy?","What music is it today?"],
["Enganxa l'enllaç llarg de la llista o el seu número.","Pega el enlace largo de la lista o su número.","Paste the full playlist link or its number."],
["Carregant la llista…","Cargando la lista…","Loading playlist…"],["No he pogut obrir la llista: {0}","No se ha podido abrir la lista: {0}","Couldn’t open the playlist: {0}"],
["Reconnectant…","Reconectando…","Reconnecting…"],
["Repte diari","Reto diario","Daily challenge"],
["Partida lliure","Partida libre","Free play"],
["Comparteix","Compartir","Share"],
["Copiat!","¡Copiado!","Copied!"],
["Joc per equips","Juego por equipos","Team game"],
["Juga a soles i repte diari","Jugar solo y reto diario","Solo play and daily challenge"],
["Encerts: {0} · Vides: {1}","Aciertos: {0} · Vidas: {1}","Score: {0} · Lives: {1}"],
["Rècord: {0}","Récord: {0}","Best: {0}"],
["Toca una altra vegada per a confirmar","Toca otra vez para confirmar","Tap again to confirm"],
["Com es juga","Cómo se juega","How to play"],
["Escolta, col·loca cada cançó per any i confirma amb un segon toc. Tens "+(CONFIG.vides||3)+" vides i "+(CONFIG.cancons||10)+" cançons. El repte diari és igual per a tothom.","Escucha, coloca cada canción por año y confirma con un segundo toque. Tienes "+(CONFIG.vides||3)+" vidas y "+(CONFIG.cancons||10)+" canciones. El reto diario es igual para todos.","Listen, place each song by year and tap again to confirm. You have "+(CONFIG.vides||3)+" lives and "+(CONFIG.cancons||10)+" songs. The daily challenge is the same for everyone."],
["Contacte","Contacto","Contact"],
["a0","Cómo se juega","How to play"],
["a1","<b>Tu turno:</b> pulsa «Reproducir», elige dónde va la canción por año y confirma. El turno cambia solo.","<b>Your turn:</b> press “Play”, choose where the song goes by year and confirm. The turn then passes on its own."],
["a2","<b>Gana</b> quien llegue antes a {0} cartas.","<b>First to</b> {0} cards wins."]
].forEach(([ca,es,en])=>{I18N.es[ca]=es;I18N.en[ca]=en;});

[["Com voleu jugar?", "¿Cómo queréis jugar?", "How do you want to play?"], ["Jugar sol", "Jugar solo", "Play solo"], ["Jugar en equip", "Jugar en equipo", "Play in teams"], ["Joc lliure", "Juego libre", "Free play"], ["Joc normal", "Juego normal", "Classic game"], ["Partida ràpida", "Partida rápida", "Quick game"], ["← Enrere", "← Atrás", "← Back"], ["▲ Més antigues", "▲ Más antiguas", "▲ Older"], ["▼ Més noves", "▼ Más nuevas", "▼ Newer"], ["Per a la partida ràpida calen els dos mòbils.", "Para la partida rápida hacen falta los dos móviles.", "Quick game needs both phones."], ["{0}: {1} punts", "{0}: {1} puntos", "{0}: {1} points"], ["Punt per a {0}!", "¡Punto para {0}!", "Point for {0}!"], ["{0} ha fallat. Ho pot provar {1}.", "{0} ha fallado. Puede probar {1}.", "{0} missed. {1} can try."], ["Ningú l'ha encertada!", "¡Nadie ha acertado!", "Nobody got it!"]].forEach(([ca,es,en])=>{I18N.es[ca]=es;I18N.en[ca]=en;});

// Text de l'ajuda
const AJUDA={
 "ca": [
  [
   "Com es juga",
   "Sona un fragment de 30 segons d'una cançó i has d'endevinar on va en una línia del temps, segons l'any en què es va publicar per primera vegada. No cal saber l'any exacte: només si és anterior, posterior o d'entre les cançons que ja hi ha. Si dos cançons són del mateix any, val tant abans com després."
  ],
  [
   "Jugar sol",
   "Prem «Reprodueix» per a sentir o parar la cançó. Les cançons s'ordenen de dalt a baix: les més antigues dalt i les més noves baix. Toca «Col·loca ací» on creus que va i torna a tocar per a confirmar. Tens "+(CONFIG.vides||3)+" vides i "+(CONFIG.cancons||10)+" cançons: cada errada et lleva una vida."
  ],
  [
   "Repte diari i joc lliure",
   "En el repte diari tothom té les mateixes cançons en el mateix orde, i es juga amb la primera llista. Al final pots compartir el resultat. En el joc lliure tries la llista i jugues tantes vegades com vulgues; es guarda el teu rècord."
  ],
  [
   "Jugar en equip",
   "La pantalla gran mostra la partida i reproduïx la música. Cada equip pot connectar un mòbil escanejant el codi QR i escriure el seu nom. Les cançons s'ordenen d'esquerra a dreta: les més antigues a l'esquerra i les més noves a la dreta."
  ],
  [
   "Joc normal",
   "Els equips juguen per torns i cada un té la seua línia. Prem «Reprodueix», tria el lloc (tocant-lo o arrossegant «De quin any soc?») i confirma. El torn canvia a soles. Guanya qui arriba abans a {0} cartes, però els dos equips juguen els mateixos torns. Si empaten, es desfà amb mort sobtada. Els mòbils són opcionals: també es pot jugar des de la pantalla gran."
  ],
  [
   "Partida ràpida",
   "Els dos equips escolten la mateixa cançó i compartixen la línia. Cal un mòbil per equip. Prem «Reprodueix» i el primer que la col·loca bé guanya un punt. Si un equip falla, ja no pot tornar a provar amb eixa cançó i l'altre té l'oportunitat. Si fallen els dos, es mostra l'any i es passa a la següent. Guanya qui arriba abans a 10 punts."
  ],
  [
   "La llista de cançons",
   "Pots triar una de les llistes suggerides o apegar l'enllaç llarg (o el número) d'una llista pública de Deezer."
  ],
  [
   "Si alguna cosa falla",
   "Si la música no sona, prem «Reprodueix» i comprova el volum. Si un mòbil es desconnecta, deixa la pàgina oberta i es tornarà a connectar. No tanques la pantalla gran: si es recarrega, la partida es recupera, però si es tanca es perd."
  ]
 ],
 "es": [
  [
   "Cómo se juega",
   "Suena un fragmento de 30 segundos de una canción y hay que adivinar dónde va en una línea del tiempo, según el año en que se publicó por primera vez. No hace falta saber el año exacto: solo si es anterior, posterior o está entre las canciones que ya hay. Si dos canciones son del mismo año, vale antes o después."
  ],
  [
   "Jugar solo",
   "Pulsa «Reproducir» para oír o parar la canción. Las canciones se ordenan de arriba abajo: las más antiguas arriba y las más nuevas abajo. Toca «Colocar aquí» donde creas que va y vuelve a tocar para confirmar. Tienes "+(CONFIG.vides||3)+" vidas y "+(CONFIG.cancons||10)+" canciones: cada fallo te quita una vida."
  ],
  [
   "Reto diario y juego libre",
   "En el reto diario todos tienen las mismas canciones en el mismo orden, y se juega con la primera lista. Al final puedes compartir el resultado. En el juego libre eliges la lista y juegas las veces que quieras; se guarda tu récord."
  ],
  [
   "Jugar en equipo",
   "La pantalla grande muestra la partida y reproduce la música. Cada equipo puede conectar un móvil escaneando el código QR y escribir su nombre. Las canciones se ordenan de izquierda a derecha: las más antiguas a la izquierda y las más nuevas a la derecha."
  ],
  [
   "Juego normal",
   "Los equipos juegan por turnos y cada uno tiene su línea. Pulsa «Reproducir», elige el sitio (tocándolo o arrastrando «¿De qué año soy?») y confirma. El turno cambia solo. Gana quien llegue antes a {0} cartas, pero los dos equipos juegan los mismos turnos. Si empatan, se decide a muerte súbita. Los móviles son opcionales: también se puede jugar desde la pantalla grande."
  ],
  [
   "Partida rápida",
   "Los dos equipos escuchan la misma canción y comparten la línea. Hace falta un móvil por equipo. Pulsa «Reproducir»: el primero que la coloca bien gana un punto. Si un equipo falla, ya no puede volver a probar con esa canción y el otro tiene su oportunidad. Si fallan los dos, se muestra el año y se pasa a la siguiente. Gana quien llegue antes a 10 puntos."
  ],
  [
   "La lista de canciones",
   "Puedes elegir una de las listas sugeridas o pegar el enlace largo (o el número) de una lista pública de Deezer."
  ],
  [
   "Si algo falla",
   "Si la música no suena, pulsa «Reproducir» y comprueba el volumen. Si un móvil se desconecta, deja la página abierta y volverá a conectarse. No cierres la pantalla grande: si se recarga, la partida se recupera, pero si se cierra se pierde."
  ]
 ],
 "en": [
  [
   "How to play",
   "A 30-second clip plays and you decide where the song goes on a timeline, by the year it was first released. You don’t need the exact year: just whether it is older, newer or between the songs already there. Songs from the same year can go on either side."
  ],
  [
   "Playing solo",
   "Press “Play” to play or pause. Songs are sorted top to bottom: oldest at the top, newest at the bottom. Tap “Place here” where you think it goes, then tap again to confirm. You have "+(CONFIG.vides||3)+" lives and "+(CONFIG.cancons||10)+" songs; each miss costs a life."
  ],
  [
   "Daily challenge and free play",
   "In the daily challenge everyone gets the same songs in the same order, from the first playlist. You can share your result at the end. In free play you pick the playlist and play as often as you like; your best score is saved."
  ],
  [
   "Playing in teams",
   "The big screen shows the game and plays the music. Each team can connect a phone by scanning the QR code and enter its name. Songs are sorted left to right: oldest on the left, newest on the right."
  ],
  [
   "Classic game",
   "Teams take turns and each has its own line. Press “Play”, choose the spot (tap it or drag “What year am I?”) and confirm. The turn passes on its own. First to {0} cards wins, but both teams get the same number of turns. A tie goes to sudden death. Phones are optional: you can also play on the big screen."
  ],
  [
   "Quick game",
   "Both teams hear the same song and share one line. Each team needs a phone. Press “Play”: the first to place it correctly scores a point. A team that misses can’t retry that song, so the other team gets a chance. If both miss, the year is shown and the next song follows. First to 10 points wins."
  ],
  [
   "The playlist",
   "Pick one of the suggested playlists or paste the full link (or number) of a public Deezer playlist."
  ],
  [
   "If something goes wrong",
   "If there’s no sound, press “Play” and check the volume. If a phone disconnects, keep the page open and it will reconnect. Don’t close the big screen: a reload recovers the game, but closing it loses it."
  ]
 ]
};
function pintaAjuda(el,lang,meta){
  el.innerHTML=(AJUDA[lang]||AJUDA.ca).map(([t,p],i)=>`<h${i?3:2}>${t}</h${i?3:2}><p>${p.replace("{0}",meta)}</p>`).join("");
}
