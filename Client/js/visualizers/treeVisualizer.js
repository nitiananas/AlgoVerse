const NODE_COLORS = {
  default: "#888780",
  comparing: "#EF9F27",
  visiting: "#534AB7",
  inserted: "#1D9E75",
  found: "#1D9E75",
  deleting: "#E24B4A",
  notfound: "#E24B4A",
  duplicate: "#EF9F27",
};
let treeFrames = [];
let treeFrameIdx = 0;
let treeIsPlaying = false;
let treeTimer = null;
function renderTree(highlightValues = [], actionType = "default") {
  const svg = document.getElementById("tree-svg");
  const W = svg.getBoundingClientRect().width || 800;
  const H = parseInt(svg.getAttribute("height")) || 420;
  svg.innerHTML = "";
  if (!bst.root) {
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", W / 2);
    text.setAttribute("y", H / 2);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("fill", "var(--text2)");
    text.setAttribute("font-size", "14");
    text.textContent = "Tree is empty — insert a value above";
    svg.appendChild(text);
    return;
  }
  const layout = bst.getLayout(W, H);
  const map = {};
  layout.forEach((n) => (map[n.value] = n));
  // i draw edge first such that they can go behind the nodes
  layout.forEach((n) => {
    if (n.parentValue === null) return;
    const parent = map[n.parentValue];
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", parent.x);
    line.setAttribute("y1", parent.y);
    line.setAttribute("x2", n.x);
    line.setAttribute("y2", n.y);
    line.setAttribute("stroke", "var(--border)");
    line.setAttribute("stroke-width", "2");
    svg.appendChild(line);
  });
  layout.forEach((n) => {
    const isHighlighted = highlightValues.includes(n.value);
    let color;
    if (isHighlighted) {
      color = NODE_COLORS[actionType] || NODE_COLORS.comparing;
    } else {
      color = NODE_COLORS.default;
    }
    const circle = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle",
    );
    circle.setAttribute("cx", n.x);
    circle.setAttribute("cy", n.y);
    circle.setAttribute("r", 22);
    circle.setAttribute("fill", color);
    circle.setAttribute("id", `node-${n.value}`);
    circle.style.cursor = "pointer";
    circle.addEventListener("click", () => {
      document.getElementById("bst-input").value = n.value;
    });
    svg.appendChild(circle);
    // value label
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", n.x);
    text.setAttribute("y", n.y + 5);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("fill", "#ffffff");
    text.setAttribute("font-size", "13");
    text.setAttribute("font-weight", "500");
    text.textContent = n.value;
    svg.appendChild(text);
  });
}
function renderTreeFrame(index) {
  if (!treeFrames.length) return;
  const frame = treeFrames[index];
  renderTree(frame.highlightValues, frame.action);
  frame.highlightValues.forEach((val) => {
    const el = document.getElementById(`node-${val}`);
    if (!el) return;
    gsap.fromTo(
      el,
      { attr: { r: 22 } },
      {
        attr: { r: 27 },
        duration: 0.15,
        yoyo: true,
        repeat: 1,
        ease: "power2.out",
      },
    );
  });
  document.getElementById("traversal-result").textContent =
    frame.message || " ";
  document.getElementById("tree-frame-counter").textContent =
    `Frame ${index + 1} / ${treeFrames.length}`;
}
//playback controls
function getTreeSpeed() {
  return Math.round(1200 / document.getElementById("tree-speed").value);
}
function treePlayNext() {
  if (treeFrameIdx < treeFrames.length - 1) {
    treeFrameIdx++;
    renderTreeFrame(treeFrameIdx);
    treeTimer = setTimeout(treePlayNext, getTreeSpeed());
  } else {
    treeIsPlaying = false;
    document.getElementById("tree-play").textContent = "Play";
    renderTree(); // final state — all default colors
    document.getElementById("traversal-result").textContent =
      treeFrames[treeFrames.length - 1]?.message || "";
  }
}
function treeTogglePlay() {
  treeIsPlaying = !treeIsPlaying;
  document.getElementById("tree-play").textContent = treeIsPlaying
    ? "Pause"
    : "Play";
  if (treeIsPlaying) {
    if (treeFrameIdx >= treeFrames.length - 1) treeFrameIdx = 0;
    if (treeFrames.length) {
      renderTreeFrame(treeFrameIdx);
      if (treeFrameIdx < treeFrames.length - 1) {
        treeTimer = setTimeout(treePlayNext, getTreeSpeed());
      } else {
        treeIsPlaying = false;
        document.getElementById("tree-play").textContent = "Play";
      }
    }
  } else {
    clearTimeout(treeTimer);
  }
}
function treeStepFwd() {
  clearTimeout(treeTimer);
  treeIsPlaying = false;
  document.getElementById("tree-play").textContent = "Play";
  if (treeFrameIdx < treeFrames.length - 1) {
    treeFrameIdx++;
    renderTreeFrame(treeFrameIdx);
  }
}

