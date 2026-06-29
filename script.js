/* Building Routines — buildingroutines.com */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  revealEls.forEach((el) => {
    const delay = el.getAttribute("data-reveal-delay");
    if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
  });
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- animated counters ---------- */
  const counters = document.querySelectorAll("[data-count]");
  const runCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    if (reducedMotion || target === 0) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target) + (t === 1 ? suffix : "");
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- animate score ring + HR zones when visible ---------- */
  const animatable = document.querySelectorAll(".ring, .zones");
  if ("IntersectionObserver" in window) {
    const animObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            animObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    animatable.forEach((el) => animObserver.observe(el));
  } else {
    animatable.forEach((el) => el.classList.add("animate"));
  }

  /* ---------- feature explorer tabs ---------- */
  const tabs = Array.from(document.querySelectorAll(".etab"));
  const panels = Array.from(document.querySelectorAll("[data-screen-panel]"));
  let autoRotateTimer = null;
  let activeIndex = 0;

  const selectTab = (index) => {
    activeIndex = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const isActive = i === activeIndex;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    const screenName = tabs[activeIndex].dataset.screen;
    panels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.screenPanel === screenName);
    });
  };

  const stopAutoRotate = () => {
    if (autoRotateTimer) {
      clearInterval(autoRotateTimer);
      autoRotateTimer = null;
    }
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      stopAutoRotate(); // user took control — stop the slideshow
      selectTab(i);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        stopAutoRotate();
        selectTab(activeIndex + 1);
        tabs[activeIndex].focus();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        stopAutoRotate();
        selectTab(activeIndex - 1);
        tabs[activeIndex].focus();
      }
    });
  });

  // Gently rotate through screens until the user interacts
  if (tabs.length && !reducedMotion) {
    autoRotateTimer = setInterval(() => selectTab(activeIndex + 1), 5000);
  }

  /* ---------- billing toggle ---------- */
  const billingButtons = document.querySelectorAll(".bt-opt");
  const priceFields = document.querySelectorAll("[data-monthly][data-annual]");
  billingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const period = btn.dataset.period;
      billingButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      priceFields.forEach((field) => {
        field.textContent = field.dataset[period];
      });
    });
  });

  /* ---------- live heart-rate ticker ---------- */
  const hrEls = document.querySelectorAll("[data-hr]");
  if (hrEls.length && !reducedMotion) {
    let hr = 142;
    setInterval(() => {
      // random walk between 128 and 156, like a real working set
      hr += Math.round(Math.random() * 8 - 4);
      hr = Math.max(128, Math.min(156, hr));
      hrEls.forEach((el) => (el.textContent = hr));
    }, 2200);
  }

  /* ---------- nav: scrolled state, mobile menu, scrollspy ---------- */
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = document.querySelector(".nav-burger");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  const sections = Array.from(document.querySelectorAll("section[id]"));
  const linkFor = {};
  document.querySelectorAll(".nav-links a[href^='#']").forEach((a) => {
    linkFor[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = linkFor[entry.target.id];
          if (!link) return;
          if (entry.isIntersecting) {
            Object.values(linkFor).forEach((a) => a.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => spyObserver.observe(s));
  }

  /* ---------- footer year ---------- */
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
