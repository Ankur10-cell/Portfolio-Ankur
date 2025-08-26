// Theme + Section Active Link handling

(function(){
  const docEl = document.documentElement;
  const storageKey = "ankur-theme"; // 'light' | 'dark'
  const btn = document.getElementById("themeToggle");

  // Initial: from storage or prefers-color-scheme
  const saved = localStorage.getItem(storageKey);
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initial = saved || (prefersLight ? "light" : "dark");
  docEl.setAttribute("data-theme", initial);

  // Toggle handler
  if (btn) {
    btn.addEventListener("click", () => {
      const current = docEl.getAttribute("data-theme") === "light" ? "dark" : "light";
      docEl.setAttribute("data-theme", current);
      localStorage.setItem(storageKey, current);
    });
  }

  // Active nav link on scroll (IntersectionObserver)
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("#navLinks a");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute("id");
      const link = document.querySelector(`#navLinks a[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.remove("active"));
        link?.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 });
  sections.forEach(sec => obs.observe(sec));
})();
