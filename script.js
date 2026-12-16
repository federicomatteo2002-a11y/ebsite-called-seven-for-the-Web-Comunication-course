/* JAVASCRIPT OF THE MAIN PAGE AND SUBPAGES */

// START: Cookie for username preference (80-cookies)
// From lesson 80 of Ale66's repository, adapted by Gemini
const USER_COOKIE_NAME = "rambaldi_username";

function getCookiePath() {
  const pathname = window.location.pathname || "/";
  if (pathname.endsWith("/")) return pathname;
  const lastSlash = pathname.lastIndexOf("/");
  return lastSlash > 0 ? pathname.slice(0, lastSlash + 1) : "/";
}

function setCookie(cookie_name, cookie_value, cookie_validity_in_days) {
  const d = new Date();
  const now = d.getTime();
  d.setTime(now + (cookie_validity_in_days * 24 * 60 * 60 * 1000));
  const expires = "expires=" + d.toUTCString();
  const cookiePath = getCookiePath();
  document.cookie =
    cookie_name +
    "=" +
    encodeURIComponent(cookie_value) +
    ";" +
    expires +
    ";path=" +
    cookiePath +
    ";SameSite=Lax";
  console.log("ok, I'm setting:", cookie_name, "=", cookie_value);
}

function getCookie(cname) {
  const name = cname + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i += 1) {
    let c = ca[i];
    while (c.charAt(0) === " ") {
      c = c.substring(1);
    }
    if (c.indexOf(name) === 0) {
      return decodeURIComponent(c.substring(name.length, c.length));
    }
  }
  return "";
}

window.setUsernamePreference = function (usernameValue) {
  const cleanName = (usernameValue || "").trim();
  if (!cleanName) return;
  setCookie(USER_COOKIE_NAME, cleanName, 1);
  renderSalutation();
};

function renderSalutation() {
  const salutation = document.getElementById("salutation");
  if (!salutation) return;

  const savedUser = getCookie(USER_COOKIE_NAME);
  if (savedUser) {
    salutation.textContent = `Hello ${savedUser}, good to see you again!`;
  } else {
    salutation.textContent = "First visit — default palette applied.";
  }
}
// END: Cookie for username preference

// START: Simple A/B testing variant with cookie persistence
// Origin: Ale66's GitHub repository (84-ab-testing), modified by Google Gemini
const AB_GROUP_COOKIE_NAME = "rambaldi_ab_group";

function randAssign() {
  return Math.random() >= 0.5 ? "A" : "B";
}

function assignAbGroup() {
  if (typeof getCookie === "function") {
    const existingGroup = getCookie(AB_GROUP_COOKIE_NAME);
    if (existingGroup === "A" || existingGroup === "B") {
      return existingGroup;
    }
  }

  const assignedGroup = randAssign();
  if (typeof setCookie === "function") {
    setCookie(AB_GROUP_COOKIE_NAME, assignedGroup, 30);
  }
  return assignedGroup;
}

function applyAbVariant(group) {
  document.documentElement.dataset.abGroup = group;

  const ctaLink = document.querySelector(".hero-text .hero-cta");
  if (
    ctaLink &&
    (ctaLink.textContent.trim() === "Discover" ||
      ctaLink.textContent.trim() === "Discover the collection")
  ) {
    ctaLink.textContent = group === "A" ? "Discover the collection" : "Discover";
  }

  const statusEl = document.getElementById("abTestStatus");
  if (statusEl) {
    statusEl.textContent = `A/B test group: ${group} — active CTA: "${ctaLink ? ctaLink.textContent : "Discover"}"`;
  }
}
// END: Simple A/B testing variant with cookie persistence

