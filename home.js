const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");
const searchDialog = document.querySelector(".search-dialog");

function setMenu(open) {
  if (open && !menu.open) menu.showModal();
  if (!open && menu.open) menu.close();
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => setMenu(true));
menu.querySelector(".dialog-close").addEventListener("click", () => setMenu(false));
menu.addEventListener("close", () => menuButton.setAttribute("aria-expanded", "false"));
menu.addEventListener("click", event => {
  if (event.target === menu || event.target.closest("a")) setMenu(false);
});

const searchInput = document.querySelector("#site-search");
const searchResults = document.querySelector(".search-results");
const destinations = [
  ["Início", "#inicio", "home"],
  ["Lojas dos clientes", "#lojas", "vitrines mobile"],
  ["Plataforma", "#plataforma", "console catálogo pedidos desempenho funil operação"],
  ["Soluções", "#solucoes", "b2b b2c marketplace aplicativo omnichannel"],
  ["Implantação e migração", "#implantacao", "criar loja design"],
  ["Integrações", "#integracoes", "erp logística pagamentos"],
  ["Planos", "https://convertize.com.br/planos/", "preço valores"],
  ["Falar com especialista", "#contato", "contato ajuda demonstração"]
];

function normalize(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function renderSearch() {
  const query = normalize(searchInput.value.trim());
  const matches = destinations.filter(item => normalize(item.join(" ")).includes(query));
  searchResults.replaceChildren();
  for (const [label, url] of matches) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.textContent = label;
    link.href = url;
    item.append(link);
    searchResults.append(item);
  }
  document.querySelector(".search-empty").hidden = matches.length > 0;
}

for (const trigger of document.querySelectorAll(".search-toggle")) {
  trigger.addEventListener("click", () => {
    setMenu(false);
    searchInput.value = "";
    renderSearch();
    searchDialog.showModal();
    searchInput.focus();
  });
}
document.querySelector(".search-close").addEventListener("click", () => searchDialog.close());
searchInput.addEventListener("input", renderSearch);
searchResults.addEventListener("click", event => {
  if (event.target.closest("a")) searchDialog.close();
});
searchDialog.addEventListener("click", event => {
  if (event.target === searchDialog) searchDialog.close();
});

function activateTab(activeTab) {
  const group = activeTab.closest('[role="tablist"]');
  for (const tab of group.querySelectorAll('[role="tab"]')) {
    const selected = tab === activeTab;
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute("aria-selected", String(selected));
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
}
for (const group of document.querySelectorAll('[role="tablist"]')) {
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
/* Vitrine "Como a Convertize funciona": troca de aba com timer, como na telli. */
(() => {
  const section = document.querySelector(".resource-section");
  const list = section?.querySelector(".resource-tabs");
  if (!list) return;
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const svgNS = "http://www.w3.org/2000/svg";

  const pill = document.createElement("span");
  pill.className = "resource-pill";
  pill.setAttribute("aria-hidden", "true");
  list.prepend(pill);
  list.classList.add("has-pill");

  for (const tab of tabs) {
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "resource-progress");
    svg.setAttribute("aria-hidden", "true");
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("rx", "999");
    rect.setAttribute("pathLength", "1");
    svg.append(rect);
    tab.append(svg);
    rect.addEventListener("animationend", () => {
      if (tab.getAttribute("aria-selected") === "true") activateTab(tabs[(tabs.indexOf(tab) + 1) % tabs.length]);
    });
  }

  function movePill() {
    const active = tabs.find(tab => tab.getAttribute("aria-selected") === "true");
    if (!active) return;
    pill.style.width = active.offsetWidth + "px";
    pill.style.height = active.offsetHeight + "px";
    pill.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
    if (list.scrollWidth > list.clientWidth) {
      const left = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
      list.scrollTo({ left, behavior: reduced.matches ? "auto" : "smooth" });
    }
  }

  function restartTimer() {
    for (const tab of tabs) tab.classList.remove("is-timing");
    if (reduced.matches) return;
    const active = tabs.find(tab => tab.getAttribute("aria-selected") === "true");
    void active.offsetWidth;
    active.classList.add("is-timing");
  }

  new MutationObserver(() => { movePill(); restartTimer(); })
    .observe(list, { subtree: true, attributeFilter: ["aria-selected"] });

  let hovered = false, focused = false, visible = false;
  const updatePause = () => section.classList.toggle("is-paused", hovered || focused || !visible || document.hidden);
  section.addEventListener("pointerenter", () => { hovered = true; updatePause(); });
  section.addEventListener("pointerleave", () => { hovered = false; updatePause(); });
  section.addEventListener("focusin", event => { focused = event.target.matches(":focus-visible"); updatePause(); });
  section.addEventListener("focusout", event => { focused = section.contains(event.relatedTarget); updatePause(); });
  document.addEventListener("visibilitychange", updatePause);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; updatePause(); }, { threshold: .35 }).observe(section);
  new ResizeObserver(movePill).observe(list);
  reduced.addEventListener("change", restartTimer);

  pill.style.transition = "none";
  movePill();
  void pill.offsetWidth;
  pill.style.transition = "";
  updatePause();
  restartTimer();
})();

const mobile = window.matchMedia("(max-width: 760px)");
function setTabOrientation() {
  document.querySelector(".tabs").setAttribute("aria-orientation", mobile.matches ? "horizontal" : "vertical");
}
mobile.addEventListener("change", setTabOrientation);
setTabOrientation();

for (const image of document.querySelectorAll(".proof img, .cz-logos img")) {
  const showName = () => { image.hidden = true; };
  image.addEventListener("error", showName);
  if (image.complete && !image.naturalWidth) showName();
}

