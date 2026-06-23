const BAR_COLORS = {
  default: "#888780",
  comparing: "#EF9F27",
  swapping: "#E24B4A",
  sorted: "#1D9E75",
};
let frames = [];
let frameIndex = 0;
let isPlaying = false;
let playTimer = null;
let currentArr = [38, 27, 43, 3, 9, 82, 10, 54, 17, 61];
function renderFrame(index) {
  if (!frames.length) return;
  const frame = frames[index];
  const svg = document.getElementById("sort-svg");
  const W = svg.clientWidth || 800;
  const H = svg.clientHeight || 320;
  const n = frame.array.length;
  const maxVal = Math.max(...frame.array) || 1;
  const barW = (W / n) * 0.78;
  const gap = (W / n) * 0.22;
  const existing = svg.querySelectorAll("rect.sort-bar");
  if (existing.length !== n) {
    svg.innerHTML = "";
    frame.array.forEach((val, i) => {
      const barH = Math.max(2, (val / maxVal) * (H - 40));
      const x = i * (barW + gap) + gap / 2;
      const rect = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "rect",
      );
      rect.setAttribute("class", "sort-bar");
      rect.setAttribute("x", x);
      rect.setAttribute("y", H - barH - 20);
      rect.setAttribute("width", barW);
      rect.setAttribute("height", barH);
      rect.setAttribute("rx", 3);
      rect.setAttribute(
        "fill",
        BAR_COLORS[frame.states[i]] || BAR_COLORS.default,
      );
      svg.appendChild(rect);
    });
  } else {
    const speed = getSpeed() / 1000;
    frame.array.forEach((val, i) => {
      const barH = Math.max(2, (val / maxVal) * (H - 40));
      const rect = existing[i];
      gsap.to(rect, {
        attr: { y: H - barH - 20, height: barH },
        fill: BAR_COLORS[frame.states[i]] || BAR_COLORS.default,
        duration: Math.min(speed * 0.6, 0.3),
        ease: "power1.out",
      });
    });
  }
  document.getElementById("cmp-count").textContent = frame.comparisons;
  document.getElementById("swap-count").textContent = frame.swaps;
  document.getElementById("frame-counter").textContent =
    `Frame ${index + 1} / ${frames.length}`;
}
function getSpeed() {
  const v = document.getElementById("speed").value; //1-10
  return Math.round(1200 / v); //ms per frame
}
function playNext() {
  if (frameIndex < frames.length - 1) {
    frameIndex++;
    renderFrame(frameIndex);
    playTimer = setTimeout(playNext, getSpeed());
  } else {
    isPlaying = false;
    document.getElementById("play-pause").textContent = "Play";
  }
}
function randomArray() {
  currentArr = Array.from(
    { length: 10 },
    () => Math.floor(Math.random() * 90) + 10,
  );

  document.getElementById("array-input").value = currentArr.join(",");

  runAlgorithm();
}
function togglePlay() {
  if (!frames.length) runAlgorithm();
  isPlaying = !isPlaying;
  document.getElementById("play-pause").textContent = isPlaying
    ? "Pause"
    : "Play";
  if (isPlaying) {
    if (frameIndex >= frames.length - 1) frameIndex = 0;
    playNext();
  } else {
    clearTimeout(playTimer);
  }
}
function stepForward() {
  clearTimeout(playTimer);
  isPlaying = false;
  document.getElementById("play-pause").textContent = "Play";
  if (frameIndex < frames.length - 1) {
    frameIndex++;
    renderFrame(frameIndex);
  }
}
function stepBack() {
  clearTimeout(playTimer);
  isPlaying = false;
  document.getElementById("play-pause").textContent = "Play";
  if (frameIndex > 0) {
    frameIndex--;
    renderFrame(frameIndex);
  }
}
function runAlgorithm() {
  clearTimeout(playTimer);
  isPlaying = false;
  document.getElementById("play-pause").textContent = "Play";
  const algo = document.getElementById("algo-select").value;
  frames = SORTERS[algo](currentArr);
  frameIndex = 0;
  renderFrame(0);
}
function setArray() {
  const raw = document.getElementById("array-input").value;
  const arr = raw
    .split(",")
    .map(Number)
    .filter((n) => !isNaN(n) && n > 0);
  if (arr.length < 2) {
    alert("Enter at least 2 positive numbers");
    return;
  }
  currentArr = arr;
  runAlgorithm();
}
document.getElementById("theme-toggle").addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.dataset.theme === "dark" ? "light" : "dark";
  html.dataset.theme = next;
  localStorage.setItem("theme", next);
  if (frames.length) renderFrame(frameIndex);
});
document.querySelectorAll("[data-section]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".section").forEach((s) => {
      s.classList.remove("active");
    });
    document.querySelectorAll("[data-section]").forEach((l) => {
      l.classList.remove("active");
    });
    document.getElementById(link.dataset.section).classList.add("active");
    link.classList.add("active");
  });
});
document.getElementById("play-pause").addEventListener("click", togglePlay);
document.getElementById("step-back").addEventListener("click", stepBack);
document.getElementById("step-fwd").addEventListener("click", stepForward);
document.getElementById("set-array").addEventListener("click", setArray);
document.getElementById("random-array").addEventListener("click", randomArray);
document.getElementById("algo-select").addEventListener("change", runAlgorithm);
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    togglePlay();
  }
  if (e.code === "ArrowRight") stepForward();
  if (e.code === "ArrowLeft") stepBack();
});
const saved = localStorage.getItem("theme");
if (saved) {
  document.documentElement.dataset.theme = saved;
}
window.addEventListener("load", () => {
  runAlgorithm();
});