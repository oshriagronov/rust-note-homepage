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

const appleToggle = document.querySelector(".apple-toggle");
const apple = document.querySelector('input[value="apple"]');
appleToggle.hidden = false;

function selectIpa(enabled) {
  document.querySelector(".ipa").hidden = !enabled;
  document.querySelector(".sidestore").hidden = enabled;
  document.querySelector("#ipa-guide").hidden = !enabled;
  document.querySelector("#ipad-guide").hidden = enabled;
  appleToggle.setAttribute("aria-pressed", String(enabled));
  appleToggle.title = enabled ? "Switch to SideStore" : "Switch to Download IPA";
}

selectIpa(false);
appleToggle.addEventListener("click", () => {
  selectIpa(appleToggle.getAttribute("aria-pressed") !== "true");
});

for (const link of ipadFaq.querySelectorAll("[data-install]")) {
  link.addEventListener("click", () => {
    apple.checked = true;
    selectIpa(link.dataset.install === "ipa");
  });
}

// Both static links point to the latest release if the API is unavailable.
async function resolveDownloads() {
  const response = await fetch(
    "https://api.github.com/repos/oshriagronov/rust-note/releases/latest",
  );
  if (!response.ok) return;
  const { assets } = await response.json();
  for (const extension of ["apk", "ipa"]) {
    const link = document.querySelector(`.${extension}`);
    const asset = assets.find(({ name }) => name.endsWith(`.${extension}`));
    const url = asset?.browser_download_url;
    if (url?.startsWith(link.href.replace(/latest$/, "download/"))) {
      link.href = url;
    }
  }
}
resolveDownloads().catch(() => {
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
