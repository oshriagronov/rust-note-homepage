# Rust Note homepage

The static homepage for [Rust Note](https://github.com/oshriagronov/rust-note), a free, offline handwriting notebook for iPad and Android tablets.

## Preview locally

From the repository root, run

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [localhost:8080](http://localhost:8080). No build step or package installation is required.

## Downloads

- **iPad** — Follow the [SideStore setup guide](https://docs.sidestore.io/docs/installation/prerequisites) first. Then tap **Add to SideStore** on the homepage to open Rust Note’s latest source in SideStore.
- **Android** — **Download APK** links to the APK from the latest Rust Note release. If JavaScript is disabled or the GitHub API is unavailable, the button opens the [latest release page](https://github.com/oshriagronov/rust-note/releases/latest). Choose the APK under Assets.

## Maintenance

Edit the page in `index.html`, the responsive styles in `style.css`, the interactive demos in `tour.js`, and the GitHub release lookup in `release.js`. Serve these files and `assets/` together on any static host.

The feature tour plays in the order of the `data-demo` buttons. Each name maps to a WebP still in `assets/`. The three chapters share one silent recording, `assets/triangles.mp4`. Keep the start times in `tour.js` aligned with the edit and use the same 1180 × 768 aspect ratio for all four files. Check that the tour pauses offscreen, advances after manual selection, and waits for Play when reduced motion is enabled.

The Rust Note icon comes from the app repository. The editor, library and demo frames were captured in the iPad simulator with sample notebooks. The SideStore icon comes from [SideStore](https://sidestore.io/). The [DM Sans](assets/DM-Sans-LICENSE.txt) and [Caveat](assets/Caveat-LICENSE.txt) font licenses are included in `assets/`.