// START: Search catalog data for live filtering across all pages
// Created with Google Gemini so typing or clicking brand tabs populates results consistently
const SEARCH_CATALOG = [
  {
    name: "Evening Footwear Edit",
    brand: "GIUSEPPE RAMBALDI",
    category: "women footwear shoes heels black",
    href: "women.html",
    image: "https://plus.unsplash.com/premium_photo-1711051513016-72baa1035293?fm=jpg&q=80&w=800&h=960&fit=crop"
  },
  {
    name: "Tailored Leather Loafers",
    brand: "GIUSEPPE RAMBALDI",
    category: "men footwear shoes loafers leather black",
    href: "men.html",
    image: "https://plus.unsplash.com/premium_photo-1670984281009-863453504c52?fm=jpg&q=80&w=800&h=960&fit=crop"
  },
  {
    name: "Minimalist Structured Bag",
    brand: "ATELIER",
    category: "women bags handbag leather black",
    href: "collections.html",
    image: "https://plus.unsplash.com/premium_photo-1681498856888-2f3552c0b189?fm=jpg&q=80&w=800&h=960&fit=crop"
  },
  {
    name: "Matte Black Leather Tote",
    brand: "ATELIER",
    category: "men bags tote leather black",
    href: "collections.html",
    image: "https://plus.unsplash.com/premium_photo-1671028547411-12a7fb233ddd?fm=jpg&q=80&w=800&h=960&fit=crop"
  },
  {
    name: "Our Table Selection",
    brand: "STUDIO",
    category: "home objects table dining living",
    href: "home-objects.html",
    image: "https://ilziyokwyxmiwigugrcl.supabase.co/storage/v1/object/public/admin-uploads/stories/1791446282079-71pqx1s.png"
  }
];
// END: Search catalog data

