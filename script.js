/* JAVASCRIPT OF THE MAIN PAGE */
/* Script for the pop up timer */
/* Adapted from W3Schools how-to popup pattern and refined with Google Gemini */
setTimeout(function () {
  const popup = document.getElementById("myPopup");
  if (popup) {
    popup.classList.add("show");
  }
}, 3000);

/* Adapted from W3Schools how-to popup pattern and refined with Google Gemini */
function closePopup() {
  const popup = document.getElementById("myPopup");
  if (popup) {
    popup.classList.remove("show");
  }
}

/* Code given by Gemini to make the navigation bar change color when scrolling down the page. */

const navbar = document.querySelector(".navigationbar");

window.addEventListener("scroll", () => {
  if (!navbar) return;
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}, { passive: true });

/* Search overlay open and close */

document.addEventListener("DOMContentLoaded", function () {
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const closeSearch = document.getElementById("closeSearch");
  const searchTriggers = document.querySelectorAll('a[href="#searchOverlay"], #openSearchLink');

  if (!searchOverlay) return;

  function openSearchOverlay(event) {
    if (event) {
      event.preventDefault();
    }
    searchOverlay.hidden = false;
    searchOverlay.classList.add("is-open", "active", "open");
    if (searchInput) {
      searchInput.focus();
    }
  }

  function closeSearchOverlay() {
    searchOverlay.hidden = true;
    searchOverlay.classList.remove("is-open", "active", "open");
  }

  searchTriggers.forEach(function (link) {
    link.addEventListener("click", openSearchOverlay);
  });

  if (closeSearch) {
    closeSearch.addEventListener("click", closeSearchOverlay);
  }
});

/* Javascript for the promo modal  */
/* Created with Google Gemini for the promotional modal window */

document.addEventListener("DOMContentLoaded", function () {
  const promoModal = document.getElementById("promoModal");
  const closePromoModal = document.getElementById("closePromoModal");

  if (!promoModal) return;

  // Mostra la finestra (puoi collegarla a un pulsante o aprirla al caricamento)
  function openModal() {
    promoModal.classList.add("is-open");
  }

  function closeModal() {
    promoModal.classList.remove("is-open");
  }

  // Esempio: apertura automatica dopo un breve istante (rimuovilo se preferisci aprirla da un bottone)
  openModal();

  if (closePromoModal) {
    closePromoModal.addEventListener("click", closeModal);
  }

  // Chiude se clicchi sullo sfondo scuro fuori dalla card
  promoModal.addEventListener("click", function (event) {
    if (event.target === promoModal) {
      closeModal();
    }
  });
});

// Carousel horizontal navigation script
// Created with Google Gemini for horizontal track scrolling
(function () {
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");

  if (!track || !prevBtn || !nextBtn) {
    return;
  }

  function getScrollStep() {
    const firstSlide = track.querySelector(".slide");
    const gap = 16;
    if (!firstSlide) {
      return 300;
    }
    return firstSlide.getBoundingClientRect().width + gap;
  }

  prevBtn.addEventListener("click", function () {
    track.scrollBy({
      left: -getScrollStep(),
      behavior: "smooth"
    });
  });

  nextBtn.addEventListener("click", function () {
    track.scrollBy({
      left: getScrollStep(),
      behavior: "smooth"
    });
  });
})();

