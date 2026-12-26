// Traduccions. La clau és el text en valencià; {0} i {1} són noms o números.
const I18N = { es:{}, en:{} };
[
["Enllaç o número de la llista de Deezer (ha de ser pública)","Enlace o número de la lista de Deezer (debe ser pública)","Deezer playlist link or number (must be public)"],
["Equip {0}","Equipo {0}","Team {0}"],["Nom de l'equip","Nombre del equipo","Team name"],["Nom del vostre equip","Nombre de vuestro equipo","Your team name"],
["Sense mòbil","Sin móvil","No phone"],["Mòbil connectat ✓","Móvil conectado ✓","Phone connected ✓"],
["Comença la partida","Empezar la partida","Start game"],["Inscriu l'equip","Inscribir equipo","Join"],
["Arrossega’m a la línia del temps","Arrástrame a la línea del tiempo","Drag me to the timeline"],
["Escolta","Escuchar","Listen"],
["Passa el torn","Pasar turno","End turn"],["Torna a jugar","Jugar otra vez","Play again"],
["Codi per als mòbils","Código para los móviles","Code for phones"],["Torna a començar","Volver a empezar","Restart"],["Segur? Torna a polsar","¿Seguro? Pulsa otra vez","Sure? Press again"],
["Sí","Sí","Yes"],["No","No","No"],["? Ajuda","? Ayuda","? Help"],["Tanca","Cerrar","Close"],
["La col·loquem ací?","¿La colocamos aquí?","Place it here?"],["Col·loca ací","Colocar aquí","Place here"],
["No he pogut carregar prou cançons.","No se han podido cargar suficientes canciones.","Couldn’t load enough songs."],
["Carregant la cançó…","Cargando la canción…","Loading song…"],["No queden cançons.","No quedan canciones.","No songs left."],["Empat!","¡Empate!","It’s a tie!"],["Guanya {0}!","¡Gana {0}!","{0} wins!"],
["Correcte!","¡Correcto!","Correct!"],["No és ahí.","No va ahí.","Wrong spot."],
["Prem Escolta en la pantalla principal.","Pulsa Escuchar en la pantalla principal.","Press Listen on the main screen."],
["Trieu una llista i comenceu.","Elegid una lista y empezad.","Pick a playlist and start."],
["Escaneja per a jugar des del mòbil: {0}","Escanea para jugar desde el móvil: {0}","Scan to play on your phone: {0}"],
["{0}: {1} de {2} cartes · {3} errades","{0}: {1} de {2} cartas · {3} fallos","{0}: {1} of {2} cards · {3} misses"],
["Connectant…","Conectando…","Connecting…"],["Inscrits: {0}. Espereu que comence la partida.","Inscritos: {0}. Esperad a que empiece.","Joined: {0}. Wait for the game to start."],["Poseu nom al vostre equip.","Poned nombre a vuestro equipo.","Name your team."],
["S'ha perdut la connexió. Recarrega la pàgina.","Se ha perdido la conexión. Recarga la página.","Connection lost. Reload the page."],["No s'ha trobat la sala. Torna a escanejar el codi.","No se ha encontrado la sala. Escanea otra vez.","Room not found. Scan the code again."],
["Posa la teua llista o tria'n una d'aquestes","Pon tu lista o elige una de estas","Add your playlist or pick one of these"],
["Enganxa l'enllaç llarg de la llista o el seu número.","Pega el enlace largo de la lista o su número.","Paste the full playlist link or its number."],
["Carregant la llista…","Cargando la lista…","Loading playlist…"],["No he pogut obrir la llista: {0}","No se ha podido abrir la lista: {0}","Couldn’t open the playlist: {0}"],
["a0","Cómo se juega","How to play"],
["a1","<b>Tu turno:</b> pulsa «Escuchar», elige dónde va la canción por año y confirma. Después, «Pasar turno».","<b>Your turn:</b> press “Listen”, choose where the song goes by year and confirm. Then “End turn”."],
["a2","<b>Gana</b> quien llegue antes a {0} cartas.","<b>First to</b> {0} cards wins."]
].forEach(([ca,es,en])=>{I18N.es[ca]=es;I18N.en[ca]=en;});
