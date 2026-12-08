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

})();
