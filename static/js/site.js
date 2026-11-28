(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const backToTop = document.getElementById("back-to-top");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (_) {
      // The site remains usable when browser storage is disabled.
    }

    if (themeToggle) {
      const nextLabel = theme === "dark" ? "Bật giao diện sáng" : "Bật giao diện tối";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.setAttribute("title", nextLabel);
    }
  }

  if (themeToggle) {
    setTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    themeToggle.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  if (backToTop) {
    const updateBackToTop = function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 360);
    };

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", function () {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  const filters = document.querySelector("[data-archive-filters]");
  const archive = document.querySelector("[data-post-archive]");
  if (!filters || !archive) return;

  const cards = Array.from(archive.querySelectorAll("[data-topic]"));
  const buttons = Array.from(filters.querySelectorAll("[data-filter]"));
  const status = document.querySelector("[data-archive-status]");
  const validTopics = new Set(buttons.map(function (button) {
    return button.dataset.filter;
  }));

  function applyFilter(topic, updateUrl) {
    const selected = validTopics.has(topic) ? topic : "all";
    let visibleCount = 0;

    cards.forEach(function (card) {
      const visible = selected === "all" || card.dataset.topic === selected;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
    });

    if (status) {
      status.textContent = selected === "all"
        ? visibleCount + " ghi chú"
        : visibleCount + " ghi chú trong chủ đề đã chọn";
    }

    if (updateUrl) {
      const url = new URL(window.location.href);
      if (selected === "all") url.searchParams.delete("topic");
      else url.searchParams.set("topic", selected);
      window.history.pushState({}, "", url);
    }
  }

  filters.addEventListener("click", function (event) {
    const button = event.target.closest("[data-filter]");
    if (button) applyFilter(button.dataset.filter, true);
  });

  window.addEventListener("popstate", function () {
    applyFilter(new URLSearchParams(window.location.search).get("topic") || "all", false);
  });

  applyFilter(new URLSearchParams(window.location.search).get("topic") || "all", false);
})();
