# MSP Musician

Chord charts, Nashville numbers, set lists, click and stem tracks, a chord builder, a stem splitter and ear and rhythm training for the Duhaney Park Gospel Assembly band. It runs in any phone, tablet or laptop browser and keeps working with no internet once it has been opened.

## For the band

1. Open the GitHub Pages link on your phone.
2. Add it to your home screen:
   - **iPhone (Safari):** Share → Add to Home Screen
   - **Android (Chrome):** ⋮ → Add to Home screen (or Install app)
3. Open it once while you're online. After that it works offline, at church too.

Songs and set lists update by themselves whenever you open the app with internet.

The full manual is the **Guide** tab inside the app. When a feature changes, update the Guide (`#v-guide` in `index.html`) in the same pull request. The app carries a **Beta** label next to the logo and on the launch screen.

## Band library and My charts

The song list has two sections:

- **Band library**: the songs and set lists in `library.json` in this repo. They update by themselves when someone opens the app online. Nobody can change them in the app.
- **My charts**: anything a musician imports, pastes or creates, saved on their own device.

Tapping **Edit a copy** on a band song makes the musician's own copy under My charts. The band's version stays as it is and keeps updating. Changing the key on a band song (**Make … my key**) is saved for that person only, without making a copy. Band set lists work the same way: **Make my copy** to change one.

## Building a set list from a list you already have

**Set lists → Build from a list** takes pasted text, a text or CSV file, a PDF, a photo or a screenshot. It matches each line to a song, picks up keys and the date, and shows everything to check first. Songs that aren't in the library are saved as title-only songs. Segment titles such as "Offering:" become notes on the songs under them. Everything is read on the device. MSP Vocalist has the same reader code in its `index.html`, so change it in both.

## For MSP: updating the band library

1. Make your changes in the app: import songs (they go to My charts), or **Edit a copy** of band songs. To set the key the band plays a song in, use the **Band plays it in** field in the editor.
2. Tap **Back up / publish** (bottom of the song list) → **Publish band library** → **Download library.json**. It merges your copies into the band versions (same songs, no duplicates) and adds your new charts.
3. In this repo on GitHub, replace `library.json` with the new file and commit.
4. Everyone's app picks it up the next time they open it online.

Each musician can use **Back up / publish → My charts backup** to save their own charts, and **Restore / import** to bring them back on another device.

## Click and stem tracks (your own device only)

Tap **Tracks** on any song to add your click, guide and stems (MP3, M4A or WAV). They're stored on that device only. They're never uploaded and aren't in `library.json` or backups.

- Play / Pause, Stop, a timeline to scrub, and volume, mute and solo per track.
- **Markers:** play to a spot, pick a section name, **Mark here**. Tap a marker (or the song's roadmap button) to jump there; tick **Loop section** to repeat the section you're in.
- **Outputs:** in Chrome or Edge on a Mac or Windows laptop, tap **Find interfaces**, then pick your interface under **Output**. If it has 4 or more outputs, each track can go to Out 1–2, Out 3–4, or Out 1, 2, 3 or 4 on its own. Use **Test outputs** to hear a tone on each one in turn. With 2 outputs, use Left / Right (for example click left, music right). Safari and Firefox play through whatever output is chosen in the system's sound settings.
- Use the same start point for every file (export stems from the top of the song), and prefer MP3/M4A over WAV to save space. A laptop handles full multitracks; on phones keep it to a click and a few stems.
- Keep your original files: if the browser ever clears its storage, add them again.

## Stems and Train

- **Stems** splits a recording into vocals, drums, bass and everything else on the device, after a one-time download of about 200 MB from `stems/`. It's for personal, non-commercial practice only.
- **Train** has ear and theory drills (intervals, chord qualities, numbers, chord spelling) and rhythm drills (polyrhythms, subdivisions, syncopation, click drop-out, time signatures). Best scores are saved on the device.

## Problem reports

**Report a problem** sends to MSP through a Google Apps Script. The script is `apps-script/Code.gs`, and its web address is `reportUrl` in `contact.json`. With no `reportUrl`, the app opens an email to `suggestEmail` instead. After changing the script, deploy a new version in Google for it to take effect.

## Updating the app itself

When `index.html` changes, also change `VERSION` at the top of `sw.js` (for example `musician-v2`). That tells phones to download the new version instead of using the saved one.

## Turning on GitHub Pages

Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder: `/ (root)` (or `/docs` if the app lives there) → **Save**. GitHub shows the link after a minute.

## What's inside

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `library.json` | The band's songs and set lists |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and home-screen icon |
| `lib/` | PDF reader (pdf.js, Apache 2.0) and scan reader (Tesseract.js, Apache 2.0), kept here so imports work offline |
| `ocr/` | English data for the scan reader |
| `stems/` | Stem splitter engine (also used by MSP Vocalist) |
| `contact.json` | MSP's email, the problem report address and the donation links |
| `apps-script/` | Google script that emails problem reports to MSP |
| `brand/` | Logos and the link preview image |

**Note:** if this repo is public, anyone with the link can read `library.json`. That's fine for public-domain hymns. For copyrighted songs, make the repo private. GitHub Pages on a private repo needs a paid GitHub plan; the other option is to keep those songs off GitHub and share them by sending people a library backup file.
