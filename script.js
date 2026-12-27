document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Adaptive navbar theme based on background section
  const navbar = document.getElementById("navbar");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const themedBands = [
    { el: document.getElementById("hero"), theme: "dark", navId: "" },
    { el: document.querySelector(".spaces-strip"), theme: "light", navId: "" },
    { el: document.getElementById("about"), theme: "light", navId: "about" },
    { el: document.getElementById("services"), theme: "sage", navId: "services" },
    { el: document.getElementById("portfolio"), theme: "light", navId: "portfolio" },
    { el: document.getElementById("videos"), theme: "sage", navId: "videos" },
    { el: document.getElementById("process"), theme: "light", navId: "process" },
    { el: document.querySelector(".why-us"), theme: "dark", navId: "" },
    { el: document.getElementById("contact"), theme: "light", navId: "contact" },
    { el: document.querySelector(".footer"), theme: "dark", navId: "" },
  ].filter((b) => b.el);

  function updateAdaptiveHeader() {
    if (!navbar) return;
    if (window.scrollY <= 16) {
      navbar.classList.remove("scrolled");
      navbar.setAttribute("data-header-theme", "hero");
      navLinks.forEach((a) => a.classList.remove("active"));
      return;
    }

    navbar.classList.add("scrolled");
    const probeY = 44;
    let currentTheme = "light";
    let activeNavId = "";

    for (const band of themedBands) {
      const rect = band.el.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        currentTheme = band.theme;
        activeNavId = band.navId;
        break;
      }
    }

    navbar.setAttribute("data-header-theme", currentTheme);
    navLinks.forEach((a) => {
      const hrefId = (a.getAttribute("href") || "").replace("#", "");
      a.classList.toggle("active", Boolean(activeNavId && hrefId === activeNavId));
    });
  }

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          updateAdaptiveHeader();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateAdaptiveHeader();

  // Mobile menu toggle
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link, .mobile-cta");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
        mobileMenu.setAttribute("aria-hidden", "true");
      });
    });
  }

  // Hero slider
  const heroSlides = [
    {
      el: document.getElementById("heroSlide1"),
      title: "Double-Height Residence — Marble Cladding & Turnkey Civil",
    },
    {
      el: document.getElementById("heroSlide2"),
      title: "Minimalist Residence — Ceiling, Woodwork & Lighting",
    },
  ];
  const heroDots = document.querySelectorAll(".hero-dot");
  const heroCaption = document.getElementById("heroCaptionTitle");
  let currentHero = 0;

  function showHeroSlide(index) {
    heroSlides.forEach((slide, i) => {
      if (slide.el) {
        slide.el.classList.toggle("active", i === index);
      }
    });
    heroDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
    if (heroCaption && heroSlides[index]) {
      heroCaption.textContent = heroSlides[index].title;
    }
    currentHero = index;
  }

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slide);
      showHeroSlide(idx);
    });
  });

  setInterval(() => {
    const next = (currentHero + 1) % heroSlides.length;
    showHeroSlide(next);
  }, 5500);

  // Portfolio filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioCards = Array.from(document.querySelectorAll(".portfolio-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      portfolioCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxScope = document.getElementById("lightboxScope");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let activeIndex = 0;

  function getVisibleCards() {
    return portfolioCards.filter((c) => !c.classList.contains("hidden"));
  }

  function openLightbox(card) {
    const visible = getVisibleCards();
    activeIndex = visible.indexOf(card);
    updateLightboxContent(visible[activeIndex]);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function updateLightboxContent(card) {
    if (!card) return;
    const img = card.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = card.dataset.title || "";
    lightboxScope.textContent = card.dataset.scope || "";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  portfolioCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      const visible = getVisibleCards();
      activeIndex = (activeIndex - 1 + visible.length) % visible.length;
      updateLightboxContent(visible[activeIndex]);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      const visible = getVisibleCards();
      activeIndex = (activeIndex + 1) % visible.length;
      updateLightboxContent(visible[activeIndex]);
    });
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lightboxPrev) lightboxPrev.click();
    if (e.key === "ArrowRight" && lightboxNext) lightboxNext.click();
  });

  // Consultation form
  const quoteForm = document.getElementById("quoteForm");
  const formStatus = document.getElementById("formStatus");

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const spaceType = document.getElementById("spaceType").value;
      const location = document.getElementById("location").value.trim() || "Mumbai";
      const notes = document.getElementById("notes").value.trim();
      const selectedServices = Array.from(
        quoteForm.querySelectorAll('input[name="services"]:checked')
      ).map((cb) => cb.value);

      if (!name || !phone) {
        formStatus.textContent = "Please enter your name and phone number so we can reach you.";
        formStatus.className = "form-status error";
        return;
      }

      const messageLines = [
        `Hello Hemant Interior, I would like a free site visit & estimate.`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Space Type: ${spaceType}`,
        `Location: ${location}`,
        `Services: ${selectedServices.length ? selectedServices.join(", ") : "Full Turnkey"}`,
      ];
      if (notes) {
        messageLines.push(`Details: ${notes}`);
      }

      const waUrl = `https://wa.me/919321149639?text=${encodeURIComponent(messageLines.join("\n"))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      formStatus.textContent = `Thank you, ${name}! Opening WhatsApp to send your ${spaceType} inquiry to our team (+91 93211 49639).`;
      formStatus.className = "form-status success";
      quoteForm.reset();
    });
  }

  // Scroll-reveal animations with staggered delays
  const revealGroups = [
    ".spaces-grid .space-pill",
    ".about-media, .about-content",
    ".section-header",
    ".services-grid .service-card",
    ".portfolio-top",
    ".portfolio-grid .portfolio-card",
    ".video-grid .video-card",
    ".process-grid .process-step",
    ".why-left, .why-cards .why-card",
    ".contact-info, .contact-form-wrap",
  ];

  const revealTargets = [];
  revealGroups.forEach((selector) => {
    const els = document.querySelectorAll(selector);
    els.forEach((el, idx) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${Math.min(idx * 80, 320)}ms`);
      revealTargets.push(el);
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }
});
