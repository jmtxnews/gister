# 🎵 Quin any sona?

**[Demo](https://jmtxnews.github.io/gitster/)** · [Valencià](#valencià) · [Castellano](#castellano) · [English](#english)

## Valencià

Joc web per a endevinar l'any de les cançons, amb tele com a tauler i mòbils com a comandament. És HTML i JavaScript, sense servidor ni compilació, i pots fer-te'l teu en pocs minuts.

### Fes la teua còpia
1. Fes un **Fork** d'este repositori.
2. En **Settings → Pages**, tria *Deploy from a branch*, branca `main`, carpeta `/ (root)`.
3. Obri `https://EL-TEU-USUARI.github.io/NOM-DEL-REPOSITORI/`.

### Personalitza'l
Quasi tot es canvia en `config.js`, des del mateix GitHub:

```js
titol: "Quin any sona?",
llistes: [
  { nom: "Hitster Rock", id: "14942764043" },
],
objectiu: 10,
anys: { "Take On Me": 1984 },
```

També hi ha `subtitol`, `peu`, `logo`, `favicon`, `colors`, `fonts` (de Google Fonts), `idioma`, `llista` i `videos`. L'`id` d'una llista és el número final del seu enllaç de Deezer, i la llista ha de ser pública. Els textos poden ser únics o per idioma: `{ ca: "…", es: "…", en: "…" }`.

### Estructura
| Fitxer | Què conté |
|---|---|
| `index.html` | Joc, estils i connexió amb els mòbils |
| `config.js` | La teua configuració |
| `idiomes.js` | Traduccions al castellà i l'anglés |
| `logo.svg, favicon.svg` | Imatges |

### Prova'l en local
Des de la carpeta del projecte. Per a connectar mòbils, obri la web amb la IP de l'ordinador, no amb `localhost`:

```
python3 -m http.server 8000
```

### Cal saber
Necessita internet: usa l'API de Deezer (fragments de 30 segons), PeerJS per a connectar els mòbils, i YouTube per als videoclips. Comprova les condicions d'estos serveis abans de fer-ne un ús públic. L'any que dona Deezer pot ser el d'una reedició: corregix-lo en `anys`.

---

## Castellano

Juego web para adivinar el año de las canciones, con la tele como tablero y los móviles como mando. Es HTML y JavaScript, sin servidor ni compilación, y puedes hacerlo tuyo en pocos minutos.

### Crea tu copia
1. Haz un **Fork** de este repositorio.
2. En **Settings → Pages**, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. Abre `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

### Personalízalo
Casi todo se cambia en `config.js`, desde el propio GitHub:

```js
titol: "Quin any sona?",
llistes: [
  { nom: "Hitster Rock", id: "14942764043" },
],
objectiu: 10,
anys: { "Take On Me": 1984 },
```

También están `subtitol`, `peu`, `logo`, `favicon`, `colors`, `fonts` (de Google Fonts), `idioma`, `llista` y `videos`. El `id` de una lista es el número final de su enlace de Deezer, y la lista debe ser pública. Los textos pueden ser únicos o por idioma: `{ ca: "…", es: "…", en: "…" }`.

### Estructura
| Archivo | Qué contiene |
|---|---|
| `index.html` | Juego, estilos y conexión con los móviles |
| `config.js` | Tu configuración |
| `idiomes.js` | Traducciones al castellano y al inglés |
| `logo.svg, favicon.svg` | Imágenes |

### Pruébalo en local
Desde la carpeta del proyecto. Para conectar móviles, abre la web con la IP del ordenador, no con `localhost`:

```
python3 -m http.server 8000
```

### Conviene saber
Necesita internet: usa la API de Deezer (fragmentos de 30 segundos), PeerJS para conectar los móviles y YouTube para los videoclips. Revisa las condiciones de estos servicios antes de darle un uso público. El año que da Deezer puede ser el de una reedición: corrígelo en `anys`.

---

## English

A web game about guessing the release year of songs, with the TV as the board and phones as controllers. Plain HTML and JavaScript, no server or build step, so you can make it your own in a few minutes.

### Make your copy
1. **Fork** this repository.
2. In **Settings → Pages**, choose *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Open `https://YOUR-USER.github.io/REPOSITORY-NAME/`.

### Customise it
Almost everything is changed in `config.js`, right on GitHub:

```js
titol: "Quin any sona?",
llistes: [
  { nom: "Hitster Rock", id: "14942764043" },
],
objectiu: 10,
anys: { "Take On Me": 1984 },
```

There are also `subtitol` (subtitle), `peu` (footer), `logo`, `favicon`, `colors`, `fonts` (Google Fonts), `idioma` (default language), `llista` (default playlist) and `videos`. A playlist `id` is the final number in its Deezer link, and the playlist must be public. Texts can be a single string or one per language: `{ ca: "…", es: "…", en: "…" }`.

### Structure
| File | What it holds |
|---|---|
| `index.html` | Game, styles and phone connection |
| `config.js` | Your settings |
| `idiomes.js` | Spanish and English translations |
| `logo.svg, favicon.svg` | Images |

### Run it locally
From the project folder. To connect phones, open the page using your computer’s IP address, not `localhost`:

```
python3 -m http.server 8000
```

### Good to know
It needs internet access: it uses the Deezer API (30-second previews), PeerJS to connect phones and YouTube for music videos. Check the terms of those services before using it publicly. Deezer may report a reissue year: fix it under `anys`.
