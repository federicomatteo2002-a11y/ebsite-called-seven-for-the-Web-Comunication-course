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

// START: Seasonal color theme based on current month
// Created with Google Gemini to apply seasonal CSS custom properties
(function applySeasonalTheme() {
  const month = new Date().getMonth() + 1; // 1 = Gennaio ... 12 = Dicembre
  const root = document.documentElement;

  // Tema predefinito: Inverno (Dicembre, Gennaio, Febbraio)
  let theme = {
    name: "winter",
    barBg: "#141414",
    barText: "#ffffff",
    surfaceTint: "#f4f4f4"
  };

  if (month >= 3 && month <= 5) {
    // Primavera (Marzo, Aprile, Maggio)
    theme = {
      name: "spring",
      barBg: "#1f3329",
      barText: "#f5f7f5",
      surfaceTint: "#f2f5f2"
    };
  } else if (month >= 6 && month <= 8) {
    // Estate (Giugno, Luglio, Agosto)
    theme = {
      name: "summer",
      barBg: "#162636",
      barText: "#ffffff",
      surfaceTint: "#f3f6f9"
    };
  } else if (month >= 9 && month <= 11) {
    // Autunno (Settembre, Ottobre, Novembre)
    theme = {
      name: "autumn",
      barBg: "#332219",
      barText: "#faf6f3",
      surfaceTint: "#f7f3ef"
    };
  }

  root.dataset.season = theme.name;
  root.style.setProperty("--season-bar-bg", theme.barBg);
  root.style.setProperty("--season-bar-text", theme.barText);
  root.style.setProperty("--season-surface", theme.surfaceTint);
})();
// END: Seasonal color theme

// START: Background color preference cookie (80-cookies)
// Based on the 80-cookies course exercise (ale66/learn-web) and adapted with Google Gemini
const BG_COOKIE_NAME = "rambaldi_bg_color";

function setBgColorCookie(colorValue, days = 30) {
  const safeColor = encodeURIComponent(colorValue);
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${BG_COOKIE_NAME}=${safeColor}; max-age=${maxAge}; path=/; SameSite=Lax`;
}

function getBgColorCookie() {
  const prefix = `${BG_COOKIE_NAME}=`;
  const parts = document.cookie.split(";");
  for (let i = 0; i < parts.length; i += 1) {
    const cookie = parts[i].trim();
    if (cookie.indexOf(prefix) === 0) {
      return decodeURIComponent(cookie.substring(prefix.length));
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

// Esposta anche per eventuale uso da console o controlli esterni
window.setBackgroundPreference = function (colorValue) {
  if (!isValidCssColor(colorValue)) {
    console.warn("Colore non valido per il cookie di sfondo:", colorValue);
    return;
  }
  applySavedBackgroundColor(colorValue);
  setBgColorCookie(colorValue);
  console.log("Preferenza sfondo salvata nel cookie:", colorValue);
};

document.addEventListener("DOMContentLoaded", function () {
  const savedColor = getBgColorCookie();
  console.log("Cookie sfondo letto all'avvio:", savedColor || "(nessuno)");

  if (savedColor) {
    applySavedBackgroundColor(savedColor);
  }

  const picker = document.getElementById("bgColorPicker");
  const salutation = document.getElementById("salutation");

  if (picker) {
    if (savedColor && /^#[0-9a-fA-F]{6}$/.test(savedColor.trim())) {
      picker.value = savedColor.trim();
    }
    picker.addEventListener("input", function (event) {
      window.setBackgroundPreference(event.target.value);
    });
  }

  if (salutation) {
    salutation.textContent = savedColor
      ? `Welcome back — saved background: ${savedColor}`
      : "First visit — default background applied.";
  }
});
// END: Background color preference cookie
