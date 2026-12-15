# Giuseppe Rambaldi — Web Communication Exam Project

## Project Overview
This repository contains the model website and the technical presentation developed for the *Web Communication* exam. The site presents a demonstrative web presence inspired by the Armani layout, built with HTML5, CSS (`style.css` / `newer-css.css`), and JavaScript (`script.js`).

## Repository Structure
* `index.html` (and supporting section pages such as `collections.html`, `women.html`, `men.html`, `stores.html`, `account.html`, `contacts.html`, `home-objects.html`, `presentation.html`, `returns.html`): HTML structure of the site.
* `style.css` (and `newer-css.css`): Stylesheets for layout, responsiveness, typography, and visual styling.
* `script.js`: Client-side interactivity for the announcement bar, search overlay, carousel, promotional modal, cookies, A/B testing, and smooth back-to-top scrolling.
* `images/`: Local image assets (such as `favicon.jpg`).
* `final_presentation.md` (and/or HTML/Quarto presentation files): Technical presentation source and slide deck.

## JavaScript Architecture (`script.js` Breakdown)
1. **Username Cookie & Visitor Greeting (`rambaldi_username` — adapted from Lesson 80 of Ale66's repository):**
   * `getCookiePath()`: Resolves the current directory path so cookies remain consistent across pages within the project folder.
   * `setCookie(cookie_name, cookie_value, cookie_validity_in_days)`: Stores URI-encoded cookie values (`encodeURIComponent()`) with expiration date, resolved `path`, and `SameSite=Lax`.
   * `getCookie(cname)`: Reads and decodes (`decodeURIComponent()`) a stored cookie by name.
   * `window.setUsernamePreference(usernameValue)`: Trims input, saves the `rambaldi_username` cookie for 1 day, and calls `renderSalutation()`.
   * `renderSalutation()`: Updates `#salutation` with a personalized welcome message if a name cookie exists, or a first-visit notice otherwise.
2. **Persistent A/B Testing (`rambaldi_ab_group` — adapted from Lesson 84 of Ale66's repository):**
   * `randAssign()`: Randomly assigns `"A"` or `"B"` (50/50 split via `Math.random()`).
   * `assignAbGroup()`: Reads an existing `rambaldi_ab_group` cookie or assigns and stores a new group for 30 days.
   * `applyAbVariant(group)`: Sets `data-ab-group` on `<html>`, updates the hero `.hero-cta` label (`"Discover the collection"` for Group A vs. `"Discover"` for Group B), and updates `#abTestStatus` if present.
3. **Live Search Catalog (`SEARCH_CATALOG`):**
   * Structured array of product/editorial entries (name, brand, category keywords, target page `href`, and external image URLs: `https://plus.unsplash.com/premium_photo-1711051513016-72baa1035293?fm=jpg&q=80&w=800&h=960&fit=crop`, `https://plus.unsplash.com/premium_photo-1670984281009-863453504c52?fm=jpg&q=80&w=800&h=960&fit=crop`, `https://plus.unsplash.com/premium_photo-1681498856888-2f3552c0b189?fm=jpg&q=80&w=800&h=960&fit=crop`, `https://plus.unsplash.com/premium_photo-1671028547411-12a7fb233ddd?fm=jpg&q=80&w=800&h=960&fit=crop`, and `https://ilziyokwyxmiwigugrcl.supabase.co/storage/v1/object/public/admin-uploads/stories/1791446282079-71pqx1s.png`) used for cross-page search filtering.
4. **`DOMContentLoaded` Event Handlers:**
   * **Sticky Navbar Scroll State (`.navigationbar`):** Toggles `.scrolled` when `window.scrollY > 50`.
   * **Search Overlay (`#searchOverlay`):** Handles opening/closing (including `Escape` key dismissal and focus restoration on `lastTriggerEl`), real-time filtering via `#searchInput` and `#brandTabs`, filtering of page gallery cards (`.search-gallery__card`, `.gallery__item`), and dynamic rendering into `#productsGrid` (`renderProductsGrid()`).
   * **Promotional Modal (`#promoModal`):** Opens the welcome modal on page load (`.is-open`) and supports closing via `#closePromoModal`, backdrop click, or `Escape`.
   * **Accessories Carousel (`#carouselTrack`):** Computes slide width plus gap dynamically and scrolls horizontally on `#carouselPrev` and `#carouselNext` clicks.
   * **Announcement Bar Ticker (`announcements`):** Cycles through promotional messages, updates `#announcementCounter`, supports `#prevAnnouncement` / `#nextAnnouncement` buttons, and runs a 6-second auto-rotation interval reset on manual navigation.
   * **Visitor Name Form (`#usernameCookieForm`):** Pre-fills `#visitorNameInput` from `rambaldi_username` if available and saves updates via `#saveVisitorNameBtn` or form `submit`.
   * **Timed Smooth Back-to-Top (`smoothScrollToTop`):** Intercepts `#top` anchor links and animates scrolling back to the top over `2400` ms (`2.4` seconds) using `requestAnimationFrame` and `easeInOutCubic`, immediately cancelling if the user scrolls via `wheel` or `touchstart`.
   * **Initial Execution:** Logs active cookies, renders `#salutation`, and applies the assigned A/B test variant.

## Stylesheet Architecture (`style.css` Breakdown)
1. **Design Tokens & Document Reset (`:root`, `html`, `body`):**
   * Defines CSS custom properties for the monochromatic greyscale palette (`--bg-surface`, `--bg-muted`, `--bg-subtle`, `--bg-dark`, `--text-primary`, `--text-secondary`, `--text-muted`, `--border-light`, `--border-subtle`) and transition speeds (`--transition-fast`, `--transition-base`), while preventing unintended horizontal overflow on `body` (`overflow-x: clip`).
2. **Sticky Wrapper & Navigation Bar (`.div1`, `.navigationbar`, `.scrolled`):**
   * Keeps `.div1` pinned at `top: 0` (`position: sticky; z-index: 100`) and uses a 3-column CSS Grid (`1fr auto 1fr`) on `.navigationbar` for `.navigation-left`, `.navigation-center`, and `.navigation-right`, adding elevation via `.scrolled`.
3. **Search Overlay & Results Grid (`.search-overlay`, `#searchInput`, `.brand-tabs`, `.products-grid`, `.gallery`):**
   * Styles the full-viewport modal overlay (`position: fixed; inset: 0; z-index: 99999`) toggled via `[hidden]` and `.is-open` / `.active` / `.open`, along with the search input, brand filter tabs, auto-fill product grid (`.products-grid`), and two-column Flexbox gallery (`.gallery` / `.gallery__item`, adapted from Stack Overflow).
4. **Accessories Carousel & Hover Image Swap (`.carousel`, `.carousel-track`, `.slide`, `.image-hover-wrapper`):**
   * Uses `.visuallyhidden` for screen-reader-only headings, horizontal scroll-snap (`scroll-snap-type: x mandatory`) with `.carousel-btn` controls, and `.image-hover-wrapper` to cross-fade and subtly scale (`.img-main` to `.img-hover`) on hover or focus.
5. **Base Links & Headings (`a`, `h1`):**
   * Sets default link colors and hover/focus underline states, and styles `h1` centered in small caps (`font-variant: small-caps`).
6. **Promotional Modal (`.promo-modal`, `.promo-card`, `.promo-close`, `.promo-media`, `.promo-content`):**
   * Centers `.promo-modal` over a semi-transparent backdrop (`rgba(0, 0, 0, 0.45)`) when `.is-open` is active, pairing `.promo-media` and `.promo-content` inside `.promo-card` with a high-contrast square close button (`.promo-close`).
7. **Brand Header & Announcement Marquee (`.site-top`, `.brand-bar`, `.announcement-bar`, `@keyframes announcement-scroll-reverse`):**
   * Styles `.brand-bar` (`.brand-logo` and `.brand-utils`) and the dark `.announcement-bar` ticker with manual controls on the left and a continuous 18s CSS marquee animation that pauses on hover or focus-within.
8. **Single & Split Hero Banners (`.hero-image`, `.hero-split`, `.hero-text`, `.hero-cta`):**
   * Supports full-bleed single-image heroes and 50/50 side-by-side split heroes (`.hero-split`), adding a dark overlay (`::after`) for text contrast over `.hero-text` and `.hero-cta`, plus vertical spacing between consecutive `.hero-image + .hero-image` sections.
9. **Native Disclosure Menu (`details`, `summary`, `.dropdown-content`, `.dropdown-list`):**
   * Hides the default marker (`::-webkit-details-marker`), renders `+` / `−` indicators via `::after`, and styles the expandable collection links.
10. **Recommended Products Strip (`.recommended-bar`, `.recommended-track`, `.recommended-card`):**
    * Lays out a horizontal scrollable strip with `.recommended-header`, `4 / 5` aspect-ratio thumbnails (`.recommended-thumb`), and hover scale transitions.
11. **Social/Payment Bar, 4-Column Footer, Return Banner & Salutation (`.top-bar`, `.footer-columns`, `.footer`, `.return-banner`, `.salutation`):**
    * Uses Flexbox (`.footer-columns` / `.footer-col`) for the 4-column footer, styles `.top-bar` icons, the dark `.footer` bar, the centered `.return-banner` link, and the `.salutation` message block.
12. **A/B Test Group A CSS Refinement (`html[data-ab-group="A"]`):**
    * Appends a right arrow (`→`) after `.hero-cta` via `::after` exclusively when `data-ab-group="A"` is set on `<html>`.
13. **Subpage Search Gallery (`.search-gallery`, `.search-gallery__grid`, `.search-gallery__card`):**
    * Defines a responsive CSS Grid (`minmax(170px, 1fr)`) for filtered collection cards with `[hidden]` support and hover image transitions.
14. **Responsive Media Queries (`@media screen and (max-width: 650px)`, `600px`, `480px`):**
    * Stacks announcement controls and modal cards vertically under `650px`, expands carousel/recommended/gallery items to full width, reduces hero height to `360px` and stacks `.hero-split` images under `600px`, and tightens `.brand-bar` typography and spacing under `480px`.

## How to View the Project
1. **Live / Published View:** Open the published GitHub Pages (`github.io`) URL for the repository in a browser (including an unauthenticated/incognito window to verify public links and assets).
2. **Local View:** Clone or download the repository and open `index.html` via a local development server (such as VS Code Live Server) so relative paths and scripts load cleanly.
3. **Technical Presentation:** Open the Markdown/Quarto source (`final_presentation.md`) or the rendered slide deck (via Remark.js or Reveal.js) hosted in the repository.

## External Sources & Credits
* **W3C:** Standard HTML/CSS references, document structure, and validation checks.
* **Font Awesome:** Icon stylesheet loaded via Cloudflare CDN (`font-awesome.min.css`).
* **Stack Overflow & Course Repository:** Community reference patterns (including code originally by user *Chiller* on Stack Overflow, adapted for the project) and guidance/materials from the course (`ale66` GitHub repository / course instructions).
* **External Images:** Stock photography and editorial imagery linked from external hosts:
  * Women's footwear (main): `https://plus.unsplash.com/premium_photo-1711051513016-72baa1035293?fm=jpg&q=80&w=800&h=960&fit=crop` (Unsplash)
  * Women's footwear (detail): `https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80` (Unsplash)
  * Men's footwear (main): `https://plus.unsplash.com/premium_photo-1670984281009-863453504c52?fm=jpg&q=80&w=800&h=960&fit=crop` (Unsplash)
  * Men's footwear (detail): `https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80` (Unsplash)
  * Women's bags & leather goods (main): `https://plus.unsplash.com/premium_photo-1681498856888-2f3552c0b189?fm=jpg&q=80&w=800&h=960&fit=crop` (Unsplash)
  * Women's bags & leather goods (alternate): `https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80` (Unsplash)
  * Men's bags & leather goods (main): `https://plus.unsplash.com/premium_photo-1671028547411-12a7fb233ddd?fm=jpg&q=80&w=800&h=960&fit=crop` (Unsplash)
  * Men's bags & leather goods (alternate): `https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80` (Unsplash)
  * Promotional modal gift box: `https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=900&q=80` (Unsplash)
  * Hero split — men tailored look: `https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D` (Unsplash)
  * Hero split — women evening look: `https://images.unsplash.com/photo-1788800602386-c8b87d386c5d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D` (Unsplash)
  * Festive season women's evening collection hero: `https://images.vs-static.com/4Dmypj-_hspjjK_71Iiocl4gaHg=/536x0:1578x1563/1900x0/R222_TBA_Shot_02_0274_FNL_150dpi_705c07af3e/R222_TBA_Shot_02_0274_FNL_150dpi_705c07af3e.webp` (VS Static)
  * Festive season men's evening suit hero: `https://www.azafashions.com/blog/wp-content/uploads/2023/07/Horizontal-1.jpg` (Aza Fashions)
  * Table selection dining hero: `https://ilziyokwyxmiwigugrcl.supabase.co/storage/v1/object/public/admin-uploads/stories/1791446282079-71pqx1s.png` (Supabase public storage)
* **Placeholder / Demonstrative Elements:** E-commerce actions, payment icons, and social links act as demonstrative stubs for a fictional brand.

## AI Use Disclosure
* **Tools Used:** Google Gemini.
* **How and Where Used:** Used as a support tool for layout ideas/brainstorming, code structure and adaptations (such as navigation layout adjustments, announcement bar/carousel/modal/search overlay adaptations, and `defer` script integration), debugging/concept explanations, and grammar/formatting polish of presentation drafts.
* **Authorship & Understanding:** All code in the repository is reviewed and understood so it can be explained in person, and the *Lessons Learnt* reflect the actual development process rather than AI-generated reflections.

## Lessons Learnt

### 1. Cookie Handling, Encoding & Path Consistency
* **Safe Value Encoding:** Using `encodeURIComponent()` when writing cookies (`setCookie`) and `decodeURIComponent()` when reading them (`getCookie`) prevents issues with spaces, accents, or special characters in the saved username (`rambaldi_username`).
* **Explicit Cookie Path:** Dynamically resolving the directory path via `getCookiePath()` and setting `SameSite=Lax` ensures cookies remain consistent across pages within the site folder.
* **Decoupling State from UI Updates:** Separating data persistence (`setUsernamePreference()`) from DOM rendering (`renderSalutation()`) allows the greeting message (`#salutation`) to update immediately without a page reload.

### 2. A/B Testing with Persistence
* **Consistent User Experience Across Visits:** Storing the assigned variant (`A` or `B`) in a 30-day cookie (`rambaldi_ab_group`) prevents the interface from flipping variants on every page refresh.
* **Coordinating JS and CSS:** Setting `document.documentElement.dataset.abGroup` makes it clean to update the CTA copy in JavaScript (`applyAbVariant`) while applying targeted visual refinements in CSS (`html[data-ab-group="A"] .hero-text .hero-cta::after`).

### 3. Real-Time Search Filtering & Accessibility
* **Combining Multiple Filter Criteria:** `filterSearchOverlay()` and `renderProductsGrid()` combine free-text input (`#searchInput`) with brand tab selection (`#brandTabs`), normalizing strings with `.trim().toLowerCase()`.
* **Keyboard & Focus Management:** Storing the trigger element (`lastTriggerEl`) to restore focus when closing `#searchOverlay` and supporting the `Escape` key improves keyboard navigation.

### 4. Carousels, Modals & Interval Timers
* **Dynamic Step Calculation:** Measuring `firstSlide.getBoundingClientRect().width + gap` keeps horizontal carousel scrolling (`scrollBy`) aligned with actual card widths across screen sizes.
* **Clean Timer Resetting:** Calling `startAutoRotate()` after manual clicks on `#prevAnnouncement` or `#nextAnnouncement` clears the previous interval (`clearInterval`) so the automatic timer does not trigger prematurely right after user interaction.
* **Multiple Modal Dismissal Paths:** Supporting close button clicks, backdrop clicks, and the `Escape` key ensures `#promoModal` behaves predictably for all users.

### 5. Timed Animations with `requestAnimationFrame`
* **Controlled Scroll Duration:** Because native CSS `scroll-behavior: smooth` does not expose a custom duration in seconds, using `requestAnimationFrame` with an `easeInOutCubic` curve provides a smooth, predictable ~2.4-second return to `#top`.
* **Yielding to User Input:** Listening for `wheel` and `touchstart` events to cancel the automated scroll prevents the script from fighting manual user scrolling.

### 6. Defensive Programming Across Shared Subpages
* **DOM Guards:** Wrapping initialization inside `DOMContentLoaded` and checking for element existence (`if (!el) return`) allows a single shared `script.js` file to run cleanly across both the homepage and subpages without throwing errors when page-specific components are absent.
