if (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
  document.querySelector('input[value="apple"]').checked = true;
}

const ipadFaq = document.querySelector("#install-ipad");
function openIpadFaq() {
  ipadFaq.open = true;
}

document.querySelector("#ipad-guide a").addEventListener("click", openIpadFaq);
if (location.hash === "#install-ipad") openIpadFaq();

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

async function showGitHubStars() {
  const response = await fetch("https://api.github.com/repos/oshriagronov/rust-note");
  if (!response.ok) return;
  const { stargazers_count: stars } = await response.json();
  if (!Number.isSafeInteger(stars) || stars < 0) return;

  const link = document.querySelector(".github");
  const count = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(stars);
  const label = link.querySelector(".github-count");
  label.textContent = count;
  label.hidden = false;
  link.querySelector(".github-stars").hidden = false;
  link.setAttribute("aria-label", `Rust Note on GitHub, ${stars} ${stars === 1 ? "star" : "stars"}`);
}

showGitHubStars().catch(() => {
  /* Keep the icon-only link when offline. */
});
