(() => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const statusEl = document.getElementById("copy-status");
  const storageKey = "kinga-fafara-theme";

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (toggleBtn) {
      toggleBtn.textContent = theme === "dark" ? "Jasny motyw" : "Ciemny motyw";
    }
  };

  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    applyTheme("dark");
  }

  toggleBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(storageKey, next);
    applyTheme(next);
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(text);
        if (statusEl) statusEl.textContent = `Skopiowano: ${text}`;
      } catch {
        if (statusEl) statusEl.textContent = `Skopiuj ręcznie: ${text}`;
      }
    });
  });
})();
