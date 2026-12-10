'use strict';
(()=>{
function activateTab(activeTab) {
  const group = activeTab.closest('[role="tablist"]');
  for (const tab of group.querySelectorAll('[role="tab"]')) {
    const selected = tab === activeTab;
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute("aria-selected", String(selected));
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}
for (const group of document.querySelectorAll('.preserved [role="tablist"]')) {
  const groupTabs = [...group.querySelectorAll('[role="tab"]')];
  for (const [index, tab] of groupTabs.entries()) {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", event => {
      const shortcuts = {
        ArrowRight: (index + 1) % groupTabs.length,
        ArrowDown: (index + 1) % groupTabs.length,
        ArrowLeft: (index + groupTabs.length - 1) % groupTabs.length,
        ArrowUp: (index + groupTabs.length - 1) % groupTabs.length,
        Home: 0,
        End: groupTabs.length - 1
      };
      if (!Object.hasOwn(shortcuts, event.key)) return;
      event.preventDefault();
      const nextTab = groupTabs[shortcuts[event.key]];
      activateTab(nextTab);
      nextTab.focus();
    });
  }
}
const showcase = document.querySelector(".feature-showcase");
const featureTrack = showcase.querySelector(".feature-track");
let featurePages = [];
let featurePositions = [];
const playButton = showcase.querySelector(".feature-play");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let currentFeaturePage = 0;
let featurePlaying = !motionPreference.matches;
let featureElapsed = 0;
let featureHovered = false;
let featureVisible = false;
let featureFocused = false;
let dragStart = null;
let dragged = false;
let featureAnimation = null;

function featurePagePosition(index) {
  return featurePositions[index] ?? 0;
}

function renderFeatureControls() {
  featurePages.forEach((button, index) => {
    if (index === currentFeaturePage) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
  playButton.setAttribute("aria-label", featurePlaying ? "Pausar apresentação automática" : "Reproduzir apresentação automática");
  playButton.firstElementChild.textContent = "";
  playButton.firstElementChild.dataset.icon = featurePlaying ? "pause" : "play";
  showcase.style.setProperty("--feature-progress", String(featurePlaying ? featureElapsed / 6000 : 1));
}

function stopFeatureMotion() {
  if (featureAnimation !== null) cancelAnimationFrame(featureAnimation);
  featureAnimation = null;
}

function animateFeatureScroll(destination) {
  stopFeatureMotion();
  const maximum = Math.max(0, featureTrack.scrollWidth - featureTrack.clientWidth);
  const target = Math.max(0, Math.min(destination, maximum));
  const start = featureTrack.scrollLeft;
  const distance = target - start;
  if (motionPreference.matches || Math.abs(distance) < 1) {
    featureTrack.scrollLeft = target;
    return;
  }
  const startedAt = performance.now();
  const duration = 1150;
  function frame(now) {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = progress * progress * (3 - 2 * progress);
    featureTrack.scrollLeft = start + distance * eased;
    if (progress < 1) featureAnimation = requestAnimationFrame(frame);
    else {
      featureAnimation = null;
      renderFeatureControls();
    }
  }
  featureAnimation = requestAnimationFrame(frame);
}

function goToFeaturePage(index, manual = false) {
  currentFeaturePage = (index + featurePages.length) % featurePages.length;
  featureElapsed = 0;
  animateFeatureScroll(featurePagePosition(currentFeaturePage));
  if (manual) {
    featurePlaying = false;
    showcase.querySelector(".feature-announcement").textContent = "Grupo " + (currentFeaturePage + 1) + " de " + featurePages.length;
  }
  renderFeatureControls();
}

function configureFeaturePages() {
  const maximum = Math.max(0, featureTrack.scrollWidth - featureTrack.clientWidth);
  featurePositions = maximum > 1 ? [0, maximum / 2, maximum] : [0];
  currentFeaturePage = closestFeaturePage();
  const container = showcase.querySelector(".feature-pages");
  container.replaceChildren();
  featurePages = featurePositions.map((position, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "feature-page";
    button.dataset.page = String(index);
    button.setAttribute("aria-label", "Mostrar grupo " + (index + 1));
    button.append(document.createElement("span"));
    container.append(button);
    return button;
  });
  renderFeatureControls();
}
function closestFeaturePage() {
  let closest = 0;
  for (let index = 1; index < featurePositions.length; index++) {
    if (Math.abs(featurePositions[index] - featureTrack.scrollLeft) < Math.abs(featurePositions[closest] - featureTrack.scrollLeft)) closest = index;
  }
  return closest;
}
configureFeaturePages();
showcase.querySelector(".feature-pages").addEventListener("click", event => {
  const button = event.target.closest(".feature-page");
  if (button) goToFeaturePage(Number(button.dataset.page), true);
});
showcase.querySelector(".feature-previous").addEventListener("click", () => goToFeaturePage(currentFeaturePage - 1, true));
showcase.querySelector(".feature-next").addEventListener("click", () => goToFeaturePage(currentFeaturePage + 1, true));
playButton.addEventListener("click", () => {
  featurePlaying = !featurePlaying;
  featureElapsed = 0;
  renderFeatureControls();
});
showcase.addEventListener("mouseenter", () => { featureHovered = true; });
showcase.addEventListener("mouseleave", () => { featureHovered = false; });
showcase.addEventListener("focusin", event => { featureFocused = featureTrack.contains(event.target); });
showcase.addEventListener("focusout", event => { featureFocused = featureTrack.contains(event.relatedTarget); });
featureTrack.addEventListener("keydown", event => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  event.preventDefault();
  goToFeaturePage(currentFeaturePage + (event.key === "ArrowRight" ? 1 : -1), true);
});
featureTrack.addEventListener("scroll", () => {
  if (featureAnimation !== null) return;
  const maximum = featureTrack.scrollWidth - featureTrack.clientWidth;
  if (maximum <= 0) return;
  currentFeaturePage = closestFeaturePage();
  renderFeatureControls();
}, { passive: true });

function pauseFeatureFromGesture() {
  stopFeatureMotion();
  featurePlaying = false;
  featureElapsed = 0;
  renderFeatureControls();
}
featureTrack.addEventListener("wheel", pauseFeatureFromGesture, { passive: true });
featureTrack.addEventListener("pointerdown", event => {
  pauseFeatureFromGesture();
  if (event.pointerType !== "mouse" || event.button !== 0) return;
  dragStart = { x: event.clientX, scroll: featureTrack.scrollLeft, pointer: event.pointerId };
  dragged = false;
});
featureTrack.addEventListener("pointermove", event => {
  if (!dragStart) return;
  const delta = event.clientX - dragStart.x;
  if (Math.abs(delta) > 6 && !dragged) {
    dragged = true;
    featureTrack.setPointerCapture(dragStart.pointer);
    featureTrack.classList.add("is-dragging");
  }
  if (dragged) featureTrack.scrollLeft = dragStart.scroll - delta;
});
function finishFeatureDrag() {
  dragStart = null;
  featureTrack.classList.remove("is-dragging");
}
window.addEventListener("pointerup", finishFeatureDrag);
featureTrack.addEventListener("pointercancel", finishFeatureDrag);
featureTrack.addEventListener("lostpointercapture", finishFeatureDrag);
featureTrack.addEventListener("dragstart", event => event.preventDefault());
featureTrack.addEventListener("click", event => {
  if (!dragged) return;
  event.preventDefault();
  dragged = false;
}, true);
new IntersectionObserver(entries => {
  featureVisible = entries[0].isIntersecting;
}, { threshold: 0.2 }).observe(showcase);
motionPreference.addEventListener("change", () => {
  if (motionPreference.matches) {
    stopFeatureMotion();
    featurePlaying = false;
    renderFeatureControls();
  }
});
new ResizeObserver(() => {
  stopFeatureMotion();
  configureFeaturePages();
  featureTrack.scrollTo({ left: featurePagePosition(currentFeaturePage), behavior: "instant" });
}).observe(featureTrack);
let featureLastTick = performance.now();
setInterval(() => {
  const now = performance.now();
  const delta = Math.min(now - featureLastTick, 250);
  featureLastTick = now;
  if (featurePages.length < 2 || featureAnimation !== null || !featurePlaying || featureHovered || featureFocused || !featureVisible || document.hidden) return;
  featureElapsed += delta;
  if (featureElapsed >= 6000) goToFeaturePage(currentFeaturePage + 1);
  else renderFeatureControls();
}, 100);
renderFeatureControls();

})();
