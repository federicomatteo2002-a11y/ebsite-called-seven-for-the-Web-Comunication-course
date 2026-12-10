/* JAVASCRIPT OF THE MAIN PAGE */
/* Script for the pop up timer */
<script>
setTimeout(function() {
document.getElementById("myPopup").classList.add("show")}
, 3000);
</script>

function closePopup() {
document.getElementById("myPopup").classList.remove("show");
}

/* Code given by Gemini to make the navigation bar change color when scrolling down the page. */

const navbar = document.querySelector(".navigationbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}, { passive: true });

/* Code created by Gemini for the search bar */

document.addEventListener("DOMContentLoaded", function () {
  const searchLink = document.getElementById("searchLink");
  const searchPanel = document.getElementById("searchPanel");

  if (searchLink && searchPanel) {
    searchLink.addEventListener("click", function (event) {
      event.preventDefault();
      searchPanel.classList.toggle("open");
    });
  }
});

/* Javascript for the promo modal  */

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