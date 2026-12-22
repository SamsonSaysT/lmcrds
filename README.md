<div align="center">

<p>
<a href="https://lemoncoords.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="readme/hero-dark.png">
    <img src="readme/hero-light.png" alt="Lemoncoords. Drop a pin. Send one link." width="100%">
  </picture>
</a>
</p>

<p>
<a href="https://lemoncoords.com"><img src="https://img.shields.io/badge/open_it-lemoncoords.com-F4CE3E?style=for-the-badge&labelColor=23241B" alt="Open lemoncoords.com"></a>
<img src="https://img.shields.io/badge/app-one_html_file-F4CE3E?style=for-the-badge&labelColor=23241B" alt="The app is one HTML file">
<img src="https://img.shields.io/badge/build_step-none-F4CE3E?style=for-the-badge&labelColor=23241B" alt="No build step">
<img src="https://img.shields.io/badge/account-nope-F4CE3E?style=for-the-badge&labelColor=23241B" alt="No account">
</p>

**[Try it](https://lemoncoords.com)** &nbsp;·&nbsp;
**[What it does](#what-it-does)** &nbsp;·&nbsp;
**[How it fits in a link](#how-a-whole-trip-fits-in-a-link)** &nbsp;·&nbsp;
**[Run it](#run-it-yourself)** &nbsp;·&nbsp;
**[FAQ](#faq)**

</div>

<br>

## "where are you"

"by the thing."

"what thing."

Lemoncoords ends that conversation. Drop a pin, name it, send the link. Whoever opens it gets the exact spot on a map, the address, the coordinates, and a button for whichever maps app they already use.

Got more than one stop? Put up to 32 in the same link, in order, with notes and icons. Works great for road trips, trailheads, job sites, and the one good entrance to the venue.

Nobody has to install anything or sign up, including you.

<br>

<div align="center">
  <a href="https://lemoncoords.com"><img src="readme/demo.gif" alt="Searching for Comerica Park, opening the pin and copying the link" width="280"></a>
  <br><br>
  <sub>Search, tap, send. That was the whole tutorial.</sub>
</div>

## What it does

<table>
  <tr><td><b>Finds the place</b></td><td>Addresses, businesses, trailheads, or just "coffee near me". Closest good match first.</td></tr>
  <tr><td><b>Reads anything you paste</b></td><td>Decimal coordinates, degrees and minutes, Plus Codes, Google and Apple Maps links.</td></tr>
  <tr><td><b>Opens anywhere</b></td><td>Google Maps, Apple Maps, Waze, Gaia GPS, and onX (Hunt, Offroad, Backcountry).</td></tr>
  <tr><td><b>Shows the good maps</b></td><td>Satellite, a clean drawn map, roads and trails, land ownership.</td></tr>
  <tr><td><b>Leaves when you do</b></td><td>Export to GPX, KML, PDF, image, text, CSV, GeoJSON, or a <code>.lemon</code> file you can load back in.</td></tr>
  <tr><td><b>Goes on your home screen</b></td><td>Add it like an app. A link you open with no signal still has the stops, notes and coordinates.</td></tr>
</table>

<br>

<div align="center">
  <img src="readme/shot-full.png" alt="Fullscreen map in dark mode with a three stop route" width="30%">
  &nbsp;
  <img src="readme/shot-list.png" alt="The trip list with three stops" width="30%">
  &nbsp;
  <img src="readme/shot-lock.png" alt="A private trip asking for its lemon password" width="30%">
  <br><br>
  <sub>The route &nbsp;·&nbsp; the stops &nbsp;·&nbsp; the ones that are nobody's business</sub>
</div>

## Links people actually tap

Every link works at full length. If you want a nice one, squeeze it: pick a name and it becomes `go.lemoncoords.com/up-north-weekend`. The preview in your group chat is drawn for that trip, with its name and the real shape of the route.

<div align="center">
  <img src="readme/link-previews.png" alt="Two link previews: Up North Weekend with three pins, and Dads 60th with a padlock" width="92%">
</div>

<br>

- **Set how long it lasts.** A day, a week, a month, or forever. When time's up the link and its trip are deleted and the name goes back in the bowl.
- **Change it later.** Add an edit password and update the stops without sending a new link.
- **Lock it.** Add a lemon password and the stops are encrypted in your browser before they go anywhere. There is no reset. Lose the password, lose the trip. The link's name still shows in the preview, so maybe don't call it `surprise-party-for-karen`.

## How a whole trip fits in a link

This is three stops up north, with names, icons and coordinates. All of it:

> `https://lemoncoords.com/#TguCjHwcSUi7CrLcG_ui9BPsWy1ivbZcqI_wyBUkmQP0hUFQjCQwZ_EVOFA_DMJNCHfxTUCUhQPwhQQyA7AE`

109 characters. [Go ahead, open it.](https://lemoncoords.com/#TguCjHwcSUi7CrLcG_ui9BPsWy1ivbZcqI_wyBUkmQP0hUFQjCQwZ_EVOFA_DMJNCHfxTUCUhQPwhQQyA7AE)

The trip is packed down to raw bits and written into the link itself:

- The first stop gets full coordinates. Each one after it only stores how far it moved, so nearby stops cost almost nothing.
- Letters are squeezed to 6 bits instead of 8.
- One timestamp covers the whole trip.

Everything after the `#` stays in the browser. It never gets sent to the server, so a full-length link has no copy sitting in a database. Short links do have to be stored, because that's what a short link is.

## Small print worth reading

- The lemon on the share screen is tonight's actual moon phase.
- Every pin gets a line about being lost. You and whoever you send it to see the same one that day.
- Unlock a shared trip and you get 24 minutes to edit. There's a reason. Watch what happens when you get the password right.
- Trails are yellow on satellite and green on the drawn map, because yellow on cream is a prank.

## Run it yourself

The whole app is `index.html`. There's nothing to install and nothing to build.

```bash
git clone https://github.com/SamsonSaysT/lmcrds.git
cd lmcrds
python3 -m http.server 8000
```

Open `http://localhost:8000` and it works, with one exception: short links only answer to the real site. To turn that part off in your copy, set `SHORTENER` to `""` in `index.html`.

<details>
<summary><b>What's in the box</b></summary>

<br>

| File | Job |
| :-- | :-- |
| `index.html` | The app. Markup, styles, script, lemons. |
| `service-worker.js` | Keeps the app opening when you have no signal. |
| `manifest.webmanifest` | Lets phones install it. |
| `icons/` | Home screen icons and the default link preview. |
| `readme/` | The pictures on this page. |
| `CNAME` | Points GitHub Pages at lemoncoords.com. |

Short links run on a small Cloudflare Worker with a D1 database, which lives outside this repo.

</details>

## FAQ

<details>
<summary><b>Do I need an account?</b></summary>
<br>
No. There isn't one to make.
</details>

<details>
<summary><b>Do pins expire?</b></summary>
<br>
Full-length links don't, since the pin is the link. Short links last as long as you told them to.
</details>

<details>
<summary><b>Does it work with no signal?</b></summary>
<br>
Open it once first. After that the app loads offline and any link you open still shows its stops, notes and coordinates. Map pictures and search need a connection.
</details>

<details>
<summary><b>Can I just send a Google Maps link?</b></summary>
<br>
You can. Then your friend with an iPhone opens it in a browser, gets asked to download an app, and calls you.
</details>

<details>
<summary><b>Why lemons?</b></summary>
<br>
Have you tried following directions to a lime?
</details>

## Thanks to

Maps by [OpenFreeMap](https://openfreemap.org), [OpenMapTiles](https://openmaptiles.org) and [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Satellite by [Esri](https://www.esri.com). Search by [Photon](https://photon.komoot.io), [Nominatim](https://nominatim.org) and [Overpass](https://overpass-api.de). U.S. addresses by the [Census Bureau](https://geocoding.geo.census.gov). Drawn with [Leaflet](https://leafletjs.com) and [MapLibre](https://maplibre.org).

<br>

<div align="center">

**[lemoncoords.com](https://lemoncoords.com)**

<sub>Made with 🍋 for people who are lost.</sub>

</div>
