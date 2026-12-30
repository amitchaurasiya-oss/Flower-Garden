# 🌸 Her Garden: "she loves flowers… so I coded her a garden that never wilts"

A 20-second 3D reel made **entirely with code**: React + Three.js (React Three Fiber).

- The camera spirals down from the sky into a valley of flowers.
- Golden hour turns into sunset, then a blue night with stars and a rising moon.
- 950 real flowers (rose, peony, tulip, ranunculus, marigold, lotus, lavender, mogra) each turn into a **glowing night twin**.
- 200,000 blades of grass grow in tufts.
- At the end the **fireflies fly in and write "for you"** in the air, with little glowing hearts.

Made by **[@arpita_techai](https://instagram.com/arpita_techai)**

## Guestbook and Vercel deployment

Visitors enter a name before the interactive garden or reel opens. Cloud Firestore stores one
guestbook document per visitor browser session in `gardenVisitors`, with the submitted
`username` and a server-generated `createdAt`. Guestbook clients can only create entries.
Project admins can view them under **Firestore Database → Data → gardenVisitors**.

1. In Firebase, select the Cloud Firestore database with ID `default` and enable **Anonymous**
   under **Authentication → Sign-in method**. If the database already has Firestore rules, merge
   the `gardenVisitors` match from [firestore.rules](firestore.rules) into the existing rules
   and make sure any broader rules grant no additional access to this collection. For a
   dedicated project, publish the supplied file from this folder with
   `firebase deploy --only firestore:rules --project YOUR_PROJECT_ID`.
2. For local development, add the following web app settings to `.env.local`. Use the same
   variable names in **Vercel → Project Settings → Environment Variables** for each target
   environment. Rebuild after changing these values.

   ```dotenv
   VITE_FIREBASE_API_KEY=your_web_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_APP_ID=your_web_app_id
   VITE_FIREBASE_DATABASE_ID=default
   ```

   If you switch to a different database, use its exact ID in both the environment variable
   and `firebase.json`. Firebase's built-in database uses the ID `(default)`.

3. In Vercel, import this repository and set **Root Directory** to
   `her-garden`, **Framework Preset** to **Vite**, **Build Command** to `npm run build`, and
   **Output Directory** to `dist`.
4. Open the preview URL, submit a test name, and confirm the entry in Firestore before
   sharing the production URL.

The optional `build:single` and local `?render` export workflows open the garden directly.
Use the standard Vite build for the Vercel guestbook.

## Run it (VS Code)
You need **Node.js 20+** (https://nodejs.org).

```bash
cd her-garden
npm install
npm run dev
```

Then open one of these in Chrome:

| Link | What you see |
|---|---|
| http://localhost:5173/?reel&code | the reel exactly as posted: garden on top, code typing below |
| http://localhost:5173/?reel | the reel full screen, no code editor |
| http://localhost:5173/ | the interactive garden: scroll to walk, click a flower |

The reel plays by itself and loops every 20 seconds.
Add `&q=medium` or `&q=low` to the link if your laptop is slow, for example `http://localhost:5173/?reel&code&q=medium`.

## Make it yours ✏️
| What to change | Where |
|---|---|
| The words the fireflies write | `src/night/FireflyHearts.jsx`, `text = 'for you'` (try her name!) |
| The POV text at the start | `src/night/Reel.jsx`, `ReelOverlay` |
| Day/night timing, colours | `src/night/tod.js` (`todAt`) |
| The camera move (spiral, orbits) | `src/night/Reel.jsx`, `camPose` |
| The code that types under the video | `src/night/CodeEditor.jsx`, `SNIPS` |
| The flowers | `public/night/daynight-atlas.webp` (each flower has a day image and night twin). The editable PNG source is alongside it. |

## Export it as an MP4 (optional)
Keep `npm run dev` running, then in a second terminal:
```bash
pip install playwright imageio-ffmpeg
playwright install chromium
python render.py
```
You get `her_garden_reel.mp4` (1080×1920, 30 fps).

## Files
- `src/night/`: the reel
  - `Reel.jsx`: camera, timeline and titles
  - `tod.js`: time of day
  - `DayNightFlowers.jsx`: the day flowers and their night twins
  - `RealGrass.jsx`: the grass
  - `FireflyHearts.jsx`: the fireflies, hearts and "for you"
  - `NightGrade.jsx`: the moonlight colour grade
  - `CodeEditor.jsx`: the typing code
- `src/world/`, `src/garden/`: the valley (terrain, sky, sprites, photo flowers)
