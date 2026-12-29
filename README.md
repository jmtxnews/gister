<p align="center"><img src="logo.svg" width="140" alt="Logo de Quin any sona?"></p>
 
# Gister · Quin any sona?
 
<p align="center">
  <img src="captura-inici.png" width="49%" alt="Pantalla principal">
  <img src="captura.png" width="49%" alt="Pantalla de partida">
</p>
 
**[▶️ Juga · Juega · Play](https://jmtxnews.github.io/gitster/)**
 
[Valencià](#valencià) · [Castellano](#castellano) · [English](#english)
 
## Valencià
 
Joc web per a ordenar cançons per any de publicació. És HTML i JavaScript, sense servidor propi ni compilació.
 
### Com es juga
**Per equips.** La tele o l'ordinador fa de tauler i dos equips juguen des del mòbil, entrant amb un codi QR. Cada equip comença amb una cançó. En el seu torn, quan la cançó està carregada, la barra de «Reprodueix» s'ompli i sona sola (o polsa abans). Discutix, toca el lloc de la línia del temps i torna a tocar per a confirmar. Si l'encerta, se la queda. El torn canvia a soles i les jugades no es desfan. Guanya qui arriba abans a 10 cartes. Si un mòbil es desconnecta, torna a connectar-se sol.
 
**Partida ràpida.** Calen els dos mòbils. Els dos equips compartixen la línia del temps i juguen alhora: qui encerta s'emporta el punt, i si un falla ho pot provar l'altre. Guanya qui arriba a 10 punts.
 
**En solitari** (`solo.html`). Tres vides i un màxim de 10 cançons. Hi ha partida lliure amb rècord i un repte diari, igual per a tothom, amb resultat per a compartir.
 
### Fes la teua còpia
1. Fes un **Fork** del repositori.
2. En **Settings → Pages**, tria *Deploy from a branch*, branca `main`, carpeta `/ (root)`.
3. En **Actions**, activa els fluxos de treball i executa **Calcula els anys** amb *Run workflow*.
4. Obri `https://EL-TEU-USUARI.github.io/NOM-DEL-REPOSITORI/`.
 
Canvia també l'adreça que apareix en el `User-Agent` de `genera-anys.mjs` per la del teu repositori.
 
### Configuració (`config.js`)
Tot es canvia des d'este fitxer, i dins està explicat cada apartat. Després, puja'l i recarrega la pàgina.
 
| Clau | Què fa |
|---|---|
| `titol`, `subtitol`, `peu` | Nom, subtítol i peu |
| `idioma` | Idioma inicial: `ca`, `es` o `en` |
| `colors`, `fonts`, `logo`, `favicon` | Colors, lletres i imatges |
| `mides` | Mides per a tele i per a mòbil |
| `textos`, `ajuda` | Textos dels botons i missatges, i text d'ajuda |
| `targetes`, `css` | Anys decoratius de la principal i CSS lliure |
| `llistes`, `llista`, `diaria` | Llistes suggerides, per defecte i del repte diari |
| `objectiu`, `objectiuRapid`, `espera` | Cartes o punts per a guanyar i segons entre torns |
| `segonsCompte`, `vides`, `cancons` | Compte arrere de la cançó, vides i cançons en individual |
| `compartir` | Missatge per a compartir el resultat |
| `anys`, `videos` | Correccions d'anys i videoclips, per títol |
| `autor`, `contacte` | Crèdit del peu i correu |
 
L'`id` és el número final de l'enllaç d'una llista **pública** de Deezer.
 
### D'on ixen els anys
Deezer sovint dona la data d'una reedició. Per això una acció de GitHub busca en MusicBrainz l'any original de les cançons de les teues llistes i el guarda en `anys-llistes.js`. S'executa en canviar `config.js`, cada nit o a mà, i només calcula les cançons noves. Les que no troba se salten. En una llista apegada a mà, la cerca es fa durant la partida i és més lenta. El que poses en `anys` sempre mana. La base de dades pot tindre errors.
 
En els forks i en repositoris sense activitat, GitHub pot desactivar l'execució programada: es torna a activar en **Actions**.
 
## Castellano
 
Juego web para ordenar canciones por año de publicación. Es HTML y JavaScript, sin servidor propio ni compilación.
 
### Cómo se juega
**Por equipos.** La tele o el ordenador hace de tablero y dos equipos juegan desde el móvil, entrando con un código QR. Cada equipo empieza con una canción. En su turno, cuando la canción está cargada, la barra de «Reproducir» se llena y suena sola (o pulsa antes). Debate, toca el sitio en la línea del tiempo y vuelve a tocar para confirmar. Si acierta, se la queda. El turno cambia solo y las jugadas no se deshacen. Gana quien llega antes a 10 cartas. Si un móvil se desconecta, vuelve a conectarse solo.
 
**Partida rápida.** Hacen falta los dos móviles. Los dos equipos comparten la línea del tiempo y juegan a la vez: quien acierta se lleva el punto, y si uno falla puede probar el otro. Gana quien llega a 10 puntos.
 
**En solitario** (`solo.html`). Tres vidas y un máximo de 10 canciones. Hay partida libre con récord y un reto diario, igual para todos, con resultado para compartir.
 
### Crea tu copia
1. Haz un **Fork** del repositorio.
2. En **Settings → Pages**, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. En **Actions**, activa los flujos de trabajo y ejecuta **Calcula els anys** con *Run workflow*.
4. Abre `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.
 
Cambia también la dirección que aparece en el `User-Agent` de `genera-anys.mjs` por la de tu repositorio.
 
### Configuración (`config.js`)
Todo se cambia desde este archivo, y dentro está explicado cada apartado. Después, súbelo y recarga la página.
 
| Clave | Qué hace |
|---|---|
| `titol`, `subtitol`, `peu` | Nombre, subtítulo y pie |
| `idioma` | Idioma inicial: `ca`, `es` o `en` |
| `colors`, `fonts`, `logo`, `favicon` | Colores, letras e imágenes |
| `mides` | Tamaños para tele y para móvil |
| `textos`, `ajuda` | Textos de botones y mensajes, y texto de ayuda |
| `targetes`, `css` | Años decorativos de la principal y CSS libre |
| `llistes`, `llista`, `diaria` | Listas sugeridas, por defecto y del reto diario |
| `objectiu`, `objectiuRapid`, `espera` | Cartas o puntos para ganar y segundos entre turnos |
| `segonsCompte`, `vides`, `cancons` | Cuenta atrás de la canción, vidas y canciones en individual |
| `compartir` | Mensaje para compartir el resultado |
| `anys`, `videos` | Correcciones de años y videoclips, por título |
| `autor`, `contacte` | Crédito del pie y correo |
 
El `id` es el número final del enlace de una lista **pública** de Deezer.
 
### De dónde salen los años
Deezer a menudo da la fecha de una reedición. Por eso una acción de GitHub busca en MusicBrainz el año original de las canciones de tus listas y lo guarda en `anys-llistes.js`. Se ejecuta al cambiar `config.js`, cada noche o a mano, y solo calcula las canciones nuevas. Las que no encuentra se saltan. En una lista pegada a mano, la búsqueda se hace durante la partida y es más lenta. Lo que pongas en `anys` siempre manda. La base de datos puede tener errores.
 
En los forks y en repositorios sin actividad, GitHub puede desactivar la ejecución programada: se reactiva en **Actions**.
 
## English
 
A web game about putting songs in order of release year. Plain HTML and JavaScript, with no server of your own and no build step.
 
### How to play
**Teams.** The TV or computer is the board and two teams play from their phones, joining with a QR code. Each team starts with one song. On your turn, once the song has loaded, the “Play” bar fills up and it plays by itself (or press it sooner). Discuss, tap the spot on your timeline and tap again to confirm. If you are right, you keep it. The turn passes on its own and moves cannot be undone. The first team to 10 cards wins. A phone that drops reconnects by itself.
 
**Quick game.** Needs both phones. The two teams share one timeline and play at once: a correct answer scores, and after a miss the other team can try. The first to 10 points wins.
 
**Solo** (`solo.html`). Three lives and up to 10 songs. There is free play with a best score, and a daily challenge, the same for everyone, with a result you can share.
 
### Make your copy
1. **Fork** the repository.
2. In **Settings → Pages**, choose *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. In **Actions**, enable workflows and run **Calcula els anys** with *Run workflow*.
4. Open `https://YOUR-USER.github.io/REPOSITORY-NAME/`.
 
Also change the address in the `User-Agent` inside `genera-anys.mjs` to your own repository.
 
### Settings (`config.js`)
Everything is changed in this file, and each section is explained inside it (comments are in Valencian). Then upload it and reload the page.
 
| Key | What it does |
|---|---|
| `titol`, `subtitol`, `peu` | Name, subtitle and footer |
| `idioma` | Starting language: `ca`, `es` or `en` |
| `colors`, `fonts`, `logo`, `favicon` | Colours, fonts and images |
| `mides` | Sizes for TV and for phone |
| `textos`, `ajuda` | Button and message texts, and help text |
| `targetes`, `css` | Decorative years on the home screen and free CSS |
| `llistes`, `llista`, `diaria` | Suggested, default and daily challenge playlists |
| `objectiu`, `objectiuRapid`, `espera` | Cards or points to win and seconds between turns |
| `segonsCompte`, `vides`, `cancons` | Song countdown, lives and songs in solo mode |
| `compartir` | Message for sharing your result |
| `anys`, `videos` | Year corrections and music videos, by title |
| `autor`, `contacte` | Footer credit and email |
 
The `id` is the final number in the link of a **public** Deezer playlist.
 
### Where the years come from
Deezer often reports a reissue date. A GitHub Action therefore looks up the original year of every song in your playlists on MusicBrainz and saves it in `anys-llistes.js`. It runs when `config.js` changes, nightly or by hand, and only works out new songs. Songs it cannot find are skipped. For a pasted playlist the lookup happens during the game, which is slower. Anything you set in `anys` always wins. The database can contain mistakes.
 
GitHub may disable scheduled runs on forks and inactive repositories: re-enable them under **Actions**.
 
---
 
## Fitxers · Archivos · Files
| | Valencià · Castellano · English |
|---|---|
| `index.html` | Joc per equips · Juego por equipos · Team game |
| `solo.html` | Mode en solitari · Modo en solitario · Solo mode |
| `config.js` | Configuració · Configuración · Settings |
| `idiomes.js` | Traduccions · Traducciones · Translations |
| `peu.js` | Peu i personalització · Pie y personalización · Footer and settings loader |
| `anys.js` | Cerca de l'any · Búsqueda del año · Year lookup |
| `anys-llistes.js` | Anys calculats (automàtic) · Años calculados · Computed years |
| `genera-anys.mjs`, `.github/workflows/anys.yml` | Acció de GitHub · Acción de GitHub · GitHub Action |
| `logo.svg`, `logo.png` | Imatges · Imágenes · Images |
 
## Proves en local · Pruebas en local · Local testing
```
python3 -m http.server 8000
```
Mòbils: usa la IP de l'ordinador, no `localhost` · Móviles: usa la IP del ordenador · Phones: use your computer’s IP address.
 
## Serveis · Servicios · Services
[Deezer](https://developers.deezer.com) · [MusicBrainz](https://musicbrainz.org) · [PeerJS](https://peerjs.com) · YouTube. Reviseu les seues condicions · Revisad sus condiciones · Check their terms.
 
## Llicència · Licencia · License
© A. Gisbert · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Pots copiar-lo i adaptar-lo citant l'autor, sense ús comercial i compartint amb la mateixa llicència · Puedes copiarlo y adaptarlo citando al autor, sin uso comercial y compartiendo con la misma licencia · You may copy and adapt it with attribution, for non-commercial use, under the same licence.
 