document.addEventListener("DOMContentLoaded", function () {
  /* Navigation bar scroll state */
  const navbar = document.querySelector(".navigationbar");
  if (navbar) {
    window.addEventListener(
      "scroll",
      function () {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
      },
      { passive: true }
    );
  }

  /* Search overlay open, close, live input filtering, and brand tabs */
  // Adapted from Stack Overflow search overlay concept with Google Gemini
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const closeSearch = document.getElementById("closeSearch");
  const brandTabs = document.getElementById("brandTabs");
  const productsGrid = document.getElementById("productsGrid");
  const searchTriggers = document.querySelectorAll('a[href="#searchOverlay"], #openSearchLink');
  const pageGalleryCards = document.querySelectorAll(".search-gallery__card");
  const legacyGalleryItems = document.querySelectorAll(".gallery__item");

  let selectedBrand = "ALL";
  let lastTriggerEl = null;

  function renderProductsGrid(query, brand) {
    if (!productsGrid) return;

    const cleanQuery = query.trim().toLowerCase();
    const shouldShowCatalog = cleanQuery.length > 0 || brand !== "ALL";

    if (!shouldShowCatalog) {
      productsGrid.innerHTML = "";
      return;
    }

    const matches = SEARCH_CATALOG.filter(function (item) {
      const matchesBrand = brand === "ALL" || item.brand.toUpperCase() === brand;
      const haystack = `${item.name} ${item.brand} ${item.category}`.toLowerCase();
      const matchesText = !cleanQuery || haystack.includes(cleanQuery);
      return matchesBrand && matchesText;
    });

    if (matches.length === 0) {
      productsGrid.innerHTML = "<p>No matching items found. Try another keyword or brand.</p>";
      return;
    }

    productsGrid.innerHTML = matches
      .map(function (item) {
        return `
          <a href="${item.href}" class="search-gallery__card">
            <div class="search-gallery__media">
              <img src="${item.image}" alt="${item.name}" class="search-gallery__img-main" loading="lazy">
            </div>
            <div class="search-gallery__meta">
              <span class="search-gallery__brand">${item.brand}</span>
              <span class="search-gallery__name">${item.name}</span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function filterSearchOverlay() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    pageGalleryCards.forEach(function (card) {
      const brandEl = card.querySelector(".search-gallery__brand");
      const nameEl = card.querySelector(".search-gallery__name");
      const cardBrand = brandEl ? brandEl.textContent.trim().toUpperCase() : "";
      const cardText = `${cardBrand} ${nameEl ? nameEl.textContent : ""}`.toLowerCase();

      const matchesBrand = selectedBrand === "ALL" || cardBrand === selectedBrand;
      const matchesQuery = !query || cardText.includes(query);

      card.hidden = !(matchesBrand && matchesQuery);
    });

    legacyGalleryItems.forEach(function (item) {
      const img = item.querySelector("img");
      const altText = img ? img.alt.toLowerCase() : "";
      const matchesQuery = !query || altText.includes(query);
      item.style.display = matchesQuery ? "" : "none";
    });

    renderProductsGrid(query, selectedBrand);
  }

  if (searchOverlay) {
    function openSearchOverlay(event) {
      if (event) {
        event.preventDefault();
        lastTriggerEl = event.currentTarget;
      }
      searchOverlay.hidden = false;
      searchOverlay.classList.add("is-open", "active", "open");
      filterSearchOverlay();
      if (searchInput) {
        searchInput.focus();
      }
    }

    function closeSearchOverlay() {
      searchOverlay.hidden = true;
      searchOverlay.classList.remove("is-open", "active", "open");
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    }

    searchTriggers.forEach(function (link) {
      link.addEventListener("click", openSearchOverlay);
    });

    if (closeSearch) {
      closeSearch.addEventListener("click", closeSearchOverlay);
    }

    if (searchInput) {
      searchInput.addEventListener("input", filterSearchOverlay);
    }

    if (brandTabs) {
      brandTabs.querySelectorAll("button[data-brand]").forEach(function (tabBtn) {
        tabBtn.addEventListener("click", function () {
          brandTabs.querySelectorAll("button").forEach(function (btn) {
            btn.classList.remove("active");
          });
          tabBtn.classList.add("active");
          selectedBrand = (tabBtn.getAttribute("data-brand") || "ALL").toUpperCase();
          filterSearchOverlay();
        });
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !searchOverlay.hidden) {
        closeSearchOverlay();
      }
    });
  }

  /* Promo modal */
  const promoModal = document.getElementById("promoModal");
  const closePromoModal = document.getElementById("closePromoModal");

  if (promoModal) {
    function openModal() {
      promoModal.classList.add("is-open");
    }

    function closeModal() {
      promoModal.classList.remove("is-open");
    }

    openModal();

    if (closePromoModal) {
      closePromoModal.addEventListener("click", closeModal);
    }

    promoModal.addEventListener("click", function (event) {
      if (event.target === promoModal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && promoModal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /* Carousel horizontal navigation */
  const track = document.getElementById("carouselTrack");
  const carouselPrevBtn = document.getElementById("carouselPrev");
  const carouselNextBtn = document.getElementById("carouselNext");

  if (track && carouselPrevBtn && carouselNextBtn) {
    function getScrollStep() {
      const firstSlide = track.querySelector(".slide");
      if (!firstSlide) return 300;
      const computedGap = parseFloat(window.getComputedStyle(track).gap);
      const gap = Number.isFinite(computedGap) ? computedGap : 16;
      return firstSlide.getBoundingClientRect().width + gap;
    }

    carouselPrevBtn.addEventListener("click", function () {
      track.scrollBy({
        left: -getScrollStep(),
        behavior: "smooth"
      });
    });

    carouselNextBtn.addEventListener("click", function () {
      track.scrollBy({
        left: getScrollStep(),
        behavior: "smooth"
      });
    });
  }

  /* Announcement bar switcher with continuous auto-rotate */
  const announcements = [
    "Orders placed between 17/11/2026 and 23/12/2026 can be returned until 12/01/2027",
    "Complimentary delivery and exclusive seasonal selection on Giuseppe Rambaldi"
  ];

  const counterEl = document.getElementById("announcementCounter");
  const prevAnnouncementBtn = document.getElementById("prevAnnouncement");
  const nextAnnouncementBtn = document.getElementById("nextAnnouncement");
  const marqueeEl = document.querySelector(".announcement-marquee");
  const textEls = document.querySelectorAll(".announcement-marquee .announcement-text");

  if (textEls.length && announcements.length > 0) {
    let currentIndex = 0;
    let autoTimer = null;

    function restartMarqueeAnimation() {
      if (!marqueeEl) return;
      marqueeEl.style.animation = "none";
      void marqueeEl.offsetWidth;
      marqueeEl.style.animation = "";
    }

    function renderAnnouncement() {
      const message = announcements[currentIndex];
      textEls.forEach(function (el) {
        el.textContent = message;
      });
      if (counterEl) {
        counterEl.textContent = `${currentIndex + 1} / ${announcements.length}`;
      }
      restartMarqueeAnimation();
    }

    function showNextAnnouncement() {
      currentIndex = (currentIndex + 1) % announcements.length;
      renderAnnouncement();
    }

    function showPrevAnnouncement() {
      currentIndex = (currentIndex - 1 + announcements.length) % announcements.length;
      renderAnnouncement();
    }

    function startAutoRotate() {
      if (autoTimer !== null) {
        window.clearInterval(autoTimer);
      }
      autoTimer = window.setInterval(showNextAnnouncement, 6000);
    }

    if (prevAnnouncementBtn) {
      prevAnnouncementBtn.addEventListener("click", function () {
        showPrevAnnouncement();
        startAutoRotate();
      });
    }

    if (nextAnnouncementBtn) {
      nextAnnouncementBtn.addEventListener("click", function () {
        showNextAnnouncement();
        startAutoRotate();
      });
    }

    renderAnnouncement();
    startAutoRotate();
  }

  /* Visitor username cookie form on homepage */
  const visitorNameInput = document.getElementById("visitorNameInput");
  const saveVisitorNameBtn = document.getElementById("saveVisitorNameBtn");
  const usernameCookieForm = document.getElementById("usernameCookieForm");

  if (visitorNameInput) {
    const savedVisitor = getCookie(USER_COOKIE_NAME);
    if (savedVisitor) {
      visitorNameInput.value = savedVisitor;
    }
  }

  function handleSaveVisitorName() {
    if (!visitorNameInput || typeof window.setUsernamePreference !== "function") return;
    const cleanName = visitorNameInput.value.trim();
    if (cleanName) {
      window.setUsernamePreference(cleanName);
    }
  }

  if (usernameCookieForm) {
    usernameCookieForm.addEventListener("submit", function (event) {
      event.preventDefault();
      handleSaveVisitorName();
    });
  } else if (saveVisitorNameBtn) {
    saveVisitorNameBtn.addEventListener("click", handleSaveVisitorName);
  }

  /* Smooth back-to-top animation over several seconds */
  const backToTopLinks = document.querySelectorAll('a[href="#top"], a[href$="#top"]');
  if (backToTopLinks.length > 0) {
    function smoothScrollToTop(durationMs) {
      const startY = window.scrollY || window.pageYOffset || 0;
      if (startY <= 0) return;

      const startTime = performance.now();
      let cancelled = false;

      function cancelScroll() {
        cancelled = true;
        window.removeEventListener("wheel", cancelScroll, { passive: true });
        window.removeEventListener("touchstart", cancelScroll, { passive: true });
      }

      window.addEventListener("wheel", cancelScroll, { passive: true });
      window.addEventListener("touchstart", cancelScroll, { passive: true });

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function step(now) {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo(0, Math.round(startY * (1 - eased)));

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          cancelScroll();
        }
      }

      window.requestAnimationFrame(step);
    }

    backToTopLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        const href = link.getAttribute("href") || "";
        const currentFile = window.location.pathname.split("/").pop();
        const isSamePageTop =
          href === "#top" || (currentFile && href.startsWith(currentFile + "#top"));
        if (!isSamePageTop && href !== "#top") return;

        event.preventDefault();
        smoothScrollToTop(2400);
      });
    });
  }

  /* Saved cookie preference & salutation */
  console.log("Now, the available cookies are:", document.cookie);
  renderSalutation();

  /* A/B test variant initialization */
  const activeGroup = assignAbGroup();
  applyAbVariant(activeGroup);
});
