async function loadLiveCmsIfAvailable() {
  if (!window.location.protocol.startsWith("http")) return null;
  try {
    const isPreview = new URLSearchParams(window.location.search).get("preview") === "1";
    const endpoint = isPreview ? "/api/cms?mode=preview" : "/api/cms";
    const res = await fetch(endpoint, { credentials: "same-origin", cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function escapeCmsHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function applyCmsContent(cms) {
  if (!cms) return;
  const setHtml = (sel, val) => {
    const el = document.querySelector(sel);
    if (el && val !== undefined) el.innerHTML = val;
  };
  const setText = (sel, val) => {
    const el = document.querySelector(sel);
    if (el && val !== undefined) el.textContent = val;
  };

  if (cms.business) {
    setText(".navbar .brand-name", cms.business.brandName);
    setText(".navbar .brand-sub", cms.business.brandSub);
    setText(".footer .brand-name", cms.business.brandName);
    setText(".footer-brand p", cms.business.footerDescription);
    const waUrl = `https://wa.me/${cms.business.whatsappNumber}`;
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => {
      a.href = waUrl;
    });
    document.querySelectorAll('a[href^="tel:"]').forEach((a) => {
      a.href = `tel:+${cms.business.whatsappNumber}`;
    });
    setText(".contact-link-card strong", cms.business.phoneDisplay);
  }

  if (cms.hero) {
    setText(".hero .eyebrow .desktop-only", cms.hero.eyebrowDesktop);
    setText(".hero .eyebrow .mobile-only", cms.hero.eyebrowMobile);
    setHtml(".hero h1", cms.hero.headline);
    setHtml(".hero .hero-lead.desktop-only", cms.hero.leadDesktop);
    setHtml(".hero .hero-lead.mobile-only", cms.hero.leadMobile);
    if (Array.isArray(cms.hero.trustItems)) {
      const items = document.querySelectorAll(".hero-trust .trust-item");
      cms.hero.trustItems.forEach((t, i) => {
        if (items[i]) {
          items[i].querySelector("strong").textContent = t.value;
          items[i].querySelector("span").textContent = t.label;
        }
      });
    }
    if (Array.isArray(cms.hero.slides)) {
      cms.hero.slides.forEach((s, i) => {
        const img = document.getElementById(`heroSlide${i + 1}`);
        if (img && s.image) {
          img.src = s.image;
          if (s.alt) img.alt = s.alt;
        }
      });
    }
  }

  if (cms.about) {
    setText("#about .about-content h2", cms.about.heading);
    const texts = document.querySelectorAll("#about .about-content .section-text");
    if (texts[0]) texts[0].innerHTML = cms.about.lead;
    if (texts[1]) texts[1].textContent = cms.about.secondaryText;
    setText("#about .about-quote", `“${cms.about.quote}”`);
    const aboutImg1 = document.querySelector("#about .brand-showcase-img");
    if (aboutImg1 && cms.about.primaryImage) aboutImg1.src = cms.about.primaryImage;
    const aboutImg2 = document.querySelector("#about .about-secondary-photo img");
    if (aboutImg2 && cms.about.secondaryImage) aboutImg2.src = cms.about.secondaryImage;
  }

  if (cms.servicesSection && Array.isArray(cms.servicesSection.items)) {
    const cards = document.querySelectorAll("#services .service-card");
    cms.servicesSection.items.forEach((s, i) => {
      if (cards[i]) {
        cards[i].querySelector("h3").textContent = s.title;
        cards[i].querySelector("p").textContent = s.description;
      }
    });
  }

  if (cms.portfolioSection) {
    setText("#portfolio .eyebrow span:last-child", cms.portfolioSection.eyebrow);
    setText("#portfolio h2", cms.portfolioSection.heading);
    const grid = document.getElementById("portfolioGrid");
    if (grid && Array.isArray(cms.portfolioSection.projects)) {
      grid.innerHTML = cms.portfolioSection.projects
        .map(
          (p) => `
          <article class="portfolio-card${p.featured ? " featured" : ""}" data-category="${escapeCmsHtml(p.category)}"
            data-title="${escapeCmsHtml(p.title)}" data-scope="${escapeCmsHtml(p.scope)}"
            role="button" tabindex="0" aria-label="View ${escapeCmsHtml(p.title)}">
            <img src="${escapeCmsHtml(p.image)}" alt="${escapeCmsHtml(p.title)}" loading="lazy" />
            <div class="portfolio-overlay">
              <span class="portfolio-cat">${escapeCmsHtml(p.badge)}</span>
              <h3>${escapeCmsHtml(p.title)}</h3>
              <p>${escapeCmsHtml(p.summary)}</p>
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  if (cms.videosSection) {
    setText("#videos h2", cms.videosSection.heading);
    setText("#videos .section-subtitle", cms.videosSection.subtitle);
    const vGrid = document.querySelector("#videos .video-grid");
    if (vGrid && Array.isArray(cms.videosSection.items)) {
      vGrid.innerHTML = cms.videosSection.items
        .map(
          (v) => `
          <article class="video-card">
            <div class="video-frame">
              <video controls playsinline preload="metadata" poster="${escapeCmsHtml(v.posterUrl)}">
                <source src="${escapeCmsHtml(v.videoUrl)}" type="video/mp4" />
              </video>
            </div>
            <div class="video-meta">
              <span class="video-tag">${escapeCmsHtml(v.tag)}</span>
              <h3>${escapeCmsHtml(v.title)}</h3>
              <p>${escapeCmsHtml(v.description)}</p>
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  if (cms.whyUsSection && Array.isArray(cms.whyUsSection.cards)) {
    const wCards = document.querySelectorAll(".why-us .why-card");
    cms.whyUsSection.cards.forEach((c, i) => {
      if (wCards[i]) {
        wCards[i].querySelector("h3").textContent = c.title;
        wCards[i].querySelector("p").textContent = c.description;
      }
    });
  }

  if (cms.contactSection) {
    setText("#contact .contact-info .section-text", cms.contactSection.description);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const cmsData = await loadLiveCmsIfAvailable();
  if (cmsData) {
    applyCmsContent(cmsData);
  }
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
  const portfolioGrid = document.getElementById("portfolioGrid");
  const getPortfolioCards = () => Array.from(document.querySelectorAll(".portfolio-card"));

  getPortfolioCards().forEach((card) => {
    if (!card.hasAttribute("role")) card.setAttribute("role", "button");
    if (!card.hasAttribute("tabindex")) card.setAttribute("tabindex", "0");
    if (!card.hasAttribute("aria-label") && card.dataset.title) {
      card.setAttribute("aria-label", `View ${card.dataset.title}`);
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      getPortfolioCards().forEach((card) => {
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
    return getPortfolioCards().filter((c) => !c.classList.contains("hidden"));
  }

  function openLightbox(card) {
    if (!lightbox || !card) return;
    const visible = getVisibleCards();
    activeIndex = visible.indexOf(card);
    if (activeIndex < 0) activeIndex = 0;
    updateLightboxContent(visible[activeIndex]);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function updateLightboxContent(card) {
    if (!card) return;
    const img = card.querySelector("img");
    if (img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    lightboxTitle.textContent = card.dataset.title || "";
    lightboxScope.textContent = card.dataset.scope || "";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (portfolioGrid) {
    portfolioGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".portfolio-card");
      if (card) openLightbox(card);
    });
    portfolioGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".portfolio-card");
        if (card) {
          e.preventDefault();
          openLightbox(card);
        }
      }
    });
  }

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

  // Drag-to-scroll for service pills
  const pillBar = document.querySelector(".checkbox-pills");
  if (pillBar) {
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let dragged = false;

    pillBar.addEventListener("mousedown", (e) => {
      isDown = true;
      dragged = false;
      startX = e.pageX - pillBar.offsetLeft;
      scrollStart = pillBar.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
      isDown = false;
    });

    pillBar.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      const x = e.pageX - pillBar.offsetLeft;
      const walk = x - startX;
      if (Math.abs(walk) > 5) dragged = true;
      pillBar.scrollLeft = scrollStart - walk;
    });

    pillBar.addEventListener("click", (e) => {
      if (dragged) {
        e.preventDefault();
        dragged = false;
      }
    }, true);
  }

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