function treeStepBack() {
  clearTimeout(treeTimer);
  treeIsPlaying = false;
  document.getElementById("tree-play").textContent = "Play";
  if (treeFrameIdx > 0) {
    treeFrameIdx--;
    renderTreeFrame(treeFrameIdx);
  }
}
// operations
function getValue() {
  const v = parseInt(document.getElementById("bst-input").value);
  if (isNaN(v)) {
    alert("Enter a valid number");
    return null;
  }
  return v;
}
function doInsert() {
  const v = getValue();
  if (v === null) return;
  clearTimeout(treeTimer);
  treeIsPlaying = false;
  document.getElementById("tree-play").textContent = "Play";
  treeFrames = bst.insert(v);
  treeFrameIdx = 0;
  treeTogglePlay();
  document.getElementById("bst-input").value = "";
}
function doDelete() {
  const v = getValue();
  if (v === null) return;
  clearTimeout(treeTimer);
  treeIsPlaying = false;
  document.getElementById("tree-play").textContent = "Play";
  treeFrames = bst.delete(v);
  treeFrameIdx = 0;
  treeTogglePlay();
  document.getElementById("bst-input").value = "";
}
function doSearch() {
  const v = getValue();
  if (v == null) return;
  clearTimeout(treeTimer);
  treeIsPlaying = false;
  document.getElementById("tree-play").textContent = "Play";
  treeFrames = bst.search(v);
  treeFrameIdx = 0;
  treeTogglePlay();
}
function doClear() {
  clearTimeout(treeTimer);
  bst.root = null;
  treeFrames = [];
  treeFrameIdx = 0;
  renderTree();
  document.getElementById("traversal-result").textContent = "";
  document.getElementById("tree-frame-counter").textContent = "–";
}
//traversal
document.querySelectorAll(".trav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!bst.root) {
      alert("Tree is empty");
      return;
    }
    clearTimeout(treeTimer);
    const type = btn.dataset.trav;
    const { result, steps } = bst[type]();
    treeFrames = steps;
    treeFrameIdx = 0;
    document.getElementById("traversal-result").textContent =
      `${type.charAt(0).toUpperCase() + type.slice(1)} order: ${result.join(" → ")}`;
    treeTogglePlay();
  });
});
// buttons connection
document.getElementById("bst-insert").addEventListener("click", doInsert);
document.getElementById("bst-delete").addEventListener("click", doDelete);
document.getElementById("bst-search").addEventListener("click", doSearch);
document.getElementById("bst-clear").addEventListener("click", doClear);
document.getElementById("tree-play").addEventListener("click", treeTogglePlay);
document
  .getElementById("tree-step-back")
  .addEventListener("click", treeStepBack);
document.getElementById("tree-step-fwd").addEventListener("click", treeStepFwd);
// Enter key on input
document.getElementById("bst-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") doInsert();
});
// preloaded sample tree
window.addEventListener("load", () => {
  setTimeout(() => {
    [50, 30, 70, 20, 40, 60, 80].forEach((v) => bst.insert(v));
    renderTree();
  }, 150);
});
