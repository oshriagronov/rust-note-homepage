document.querySelector("#copyright-year").textContent = new Date().getFullYear();

const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const screenFrame = document.querySelector(".screen");
const poster = screenFrame.querySelector("img");
const toggle = document.querySelector(".toggle-play");
const demos = [...document.querySelectorAll("[data-demo]")];
// Chapter boundaries match the 6s / 4s / 4s edit of the simulator recording.
const chapters = [
  { start: 0, alt: poster.alt },
  { start: 6, alt: "The area formula moved to the top right of the triangle lesson" },
  { start: 10, alt: "A laser trail circling the dashed height of the triangle" },
];
const video = screenFrame.querySelector("video");
let current = 0;
let inView = false;
let paused = !motion.matches;

function showChapter(index) {
  current = index;
  demos.forEach((button, i) => {
    button.setAttribute("aria-pressed", i === index);
    button.style.removeProperty("--progress");
  });
  poster.alt = chapters[index].alt;
  poster.src = "assets/" + demos[index].dataset.demo + ".webp";
}

function showStill() {
  paused = true;
  video.classList.remove("visible");
  updatePlayback();
}

// The local static server has no byte-range support. A single buffered URL
// makes the short recording seekable there too, even on the first click.
let recording;
async function playRecording() {
  if (!video.src) {
    recording ??= fetch(video.dataset.src).then(async response => {
      if (!response.ok) throw new Error("Demo unavailable");
      return URL.createObjectURL(await response.blob());
    }).catch(() => video.dataset.src);
    const source = await recording;
    if (!video.src) video.src = source;
  }
  if (!paused && inView && !document.hidden) await video.play();
}

function updatePlayback() {
  toggle.querySelector("span").textContent = paused ? "Play" : "Pause";
  toggle.querySelector("path").setAttribute("d", paused ? "M7 4l12 8-12 8Z" : "M8 5v14M16 5v14");
  if (paused || !inView || document.hidden) {
    video.pause();
    return;
  }
  playRecording().catch(error => {
    if (error.name !== "AbortError") showStill();
  });
}

function playChapter(index) {
  showChapter(index);
  paused = false;
  if (video.readyState) video.currentTime = chapters[index].start;
  updatePlayback();
}

video.addEventListener("loadedmetadata", () => {
  video.currentTime = chapters[current].start;
});
video.addEventListener("playing", () => video.classList.add("visible"));
video.addEventListener("timeupdate", () => {
  if (video.paused || video.seeking || !video.duration) return;
  const time = video.currentTime;
  const end = chapters[current + 1]?.start ?? video.duration;
  if (!motion.matches && time >= end) {
    showStill();
    return;
  }
  if (time >= end || time < chapters[current].start) {
    showChapter(chapters.findLastIndex(chapter => time >= chapter.start));
  }
  const start = chapters[current].start;
  const length = (chapters[current + 1]?.start ?? video.duration) - start;
  demos[current].style.setProperty("--progress", (time - start) / length);
});
video.addEventListener("ended", showStill);

demos.forEach((button, index) => {
  button.disabled = false;
  button.addEventListener("click", () => {
    if (motion.matches) playChapter(index);
    else {
      showChapter(index);
      showStill();
    }
  });
});
document.querySelector(".playback").hidden = false;
toggle.addEventListener("click", () => {
  if (!video.classList.contains("visible")) playChapter(current);
  else {
    paused = !paused;
    updatePlayback();
  }
});
document.querySelector(".replay").addEventListener("click", () => playChapter(current));
function setMotion() {
  video.loop = motion.matches;
  if (motion.matches) playChapter(current);
  else showStill();
}
motion.addEventListener("change", setMotion);
setMotion();
document.addEventListener("visibilitychange", updatePlayback);

new IntersectionObserver((entries) => {
  inView = entries[entries.length - 1].intersectionRatio >= 0.4;
  updatePlayback();
}, { threshold: 0.4 }).observe(screenFrame);

const tables = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    tables.unobserve(entry.target);
    entry.target.classList.add("in-view");
  }
}, { threshold: 0.55 });
document.querySelectorAll(".comparisons table").forEach(table => tables.observe(table));

// Mark the section crossing the upper third of the viewport, including on deep links.
const sectionLinks = [...document.querySelectorAll('nav a[href^="#"]')].map(link => ({
  link,
  section: document.querySelector(link.hash),
}));
let activeLink;
let pendingFrame;
function updateNavigation() {
  pendingFrame = null;
  // On tall screens the final section may never reach the marker.
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const marker = atEnd ? window.innerHeight : Math.max(110, window.innerHeight / 3);
  let next;
  for (const { section, link } of sectionLinks) {
    if (section.getBoundingClientRect().top > marker) break;
    next = link;
  }
  if (activeLink === next) return;
  activeLink?.removeAttribute("aria-current");
  next?.setAttribute("aria-current", "location");
  activeLink = next;
}
function scheduleNavigation() {
  pendingFrame ??= requestAnimationFrame(updateNavigation);
}
window.addEventListener("scroll", scheduleNavigation, { passive: true });
window.addEventListener("resize", scheduleNavigation);
updateNavigation();
