(function () {
  const menuButton = document.querySelector("[data-menu-button]");
  const menuPanel = document.querySelector("[data-menu-panel]");

  if (menuButton && menuPanel) {
    menuButton.addEventListener("click", function () {
      const open = menuPanel.classList.toggle("hidden") === false;
      menuButton.setAttribute("aria-expanded", String(open));
    });
  }

  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav-link]").forEach(function (link) {
    const href = link.getAttribute("href") || "";
    if (href.endsWith(current)) {
      link.setAttribute("aria-current", "page");
      link.classList.add("text-leaf");
    }
  });

  const sampleBar = document.querySelector("[data-sample-bar]");
  if (sampleBar && window.self === window.top) {
    sampleBar.hidden = false;
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      const copyId = button.getAttribute("data-copy");
      const target = copyId ? document.querySelector("#" + copyId) : null;
      if (!target) return;
      const text = target.textContent.trim();
      const original = button.textContent;
      function markCopied() {
        button.textContent = "已複製";
        window.setTimeout(function () {
          button.textContent = original;
        }, 1600);
      }
      function fallbackCopy() {
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.left = "-9999px";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        document.body.removeChild(field);
        markCopied();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  });

  const compareRoot = document.querySelector("[data-compare]");
  if (!compareRoot) return;

  const frames = compareRoot.querySelectorAll("[data-preview]");
  const panes = compareRoot.querySelectorAll("[data-pane]");
  const modeButtons = compareRoot.querySelectorAll("[data-mode]");
  const deviceButtons = compareRoot.querySelectorAll("[data-device]");
  const grid = compareRoot.querySelector("[data-compare-grid]");

  function setPressed(buttons, active) {
    buttons.forEach(function (button) {
      const on = button === active;
      button.setAttribute("aria-pressed", String(on));
      button.classList.toggle("bg-leaf", on);
      button.classList.toggle("text-white", on);
      button.classList.toggle("bg-paper", !on);
      button.classList.toggle("text-moss", !on);
    });
  }

  modeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const mode = button.getAttribute("data-mode");
      setPressed(modeButtons, button);
      panes.forEach(function (pane) {
        const id = pane.getAttribute("data-pane");
        pane.hidden = mode !== "both" && mode !== id;
      });
      if (grid) {
        grid.classList.toggle("md:grid-cols-2", mode === "both");
        grid.classList.toggle("md:grid-cols-1", mode !== "both");
      }
    });
  });

  deviceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const phone = button.getAttribute("data-device") === "phone";
      setPressed(deviceButtons, button);
      frames.forEach(function (frame) {
        frame.classList.toggle("is-phone", phone);
      });
    });
  });
})();
