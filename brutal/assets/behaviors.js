/*! BRUTAL behaviors - optional, dependency-free. Load with <script src defer>.
 *
 *  data-nb-open="id"     opens the <dialog id> (modal or drawer)
 *  data-nb-close         closes the closest <dialog>
 *  data-nb-theme-toggle  switches light/dark and remembers the choice
 *  .nb-tabs              ARIA tabs with arrow-key support
 *  .nb-dropdown          closes on Escape, outside click or selection
 *  .nb-tooltip           can be dismissed with Escape
 *  nbToast(message, { tone: "success", duration: 5000 })   duration 0 = stays
 */
(function () {
  "use strict";

  function closeDropdowns(except) {
    document.querySelectorAll("details.nb-dropdown[open]").forEach(function (d) {
      if (d !== except) d.open = false;
    });
  }

  function selectTab(tab) {
    var root = tab.closest(".nb-tabs");
    root.querySelectorAll('[role="tab"]').forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
  }

  var THEME_KEY = "brutal-theme";
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      if (document.querySelector("[data-nb-theme-toggle]")) root.dataset.theme = saved;
    }
  } catch (e) {}

  function toggleTheme() {
    var dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-nb-theme-toggle]")) toggleTheme();

    var opener = e.target.closest("[data-nb-open]");
    if (opener) {
      var dialog = document.getElementById(opener.dataset.nbOpen);
      if (dialog && !dialog.open) dialog.showModal();
    }
    var closer = e.target.closest("[data-nb-close]");
    if (closer && closer.closest("dialog")) closer.closest("dialog").close();

    var tab = e.target.closest('.nb-tabs [role="tab"]');
    if (tab) selectTab(tab);

    var dropdown = e.target.closest("details.nb-dropdown");
    var picked = e.target.closest(".nb-dropdown__panel :is(a, button)");
    closeDropdowns(picked ? null : dropdown);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var open = document.querySelector("details.nb-dropdown[open]");
      if (open) { open.open = false; open.querySelector("summary").focus(); }
      document.querySelectorAll(".nb-tooltip:is(:hover, :focus-within)").forEach(function (t) {
        t.classList.add("is-dismissed");
        t.addEventListener("mouseleave", restore);
        t.addEventListener("focusout", restore);
      });
    }
    var tab = e.target.closest && e.target.closest('.nb-tabs [role="tab"]');
    if (!tab) return;
    var tabs = Array.prototype.slice.call(tab.parentElement.querySelectorAll('[role="tab"]'));
    var i = tabs.indexOf(tab);
    var next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    var target = tabs[(next + tabs.length) % tabs.length];
    selectTab(target);
    target.focus();
  });

  function restore(e) { e.currentTarget.classList.remove("is-dismissed"); }

  window.nbToast = function (message, options) {
    var o = options || {};
    var region = document.querySelector(".nb-toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "nb-toast-region";
      region.setAttribute("role", "status");
      document.body.appendChild(region);
    }
    var toast = document.createElement("div");
    toast.className = "nb-toast" + (o.tone ? " nb-tone-" + o.tone : "");
    var text = document.createElement("span");
    text.textContent = message;
    var close = document.createElement("button");
    close.type = "button";
    close.className = "nb-btn nb-btn--sm";
    close.textContent = "✕";
    close.setAttribute("aria-label", "Dismiss");
    close.addEventListener("click", function () { toast.remove(); });
    toast.append(text, close);
    region.appendChild(toast);
    var duration = o.duration === undefined ? 5000 : o.duration;
    if (duration) setTimeout(function () {
      if (!toast.contains(document.activeElement)) toast.remove();
    }, duration);
    return toast;
  };
})();