const showcase = document.querySelector(".feature-showcase");
const featureTrack = showcase.querySelector(".feature-track");
const featurePages = [...showcase.querySelectorAll(".feature-page")];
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
  return Math.max(0, featureTrack.scrollWidth - featureTrack.clientWidth) * index / (featurePages.length - 1);
}

function renderFeatureControls() {
  featurePages.forEach((button, index) => {
    if (index === currentFeaturePage) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
  playButton.setAttribute("aria-label", featurePlaying ? "Pausar apresentação automática" : "Reproduzir apresentação automática");
  playButton.dataset.playing = String(featurePlaying);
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

featurePages.forEach((button, index) => button.addEventListener("click", () => goToFeaturePage(index, true)));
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
  currentFeaturePage = Math.round(featureTrack.scrollLeft / maximum * (featurePages.length - 1));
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
  featureTrack.scrollTo({ left: featurePagePosition(currentFeaturePage), behavior: "instant" });
}).observe(featureTrack);
let featureLastTick = performance.now();
setInterval(() => {
  const now = performance.now();
  const delta = Math.min(now - featureLastTick, 250);
  featureLastTick = now;
  if (featureAnimation !== null || !featurePlaying || featureHovered || featureFocused || !featureVisible || document.hidden) return;
  featureElapsed += delta;
  if (featureElapsed >= 6000) goToFeaturePage(currentFeaturePage + 1);
  else renderFeatureControls();
}, 100);
renderFeatureControls();

const contactDialog = document.querySelector(".contact-dialog");
for (const trigger of document.querySelectorAll("[data-contact-dialog]")) {
  trigger.addEventListener("click", event => {
    if (typeof contactDialog.showModal !== "function") return;
    event.preventDefault();
    const frame = contactDialog.querySelector("iframe");
    if (!frame.src) frame.src = frame.dataset.src;
    contactDialog.showModal();
  });
}
contactDialog.querySelector(".contact-dialog-close").addEventListener("click", () => contactDialog.close());
contactDialog.addEventListener("click", event => {
  if (event.target === contactDialog) contactDialog.close();
});

const compactMenu = window.matchMedia("(max-width: 640px)");
function setMenuOrientation() {
  const orientation = compactMenu.matches ? "horizontal" : "vertical";
  for (const group of menu.querySelectorAll('[role="tablist"]')) {
    group.setAttribute("aria-orientation", orientation);
  }
}
compactMenu.addEventListener("change", setMenuOrientation);
setMenuOrientation();

/* Console interativo do hero: menu, período e aviso. */
(() => {
  const raiz = document.querySelector("[data-console]");
  if (!raiz) return;
  const dados = {"hoje": {"data": "Segunda-feira, 7 de dezembro · atualizado às 14h", "sub": "Mostrando hoje. Comparando com ontem até as 14h, o mesmo horário de agora.", "comparar": "Comparar com ontem até 14h", "vs": "vs. ontem", "legenda": ["Hoje", "Ontem"], "titBarras": "Pedidos por hora", "kpis": [["R$ 48.290", "12,4%", 1], ["R$ 154,77", "3,1%", 1], ["312", "6,8%", 1], ["3.004", "4,3%", 1], ["3,8%", "0,2 p.p.", 0]], "sparks": [["M0.0,38.0L11.11,34.91L22.22,31.82L33.33,28.73L44.44,22.55L55.56,19.45L66.67,13.27L77.78,10.18L88.89,7.09L100.0,4.0", "M0.0,38.0L11.11,34.91L22.22,31.82L33.33,28.73L44.44,22.55L55.56,19.45L66.67,13.27L77.78,10.18L88.89,7.09L100.0,4.0L100,40L0,40Z"], ["M0.0,27.8L11.11,38.0L22.22,24.4L33.33,34.6L44.44,24.4L55.56,17.6L66.67,14.2L77.78,17.6L88.89,4.0L100.0,7.4", "M0.0,27.8L11.11,38.0L22.22,24.4L33.33,34.6L44.44,24.4L55.56,17.6L66.67,14.2L77.78,17.6L88.89,4.0L100.0,7.4L100,40L0,40Z"], ["M0.0,38.0L11.11,36.38L22.22,34.76L33.33,28.29L44.44,21.81L55.56,16.95L66.67,12.1L77.78,8.86L88.89,5.62L100.0,4.0", "M0.0,38.0L11.11,36.38L22.22,34.76L33.33,28.29L44.44,21.81L55.56,16.95L66.67,12.1L77.78,8.86L88.89,5.62L100.0,4.0L100,40L0,40Z"], ["M0.0,38.0L11.11,36.52L22.22,33.57L33.33,29.13L44.44,23.22L55.56,18.78L66.67,14.35L77.78,9.91L88.89,5.48L100.0,4.0", "M0.0,38.0L11.11,36.52L22.22,33.57L33.33,29.13L44.44,23.22L55.56,18.78L66.67,14.35L77.78,9.91L88.89,5.48L100.0,4.0L100,40L0,40Z"], ["M0.0,38.0L11.11,24.4L22.22,17.6L33.33,10.8L44.44,7.4L55.56,4.0L66.67,5.7L77.78,7.4L88.89,9.1L100.0,4.0", "M0.0,38.0L11.11,24.4L22.22,17.6L33.33,10.8L44.44,7.4L55.56,4.0L66.67,5.7L77.78,7.4L88.89,9.1L100.0,4.0L100,40L0,40Z"]], "barras": "<rect class=\"cc-bar-b\" x=\"23.0\" y=\"98.33\" width=\"1.167\" height=\"1.67\"/><rect class=\"cc-bar-a\" x=\"21.667\" y=\"95.0\" width=\"1.167\" height=\"5.0\"/><rect class=\"cc-bar-b\" x=\"27.167\" y=\"88.33\" width=\"1.167\" height=\"11.67\"/><rect class=\"cc-bar-a\" x=\"25.833\" y=\"86.67\" width=\"1.167\" height=\"13.33\"/><rect class=\"cc-bar-b\" x=\"31.333\" y=\"73.33\" width=\"1.167\" height=\"26.67\"/><rect class=\"cc-bar-a\" x=\"30.0\" y=\"71.67\" width=\"1.167\" height=\"28.33\"/><rect class=\"cc-bar-b\" x=\"35.5\" y=\"53.33\" width=\"1.167\" height=\"46.67\"/><rect class=\"cc-bar-a\" x=\"34.167\" y=\"50.0\" width=\"1.167\" height=\"50.0\"/><rect class=\"cc-bar-b\" x=\"39.667\" y=\"28.33\" width=\"1.167\" height=\"71.67\"/><rect class=\"cc-bar-a\" x=\"38.333\" y=\"25.0\" width=\"1.167\" height=\"75.0\"/><rect class=\"cc-bar-b\" x=\"43.833\" y=\"18.33\" width=\"1.167\" height=\"81.67\"/><rect class=\"cc-bar-a\" x=\"42.5\" y=\"3.33\" width=\"1.167\" height=\"96.67\"/><rect class=\"cc-bar-b\" x=\"48.0\" y=\"20.0\" width=\"1.167\" height=\"80.0\"/><rect class=\"cc-bar-a\" x=\"46.667\" y=\"13.33\" width=\"1.167\" height=\"86.67\"/><rect class=\"cc-bar-b\" x=\"52.167\" y=\"43.33\" width=\"1.167\" height=\"56.67\"/><rect class=\"cc-bar-a\" x=\"50.833\" y=\"36.67\" width=\"1.167\" height=\"63.33\"/><rect class=\"cc-bar-b\" x=\"56.333\" y=\"51.67\" width=\"1.167\" height=\"48.33\"/><rect class=\"cc-bar-a\" x=\"55.0\" y=\"50.0\" width=\"1.167\" height=\"50.0\"/><rect class=\"cc-bar-b\" x=\"60.5\" y=\"50.0\" width=\"1.167\" height=\"50.0\"/><rect class=\"cc-bar-a\" x=\"59.167\" y=\"53.33\" width=\"1.167\" height=\"46.67\"/><rect class=\"cc-bar-b\" x=\"64.667\" y=\"50.0\" width=\"1.167\" height=\"50.0\"/><rect class=\"cc-bar-b\" x=\"68.833\" y=\"40.0\" width=\"1.167\" height=\"60.0\"/><rect class=\"cc-bar-b\" x=\"73.0\" y=\"50.0\" width=\"1.167\" height=\"50.0\"/><rect class=\"cc-bar-b\" x=\"77.167\" y=\"66.67\" width=\"1.167\" height=\"33.33\"/><rect class=\"cc-bar-b\" x=\"81.333\" y=\"75.0\" width=\"1.167\" height=\"25.0\"/><rect class=\"cc-bar-b\" x=\"85.5\" y=\"85.0\" width=\"1.167\" height=\"15.0\"/><rect class=\"cc-bar-b\" x=\"89.667\" y=\"91.67\" width=\"1.167\" height=\"8.33\"/><rect class=\"cc-bar-b\" x=\"93.833\" y=\"95.0\" width=\"1.167\" height=\"5.0\"/><rect class=\"cc-bar-b\" x=\"98.0\" y=\"98.33\" width=\"1.167\" height=\"1.67\"/>", "yb": ["60", "40", "20", "0"], "yc": ["4,0%", "2,7%", "1,3%", "0,0%"], "eixo": [["00h", 2.08], ["03h", 14.58], ["06h", 27.08], ["09h", 39.58], ["12h", 52.08], ["15h", 64.58], ["18h", 77.08], ["21h", 89.58]], "agora": 60.41666666666667, "convA": "M2.08,100.0C2.77,100.0 4.86,100.0 6.25,100.0C7.64,100.0 9.03,100.0 10.42,100.0C11.81,100.0 13.19,100.0 14.58,100.0C15.97,100.0 17.36,106.25 18.75,100.0C20.14,93.75 21.53,72.5 22.92,62.5C24.31,52.5 25.69,46.25 27.08,40.0C28.47,33.75 29.86,29.17 31.25,25.0C32.64,20.83 34.03,18.33 35.42,15.0C36.81,11.67 38.19,7.5 39.58,5.0C40.97,2.5 42.36,-0.21 43.75,0.0C45.14,0.21 46.53,4.17 47.92,6.25C49.31,8.33 50.69,10.62 52.08,12.5C53.47,14.38 54.86,17.17 56.25,17.5C57.64,17.83 59.73,15.0 60.42,14.5", "convArea": "M2.08,100.0C2.77,100.0 4.86,100.0 6.25,100.0C7.64,100.0 9.03,100.0 10.42,100.0C11.81,100.0 13.19,100.0 14.58,100.0C15.97,100.0 17.36,106.25 18.75,100.0C20.14,93.75 21.53,72.5 22.92,62.5C24.31,52.5 25.69,46.25 27.08,40.0C28.47,33.75 29.86,29.17 31.25,25.0C32.64,20.83 34.03,18.33 35.42,15.0C36.81,11.67 38.19,7.5 39.58,5.0C40.97,2.5 42.36,-0.21 43.75,0.0C45.14,0.21 46.53,4.17 47.92,6.25C49.31,8.33 50.69,10.62 52.08,12.5C53.47,14.38 54.86,17.17 56.25,17.5C57.64,17.83 59.73,15.0 60.42,14.5L60.42,100L2.08,100Z", "convB": "M2.08,100.0C2.77,100.0 4.86,100.0 6.25,100.0C7.64,100.0 9.03,100.0 10.42,100.0C11.81,100.0 13.19,100.0 14.58,100.0C15.97,100.0 17.36,105.0 18.75,100.0C20.14,95.0 21.53,78.33 22.92,70.0C24.31,61.67 25.69,55.83 27.08,50.0C28.47,44.17 29.86,39.17 31.25,35.0C32.64,30.83 34.03,27.92 35.42,25.0C36.81,22.08 38.19,19.38 39.58,17.5C40.97,15.62 42.36,13.96 43.75,13.75C45.14,13.54 46.53,15.21 47.92,16.25C49.31,17.29 50.69,18.75 52.08,20.0C53.47,21.25 54.86,22.92 56.25,23.75C57.64,24.58 59.03,25.83 60.42,25.0C61.81,24.17 63.19,20.62 64.58,18.75C65.97,16.88 67.36,13.96 68.75,13.75C70.14,13.54 71.53,16.25 72.92,17.5C74.31,18.75 75.69,18.75 77.08,21.25C78.47,23.75 79.86,28.54 81.25,32.5C82.64,36.46 84.03,40.0 85.42,45.0C86.81,50.0 88.19,57.08 89.58,62.5C90.97,67.92 92.36,73.33 93.75,77.5C95.14,81.67 97.22,85.83 97.92,87.5", "ponto": [60.42, 14.5], "funil": [["Sessões", "3.004", 100, "100%", "4,3%", 1], ["Página de produto", "1.980", 65.9, "65,9%", "2,1%", 1], ["Carrinho", "612", 20.4, "20,4%", "1,4%", 0], ["Envio", "398", 13.2, "13,2%", "3,0%", 0], ["Pagamento", "340", 11.3, "11,3%", "0,8%", 1], ["Pedidos", "312", 10.4, "10,4%", "6,8%", 1]]}, "7d": {"data": "Segunda-feira, 7 de dezembro · atualizado às 14h", "sub": "Mostrando os últimos 7 dias. Comparando com os 7 dias anteriores.", "comparar": "Comparar com os 7 dias anteriores", "vs": "vs. anteriores", "legenda": ["Últimos 7 dias", "Anteriores"], "titBarras": "Pedidos por dia", "kpis": [["R$ 341.180", "9,7%", 1], ["R$ 158,20", "2,4%", 1], ["2.156", "7,1%", 1], ["21.470", "5,6%", 1], ["4,1%", "0,3 p.p.", 1]], "sparks": [["M0.0,38.0L16.67,33.14L33.33,23.43L50.0,4.0L66.67,18.57L83.33,28.29L100.0,28.29", "M0.0,38.0L16.67,33.14L33.33,23.43L50.0,4.0L66.67,18.57L83.33,28.29L100.0,28.29L100,40L0,40Z"], ["M0.0,26.67L16.67,38.0L33.33,15.33L50.0,4.0L66.67,15.33L83.33,26.67L100.0,15.33", "M0.0,26.67L16.67,38.0L33.33,15.33L50.0,4.0L66.67,15.33L83.33,26.67L100.0,15.33L100,40L0,40Z"], ["M0.0,38.0L16.67,32.33L33.33,21.0L50.0,4.0L66.67,21.0L83.33,26.67L100.0,32.33", "M0.0,38.0L16.67,32.33L33.33,21.0L50.0,4.0L66.67,21.0L83.33,26.67L100.0,32.33L100,40L0,40Z"], ["M0.0,38.0L16.67,32.33L33.33,26.67L50.0,4.0L66.67,21.0L83.33,26.67L100.0,26.67", "M0.0,38.0L16.67,32.33L33.33,26.67L50.0,4.0L66.67,21.0L83.33,26.67L100.0,26.67L100,40L0,40Z"], ["M0.0,38.0L16.67,31.2L33.33,17.6L50.0,4.0L66.67,17.6L83.33,31.2L100.0,24.4", "M0.0,38.0L16.67,31.2L33.33,17.6L50.0,4.0L66.67,17.6L83.33,31.2L100.0,24.4L100,40L0,40Z"]], "barras": "<rect class=\"cc-bar-b\" x=\"7.429\" y=\"40.24\" width=\"4.0\" height=\"59.76\"/><rect class=\"cc-bar-a\" x=\"2.857\" y=\"36.19\" width=\"4.0\" height=\"63.81\"/><rect class=\"cc-bar-b\" x=\"21.714\" y=\"37.62\" width=\"4.0\" height=\"62.38\"/><rect class=\"cc-bar-a\" x=\"17.143\" y=\"30.71\" width=\"4.0\" height=\"69.29\"/><rect class=\"cc-bar-b\" x=\"36.0\" y=\"24.29\" width=\"4.0\" height=\"75.71\"/><rect class=\"cc-bar-a\" x=\"31.429\" y=\"18.1\" width=\"4.0\" height=\"81.9\"/><rect class=\"cc-bar-b\" x=\"50.286\" y=\"11.67\" width=\"4.0\" height=\"88.33\"/><rect class=\"cc-bar-a\" x=\"45.714\" y=\"4.29\" width=\"4.0\" height=\"95.71\"/><rect class=\"cc-bar-b\" x=\"64.571\" y=\"28.1\" width=\"4.0\" height=\"71.9\"/><rect class=\"cc-bar-a\" x=\"60.0\" y=\"24.29\" width=\"4.0\" height=\"75.71\"/><rect class=\"cc-bar-b\" x=\"78.857\" y=\"38.33\" width=\"4.0\" height=\"61.67\"/><rect class=\"cc-bar-a\" x=\"74.286\" y=\"34.29\" width=\"4.0\" height=\"65.71\"/><rect class=\"cc-bar-b\" x=\"93.143\" y=\"40.95\" width=\"4.0\" height=\"59.05\"/><rect class=\"cc-bar-a\" x=\"88.571\" y=\"38.81\" width=\"4.0\" height=\"61.19\"/>", "yb": ["420", "280", "140", "0"], "yc": ["5,0%", "3,3%", "1,7%", "0,0%"], "eixo": [["Ter", 7.14], ["Qua", 21.43], ["Qui", 35.71], ["Sex", 50.0], ["Sáb", 64.29], ["Dom", 78.57], ["Seg", 92.86]], "agora": null, "convA": "M7.14,28.0C9.52,27.33 16.67,26.0 21.43,24.0C26.19,22.0 30.95,18.67 35.71,16.0C40.47,13.33 45.24,7.67 50.0,8.0C54.76,8.33 59.53,15.0 64.29,18.0C69.05,21.0 73.81,25.33 78.57,26.0C83.33,26.67 90.48,22.67 92.86,22.0", "convArea": "M7.14,28.0C9.52,27.33 16.67,26.0 21.43,24.0C26.19,22.0 30.95,18.67 35.71,16.0C40.47,13.33 45.24,7.67 50.0,8.0C54.76,8.33 59.53,15.0 64.29,18.0C69.05,21.0 73.81,25.33 78.57,26.0C83.33,26.67 90.48,22.67 92.86,22.0L92.86,100L7.14,100Z", "convB": "M7.14,34.0C9.52,33.33 16.67,32.0 21.43,30.0C26.19,28.0 30.95,24.0 35.71,22.0C40.47,20.0 45.24,17.67 50.0,18.0C54.76,18.33 59.53,22.0 64.29,24.0C69.05,26.0 73.81,29.33 78.57,30.0C83.33,30.67 90.48,28.33 92.86,28.0", "ponto": [92.86, 22.0], "funil": [["Sessões", "21.470", 100, "100%", "5,6%", 1], ["Página de produto", "14.122", 65.8, "65,8%", "3,4%", 1], ["Carrinho", "4.398", 20.5, "20,5%", "2,2%", 1], ["Envio", "2.861", 13.3, "13,3%", "1,1%", 0], ["Pagamento", "2.390", 11.1, "11,1%", "1,9%", 1], ["Pedidos", "2.156", 10, "10%", "7,1%", 1]]}, "30d": {"data": "Segunda-feira, 7 de dezembro · atualizado às 14h", "sub": "Mostrando os últimos 30 dias. Comparando com os 30 dias anteriores.", "comparar": "Comparar com os 30 dias anteriores", "vs": "vs. anteriores", "legenda": ["Últimos 30 dias", "Anteriores"], "titBarras": "Pedidos por dia", "kpis": [["R$ 1,48 mi", "14,2%", 1], ["R$ 161,40", "4,8%", 1], ["9.186", "8,9%", 1], ["92.310", "6,2%", 1], ["4,4%", "0,5 p.p.", 1]], "sparks": [["M0.0,38.0L8.33,33.75L16.67,33.75L25.0,29.5L33.33,25.25L41.67,29.5L50.0,21.0L58.33,16.75L66.67,21.0L75.0,12.5L83.33,8.25L91.67,12.5L100.0,4.0", "M0.0,38.0L8.33,33.75L16.67,33.75L25.0,29.5L33.33,25.25L41.67,29.5L50.0,21.0L58.33,16.75L66.67,21.0L75.0,12.5L83.33,8.25L91.67,12.5L100.0,4.0L100,40L0,40Z"], ["M0.0,38.0L8.33,31.2L16.67,38.0L25.0,31.2L33.33,24.4L41.67,24.4L50.0,17.6L58.33,24.4L66.67,17.6L75.0,10.8L83.33,17.6L91.67,10.8L100.0,4.0", "M0.0,38.0L8.33,31.2L16.67,38.0L25.0,31.2L33.33,24.4L41.67,24.4L50.0,17.6L58.33,24.4L66.67,17.6L75.0,10.8L83.33,17.6L91.67,10.8L100.0,4.0L100,40L0,40Z"], ["M0.0,38.0L8.33,38.0L16.67,33.75L25.0,29.5L33.33,29.5L41.67,25.25L50.0,21.0L58.33,21.0L66.67,16.75L75.0,12.5L83.33,12.5L91.67,8.25L100.0,4.0", "M0.0,38.0L8.33,38.0L16.67,33.75L25.0,29.5L33.33,29.5L41.67,25.25L50.0,21.0L58.33,21.0L66.67,16.75L75.0,12.5L83.33,12.5L91.67,8.25L100.0,4.0L100,40L0,40Z"], ["M0.0,38.0L8.33,38.0L16.67,33.14L25.0,33.14L33.33,28.29L41.67,23.43L50.0,23.43L58.33,18.57L66.67,18.57L75.0,13.71L83.33,8.86L91.67,8.86L100.0,4.0", "M0.0,38.0L8.33,38.0L16.67,33.14L25.0,33.14L33.33,28.29L41.67,23.43L50.0,23.43L58.33,18.57L66.67,18.57L75.0,13.71L83.33,8.86L91.67,8.86L100.0,4.0L100,40L0,40Z"], ["M0.0,38.0L8.33,32.33L16.67,32.33L25.0,26.67L33.33,26.67L41.67,21.0L50.0,21.0L58.33,15.33L66.67,15.33L75.0,9.67L83.33,9.67L91.67,4.0L100.0,4.0", "M0.0,38.0L8.33,32.33L16.67,32.33L25.0,26.67L33.33,26.67L41.67,21.0L50.0,21.0L58.33,15.33L66.67,15.33L75.0,9.67L83.33,9.67L91.67,4.0L100.0,4.0L100,40L0,40Z"]], "barras": "<rect class=\"cc-bar-b\" x=\"1.733\" y=\"48.18\" width=\"0.933\" height=\"51.82\"/><rect class=\"cc-bar-a\" x=\"0.667\" y=\"45.45\" width=\"0.933\" height=\"54.55\"/><rect class=\"cc-bar-b\" x=\"5.067\" y=\"45.45\" width=\"0.933\" height=\"54.55\"/><rect class=\"cc-bar-a\" x=\"4.0\" y=\"40.45\" width=\"0.933\" height=\"59.55\"/><rect class=\"cc-bar-b\" x=\"8.4\" y=\"38.41\" width=\"0.933\" height=\"61.59\"/><rect class=\"cc-bar-a\" x=\"7.333\" y=\"31.59\" width=\"0.933\" height=\"68.41\"/><rect class=\"cc-bar-b\" x=\"11.733\" y=\"40.45\" width=\"0.933\" height=\"59.55\"/><rect class=\"cc-bar-a\" x=\"10.667\" y=\"34.55\" width=\"0.933\" height=\"65.45\"/><rect class=\"cc-bar-b\" x=\"15.067\" y=\"31.59\" width=\"0.933\" height=\"68.41\"/><rect class=\"cc-bar-a\" x=\"14.0\" y=\"24.09\" width=\"0.933\" height=\"75.91\"/><rect class=\"cc-bar-b\" x=\"18.4\" y=\"25.0\" width=\"0.933\" height=\"75.0\"/><rect class=\"cc-bar-a\" x=\"17.333\" y=\"14.32\" width=\"0.933\" height=\"85.68\"/><rect class=\"cc-bar-b\" x=\"21.733\" y=\"17.73\" width=\"0.933\" height=\"82.27\"/><rect class=\"cc-bar-a\" x=\"20.667\" y=\"6.82\" width=\"0.933\" height=\"93.18\"/><rect class=\"cc-bar-b\" x=\"25.067\" y=\"24.09\" width=\"0.933\" height=\"75.91\"/><rect class=\"cc-bar-a\" x=\"24.0\" y=\"16.82\" width=\"0.933\" height=\"83.18\"/><rect class=\"cc-bar-b\" x=\"28.4\" y=\"29.55\" width=\"0.933\" height=\"70.45\"/><rect class=\"cc-bar-a\" x=\"27.333\" y=\"22.27\" width=\"0.933\" height=\"77.73\"/><rect class=\"cc-bar-b\" x=\"31.733\" y=\"20.23\" width=\"0.933\" height=\"79.77\"/><rect class=\"cc-bar-a\" x=\"30.667\" y=\"10.23\" width=\"0.933\" height=\"89.77\"/><rect class=\"cc-bar-b\" x=\"35.067\" y=\"13.64\" width=\"0.933\" height=\"86.36\"/><rect class=\"cc-bar-a\" x=\"34.0\" y=\"2.73\" width=\"0.933\" height=\"97.27\"/><rect class=\"cc-bar-b\" x=\"38.4\" y=\"18.41\" width=\"0.933\" height=\"81.59\"/><rect class=\"cc-bar-a\" x=\"37.333\" y=\"8.64\" width=\"0.933\" height=\"91.36\"/><rect class=\"cc-bar-b\" x=\"41.733\" y=\"24.09\" width=\"0.933\" height=\"75.91\"/><rect class=\"cc-bar-a\" x=\"40.667\" y=\"15.68\" width=\"0.933\" height=\"84.32\"/><rect class=\"cc-bar-b\" x=\"45.067\" y=\"27.27\" width=\"0.933\" height=\"72.73\"/><rect class=\"cc-bar-a\" x=\"44.0\" y=\"19.09\" width=\"0.933\" height=\"80.91\"/><rect class=\"cc-bar-b\" x=\"48.4\" y=\"38.64\" width=\"0.933\" height=\"61.36\"/><rect class=\"cc-bar-a\" x=\"47.333\" y=\"34.32\" width=\"0.933\" height=\"65.68\"/><rect class=\"cc-bar-b\" x=\"51.733\" y=\"34.09\" width=\"0.933\" height=\"65.91\"/><rect class=\"cc-bar-a\" x=\"50.667\" y=\"29.09\" width=\"0.933\" height=\"70.91\"/><rect class=\"cc-bar-b\" x=\"55.067\" y=\"30.91\" width=\"0.933\" height=\"69.09\"/><rect class=\"cc-bar-a\" x=\"54.0\" y=\"22.73\" width=\"0.933\" height=\"77.27\"/><rect class=\"cc-bar-b\" x=\"58.4\" y=\"32.73\" width=\"0.933\" height=\"67.27\"/><rect class=\"cc-bar-a\" x=\"57.333\" y=\"27.73\" width=\"0.933\" height=\"72.27\"/><rect class=\"cc-bar-b\" x=\"61.733\" y=\"24.77\" width=\"0.933\" height=\"75.23\"/><rect class=\"cc-bar-a\" x=\"60.667\" y=\"17.05\" width=\"0.933\" height=\"82.95\"/><rect class=\"cc-bar-b\" x=\"65.067\" y=\"20.45\" width=\"0.933\" height=\"79.55\"/><rect class=\"cc-bar-a\" x=\"64.0\" y=\"11.82\" width=\"0.933\" height=\"88.18\"/><rect class=\"cc-bar-b\" x=\"68.4\" y=\"16.82\" width=\"0.933\" height=\"83.18\"/><rect class=\"cc-bar-a\" x=\"67.333\" y=\"8.64\" width=\"0.933\" height=\"91.36\"/><rect class=\"cc-bar-b\" x=\"71.733\" y=\"22.95\" width=\"0.933\" height=\"77.05\"/><rect class=\"cc-bar-a\" x=\"70.667\" y=\"15.68\" width=\"0.933\" height=\"84.32\"/><rect class=\"cc-bar-b\" x=\"75.067\" y=\"29.77\" width=\"0.933\" height=\"70.23\"/><rect class=\"cc-bar-a\" x=\"74.0\" y=\"24.32\" width=\"0.933\" height=\"75.68\"/><rect class=\"cc-bar-b\" x=\"78.4\" y=\"37.05\" width=\"0.933\" height=\"62.95\"/><rect class=\"cc-bar-a\" x=\"77.333\" y=\"32.5\" width=\"0.933\" height=\"67.5\"/><rect class=\"cc-bar-b\" x=\"81.733\" y=\"33.86\" width=\"0.933\" height=\"66.14\"/><rect class=\"cc-bar-a\" x=\"80.667\" y=\"28.18\" width=\"0.933\" height=\"71.82\"/><rect class=\"cc-bar-b\" x=\"85.067\" y=\"28.64\" width=\"0.933\" height=\"71.36\"/><rect class=\"cc-bar-a\" x=\"84.0\" y=\"21.82\" width=\"0.933\" height=\"78.18\"/><rect class=\"cc-bar-b\" x=\"88.4\" y=\"20.0\" width=\"0.933\" height=\"80.0\"/><rect class=\"cc-bar-a\" x=\"87.333\" y=\"11.59\" width=\"0.933\" height=\"88.41\"/><rect class=\"cc-bar-b\" x=\"91.733\" y=\"15.68\" width=\"0.933\" height=\"84.32\"/><rect class=\"cc-bar-a\" x=\"90.667\" y=\"6.36\" width=\"0.933\" height=\"93.64\"/><rect class=\"cc-bar-b\" x=\"95.067\" y=\"20.91\" width=\"0.933\" height=\"79.09\"/><rect class=\"cc-bar-a\" x=\"94.0\" y=\"13.64\" width=\"0.933\" height=\"86.36\"/><rect class=\"cc-bar-b\" x=\"98.4\" y=\"46.36\" width=\"0.933\" height=\"53.64\"/><rect class=\"cc-bar-a\" x=\"97.333\" y=\"42.95\" width=\"0.933\" height=\"57.05\"/>", "yb": ["440", "293", "147", "0"], "yc": ["5,0%", "3,3%", "1,7%", "0,0%"], "eixo": [["8 nov", 1.67], ["13 nov", 18.33], ["18 nov", 35.0], ["23 nov", 51.67], ["28 nov", 68.33], ["3 dez", 85.0]], "agora": null, "convA": "M3.33,32.0C4.44,31.33 7.78,29.67 10.0,28.0C12.22,26.33 14.45,22.67 16.67,22.0C18.89,21.33 21.11,24.67 23.33,24.0C25.55,23.33 27.78,20.0 30.0,18.0C32.22,16.0 34.45,14.0 36.67,12.0C38.89,10.0 41.11,5.67 43.33,6.0C45.55,6.33 47.78,12.0 50.0,14.0C52.22,16.0 54.45,18.67 56.67,18.0C58.89,17.33 61.11,12.33 63.33,10.0C65.55,7.67 67.78,4.33 70.0,4.0C72.22,3.67 74.45,6.33 76.67,8.0C78.89,9.67 81.11,12.67 83.33,14.0C85.55,15.33 87.78,16.33 90.0,16.0C92.22,15.67 95.56,12.67 96.67,12.0", "convArea": "M3.33,32.0C4.44,31.33 7.78,29.67 10.0,28.0C12.22,26.33 14.45,22.67 16.67,22.0C18.89,21.33 21.11,24.67 23.33,24.0C25.55,23.33 27.78,20.0 30.0,18.0C32.22,16.0 34.45,14.0 36.67,12.0C38.89,10.0 41.11,5.67 43.33,6.0C45.55,6.33 47.78,12.0 50.0,14.0C52.22,16.0 54.45,18.67 56.67,18.0C58.89,17.33 61.11,12.33 63.33,10.0C65.55,7.67 67.78,4.33 70.0,4.0C72.22,3.67 74.45,6.33 76.67,8.0C78.89,9.67 81.11,12.67 83.33,14.0C85.55,15.33 87.78,16.33 90.0,16.0C92.22,15.67 95.56,12.67 96.67,12.0L96.67,100L3.33,100Z", "convB": "M3.33,38.0C4.44,37.67 7.78,37.33 10.0,36.0C12.22,34.67 14.45,30.67 16.67,30.0C18.89,29.33 21.11,32.67 23.33,32.0C25.55,31.33 27.78,27.67 30.0,26.0C32.22,24.33 34.45,23.67 36.67,22.0C38.89,20.33 41.11,16.0 43.33,16.0C45.55,16.0 47.78,20.33 50.0,22.0C52.22,23.67 54.45,26.33 56.67,26.0C58.89,25.67 61.11,22.0 63.33,20.0C65.55,18.0 67.78,14.33 70.0,14.0C72.22,13.67 74.45,16.67 76.67,18.0C78.89,19.33 81.11,21.0 83.33,22.0C85.55,23.0 87.78,24.0 90.0,24.0C92.22,24.0 95.56,22.33 96.67,22.0", "ponto": [96.67, 12.0], "funil": [["Sessões", "92.310", 100, "100%", "6,2%", 1], ["Página de produto", "61.120", 66.2, "66,2%", "4,1%", 1], ["Carrinho", "18.940", 20.5, "20,5%", "3,3%", 1], ["Envio", "12.310", 13.3, "13,3%", "0,6%", 0], ["Pagamento", "10.284", 11.1, "11,1%", "2,7%", 1], ["Pedidos", "9.186", 10, "10%", "8,9%", 1]]}};
  const telas = new Set(["catalogo", "clientes", "inicio", "pedidos"]);
  const $ = sel => raiz.querySelector(sel);
  const $$ = sel => [...raiz.querySelectorAll(sel)];

  function abrir(chave, titulo) {
    const tela = telas.has(chave) ? chave : "breve";
    for (const painel of $$("[data-painel]")) painel.hidden = painel.dataset.painel !== tela;
    for (const botao of $$("[data-tela]")) {
      if (botao.dataset.tela === chave) botao.setAttribute("aria-current", "page");
      else botao.removeAttribute("aria-current");
    }
    $("[data-cab-titulo]").textContent = titulo;
    if (tela === "breve") $("[data-breve-titulo]").textContent = titulo;
  }

  raiz.addEventListener("click", event => {
    const alvo = event.target.closest("[data-tela], [data-ir]");
    if (alvo) abrir(alvo.dataset.tela || alvo.dataset.ir, alvo.dataset.titulo);
  });

  $("[data-fechar-aviso]")?.addEventListener("click", () => { $("[data-aviso]").hidden = true; });

  for (const grupo of $$(".cc-filtros")) {
    grupo.addEventListener("click", event => {
      const chip = event.target.closest("button");
      if (!chip) return;
      for (const c of grupo.querySelectorAll("button")) c.setAttribute("aria-pressed", String(c === chip));
    });
  }

  const marcar = (el, sobe) => { el.classList.toggle("is-up", !!sobe); el.classList.toggle("is-down", !sobe); };
  const eixoX = eixo => eixo.map(([t, x]) => `<span style="left:${x}%">${t}</span>`).join("");
  const eixoY = vals => vals.map(v => `<span>${v}</span>`).join("");

  function periodo(chave) {
    const d = dados[chave];
    for (const b of $$("[data-periodo]")) b.setAttribute("aria-pressed", String(b.dataset.periodo === chave));
    $("[data-data]").textContent = d.data;
    $("[data-sub]").textContent = d.sub;
    $("[data-comparar]").textContent = d.comparar;
    $("[data-tit-barras]").textContent = d.titBarras;
    $$("[data-leg-a]").forEach(el => { el.textContent = d.legenda[0]; });
    $$("[data-leg-b]").forEach(el => { el.textContent = d.legenda[1]; });
    d.kpis.forEach(([valor, delta, sobe], i) => {
      $(`[data-kpi="${i}"]`).textContent = valor;
      const linha = $(`[data-delta="${i}"]`);
      linha.querySelector("b").textContent = delta;
      linha.querySelector("[data-vs]").textContent = d.vs;
      marcar(linha, sobe);
      $(`[data-spark-linha="${i}"]`).setAttribute("d", d.sparks[i][0]);
      $(`[data-spark-area="${i}"]`).setAttribute("d", d.sparks[i][1]);
    });
    $("[data-barras]").innerHTML = d.barras;
    $('[data-ey="barras"]').innerHTML = eixoY(d.yb);
    $('[data-ey="conv"]').innerHTML = eixoY(d.yc);
    $$("[data-ex]").forEach(el => { el.innerHTML = eixoX(d.eixo); });
    $('[data-conv="a"]').setAttribute("d", d.convA);
    $('[data-conv="area"]').setAttribute("d", d.convArea);
    $('[data-conv="b"]').setAttribute("d", d.convB);
    const ponto = $("[data-conv-ponto]");
    ponto.style.left = d.ponto[0] + "%";
    ponto.style.top = d.ponto[1] + "%";
    ponto.hidden = d.agora === null;
    for (const el of $$("[data-agora-linha]")) {
      el.style.display = d.agora === null ? "none" : "";
      if (d.agora !== null) { el.setAttribute("x1", d.agora); el.setAttribute("x2", d.agora); }
    }
    for (const el of $$("[data-agora-rot]")) {
      el.hidden = d.agora === null;
      if (d.agora !== null) el.style.left = d.agora + "%";
    }
    d.funil.forEach(([, valor, pct, pctTexto, delta, sobe], i) => {
      $(`[data-f-val="${i}"]`).textContent = valor;
      $(`[data-f-bar="${i}"]`).style.width = pct + "%";
      $(`[data-f-pct="${i}"]`).textContent = pctTexto;
      const pill = $(`[data-f-delta="${i}"]`);
      pill.querySelector("b").textContent = delta;
      marcar(pill, sobe);
    });
  }

  for (const b of $$("[data-periodo]")) b.addEventListener("click", () => periodo(b.dataset.periodo));
})();
