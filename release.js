// The static link remains usable if GitHub rate-limits the API or JS is disabled.
async function resolveApk() {
  const link = document.querySelector(".apk");
  const response = await fetch(
    "https://api.github.com/repos/oshriagronov/rust-note/releases/latest",
  );
  if (!response.ok) return;
  const { assets } = await response.json();
  const apk = assets.find((asset) => asset.name.endsWith(".apk"));
  if (
    apk?.browser_download_url.startsWith(
      link.href.replace(/latest$/, "download/"),
    )
  ) {
    link.href = apk.browser_download_url;
  }
}
resolveApk().catch(() => {
  /* Keep the release page fallback. */
});