/* Announcement bar switcher with auto-rotate created with Google Gemini */
document.addEventListener("DOMContentLoaded", function () {
  const announcements = [
    "Orders placed between 17/11/2026 and 23/12/2026 can be returned until 12/01/2027",
    "Complimentary delivery and exclusive seasonal selection on Giuseppe Rambaldi"
  ];

  const barEl = document.querySelector(".announcement-bar");
  const counterEl = document.getElementById("announcementCounter");
  const prevBtn = document.getElementById("prevAnnouncement");
  const nextBtn = document.getElementById("nextAnnouncement");
  const textEls = document.querySelectorAll(".announcement-marquee .announcement-text");

  if (!textEls.length || announcements.length === 0) return;

  let currentIndex = 0;
  let autoTimer = null;

  function renderAnnouncement() {
    const message = announcements[currentIndex];
    textEls.forEach(function (el) {
      el.textContent = message;
    });
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${announcements.length}`;
    }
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
    stopAutoRotate();
    autoTimer = window.setInterval(showNextAnnouncement, 6000);
  }

  function stopAutoRotate() {
    if (autoTimer !== null) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      showPrevAnnouncement();
      startAutoRotate();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      showNextAnnouncement();
      startAutoRotate();
    });
  }

  if (barEl) {
    barEl.addEventListener("mouseenter", stopAutoRotate);
    barEl.addEventListener("mouseleave", startAutoRotate);
  }

  renderAnnouncement();
  startAutoRotate();
});

// START: Cookies for username and background color preference (80-cookies)
// From lesson 80 of Ale66's repository, adapted by Gemini
const BG_COOKIE_NAME = "rambaldi_bg_color";
const USER_COOKIE_NAME = "rambaldi_username";
const SEASON_COOKIE_NAME = "rambaldi_season_theme";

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
  document.cookie = cookie_name + "=" + encodeURIComponent(cookie_value) + ";" + expires + ";path=" + cookiePath + ";SameSite=Lax";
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

function isValidCssColor(value) {
  if (!value || typeof value !== "string") return false;
  const testEl = document.createElement("div");
  testEl.style.backgroundColor = "";
  testEl.style.backgroundColor = value.trim();
  return testEl.style.backgroundColor !== "";
}

function applySavedBackgroundColor(colorValue) {
  if (!isValidCssColor(colorValue)) return;
  document.body.style.backgroundColor = colorValue.trim();
}

window.setBackgroundPreference = function (colorValue) {
  if (!isValidCssColor(colorValue)) {
    console.warn("Colore non valido per il cookie di sfondo:", colorValue);
    return;
  }
  applySavedBackgroundColor(colorValue);
  setCookie(BG_COOKIE_NAME, colorValue, 30);
};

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
  const savedColor = getCookie(BG_COOKIE_NAME);

  if (savedUser && savedColor) {
    salutation.textContent = `Hello ${savedUser}, good to see you again! Saved background: ${savedColor}`;
  } else if (savedUser) {
    salutation.textContent = `Hello ${savedUser}, good to see you again!`;
  } else if (savedColor) {
    salutation.textContent = `Welcome back — saved background: ${savedColor}`;
  } else {
    salutation.textContent = "First visit — default background applied.";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("Now, the available cookies are:", document.cookie);

  const savedColor = getCookie(BG_COOKIE_NAME);
  if (savedColor) {
    applySavedBackgroundColor(savedColor);
  }

  const picker = document.getElementById("bgColorPicker");
  if (picker) {
    if (savedColor && /^#[0-9a-fA-F]{6}$/.test(savedColor.trim())) {
      picker.value = savedColor.trim();
    }
    picker.addEventListener("input", function (event) {
      window.setBackgroundPreference(event.target.value);
      renderSalutation();
    });
  }

  renderSalutation();
});
// END: Cookies for username and background color preference

// START: Seasonal color theme (automatic by month + manual switcher)
// Adapted from the seasonal theme lesson (Ale66) and refined with Google Gemini
const SEASON_THEMES = {
  default: {
    name: "default",
    barBg: "#0d6efd",
    barText: "#ffffff",
    surfaceTint: "#f8fafc"
  },
  winter: {
    name: "winter",
    barBg: "#141414",
    barText: "#ffffff",
    surfaceTint: "#f4f4f4"
  },
  spring: {
    name: "spring",
    barBg: "#1f3329",
    barText: "#f5f7f5",
    surfaceTint: "#f2f5f2"
  },
  summer: {
    name: "summer",
    barBg: "#162636",
    barText: "#ffffff",
    surfaceTint: "#f3f6f9"
  },
  autumn: {
    name: "autumn",
    barBg: "#332219",
    barText: "#faf6f3",
    surfaceTint: "#f7f3ef"
  },
  blackfriday: {
    name: "blackfriday",
    barBg: "#111111",
    barText: "#f3f3f5",
    surfaceTint: "#f2f2f4"
  },
  christmas: {
    name: "christmas",
    barBg: "#8a0000",
    barText: "#ffdca6",
    surfaceTint: "#fff7f7"
  }
};

function getAutomaticSeasonName() {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

function applySeasonTheme(seasonKey) {
  const root = document.documentElement;
  const theme = SEASON_THEMES[seasonKey] || SEASON_THEMES[getAutomaticSeasonName()] || SEASON_THEMES.default;

  root.dataset.season = theme.name;
  root.style.setProperty("--season-bar-bg", theme.barBg);
  root.style.setProperty("--season-bar-text", theme.barText);
  root.style.setProperty("--season-surface", theme.surfaceTint);
}

window.changeSeason = function (seasonKey) {
  if (!SEASON_THEMES[seasonKey]) return;
  applySeasonTheme(seasonKey);
  setCookie(SEASON_COOKIE_NAME, seasonKey, 30);
};

document.addEventListener("DOMContentLoaded", function () {
  const savedSeason = getCookie(SEASON_COOKIE_NAME);
  applySeasonTheme(savedSeason || getAutomaticSeasonName());

  const buttons = document.querySelectorAll("[data-season-btn]");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetSeason = btn.getAttribute("data-season-btn");
      window.changeSeason(targetSeason);
    });
  });
});
// END: Seasonal color theme

// START: Simple A/B testing variant with cookie persistence
// Origin: Ale66's GitHub repository (84-ab-testing), modified by Google Gemini
const AB_GROUP_COOKIE_NAME = "rambaldi_ab_group";

function randAssign() {
  // Import pre-made functions in the Math library
  // guess a random number between 0
  // (inclusive), and 1 (exclusive)

  const myrand = Math.random();

  // half of the times (more or less) the
  // guessed number will be below 0.5:
  if (myrand >= 0.5) {
    return "A";
  } else {
    return "B";
  }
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
  if (ctaLink) {
    ctaLink.textContent = group === "A" ? "Discover the collection" : "Discover";
  }

  const statusEl = document.getElementById("abTestStatus");
  if (statusEl) {
    statusEl.textContent = `A/B test group: ${group} — active CTA: "${ctaLink ? ctaLink.textContent : "Discover"}"`;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const activeGroup = assignAbGroup();
  applyAbVariant(activeGroup);
});
// END: Simple A/B testing variant with cookie persistence
