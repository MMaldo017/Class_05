// =====================================================
// BARBERSHOP WEBSITE PROJECT
// COMPLETE STUDENT BUILD GUIDE
// =====================================================

// =====================================================
// STEP 1 — CREATE THE PROJECT FOLDERS
// =====================================================

/*

Create this folder structure:

barbershop-website/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── main.js
│
└── assets/
    └── images/
        ├── hero.jpg
        ├── feature-1.jpg
        ├── feature-2.jpg
        └── feature-3.jpg

*/


// =====================================================
// STEP 2 — BUILD index.html
// =====================================================

/*

2.1 ADD THE BASIC HTML SETUP

Write this first:

--------------------------------------------------------

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>

  <title>Vintage Barbershop</title>

  <link rel="stylesheet" href="css/styles.css"/>
</head>
<body>

</body>
</html>

--------------------------------------------------------

*/


// =====================================================
// STEP 2.2 — ADD THE HEADER
// =====================================================

/*

Place this INSIDE the <body>:

--------------------------------------------------------

<header class="site-header">

  <div class="container header-inner">

    <a href="#" class="logo">
      Vintage Barbershop
    </a>

    <nav class="nav">
      <a href="#features" class="nav-link">Services</a>
      <a href="#cta" class="nav-link">Book</a>
      <a href="#footer" class="nav-link">Contact</a>
    </nav>

    <button class="menu-btn" id="menuBtn">
      ☰
    </button>

  </div>

  <div class="mobile-menu" id="mobileMenu">
    <a href="#features" class="mobile-link">Services</a>
    <a href="#cta" class="mobile-link">Book</a>
    <a href="#footer" class="mobile-link">Contact</a>
  </div>

</header>

--------------------------------------------------------

*/


// =====================================================
// STEP 2.3 — ADD THE HERO SECTION
// =====================================================

/*

Place this BELOW the header:

--------------------------------------------------------

<section class="hero">

  <div class="container hero-inner">

    <div class="hero-text">

      <h1 id="heroHeading">
        Classic Cuts. Clean Shaves. Vintage Style.
      </h1>

      <p>
        Experience the tradition of a true barbershop.
      </p>

      <div class="hero-actions">

        <button class="btn btn-primary" id="ctaBtn">
          Book Now
        </button>

        <button class="btn btn-secondary" id="callBtn">
          Call Us
        </button>

      </div>

    </div>

    <div class="hero-media">

      <img
        src="assets/images/hero.jpg"
        alt="Barbershop"
        class="hero-img"
      />

    </div>

  </div>

</section>

--------------------------------------------------------

*/


// =====================================================
// STEP 2.4 — ADD THE SERVICES SECTION
// =====================================================

/*

Place this BELOW the hero section:

--------------------------------------------------------

<section class="features" id="features">

  <div class="container">

    <h2 class="section-title">
      Services
    </h2>

    <div class="feature-grid">

      <article class="feature-card">
        <img src="assets/images/feature-1.jpg" class="feature-img">
        <h3>Classic Haircut</h3>
        <p>Clean modern fades and classic cuts.</p>
      </article>

      <article class="feature-card">
        <img src="assets/images/feature-2.jpg" class="feature-img">
        <h3>Beard Trim</h3>
        <p>Professional beard shaping and styling.</p>
      </article>

      <article class="feature-card">
        <img src="assets/images/feature-3.jpg" class="feature-img">
        <h3>Straight Razor Shave</h3>
        <p>Traditional hot towel straight razor shave.</p>
      </article>

    </div>

  </div>

</section>

--------------------------------------------------------

*/


// =====================================================
// STEP 2.5 — ADD THE CTA SECTION
// =====================================================

/*

Place this BELOW the services section:

--------------------------------------------------------

<section class="cta" id="cta">

  <div class="container cta-inner">

    <div>
      <h2>Ready for a fresh look?</h2>
      <p>Book today and leave looking sharp.</p>
    </div>

  </div>

</section>

--------------------------------------------------------

*/


// =====================================================
// STEP 2.6 — ADD THE FOOTER
// =====================================================

/*

Place this BELOW the CTA section:

--------------------------------------------------------

<footer class="site-footer" id="footer">

  <div class="container footer-inner">

    <div>
      <h3>Vintage Barbershop</h3>
      <p>Old-school service. Modern craftsmanship.</p>
    </div>

    <div>
      <h4>Hours</h4>

      <ul>
        <li>Mon–Fri: 9am – 7pm</li>
        <li>Sat: 10am – 5pm</li>
        <li>Sun: Closed</li>
      </ul>
    </div>

    <div>
      <h4>Contact</h4>

      <ul>
        <li>123 Main St</li>
        <li id="phoneLink">(555) 123-4567</li>
        <li>hello@vintagebarbershop.com</li>
      </ul>
    </div>

  </div>

  <div class="footer-bottom">
    © <span id="year"></span> Vintage Barbershop
  </div>

</footer>

--------------------------------------------------------

*/


// =====================================================
// STEP 2.7 — CONNECT JAVASCRIPT
// =====================================================

/*

Place this BEFORE the closing </body> tag:

--------------------------------------------------------

<script src="js/main.js"></script>

--------------------------------------------------------

*/


// =====================================================
// STEP 3 — BUILD styles.css
// =====================================================

/*

Inside css/styles.css write this code.

--------------------------------------------------------

:root {
  --bg-dark: #2d211d;
  --bg-light: #f4efe9;
  --accent: #b22222;
  --text-light: white;
  --text-dark: #222;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background-color: var(--bg-light);
  color: var(--text-dark);
}

.container {
  width: 90%;
  max-width: 1100px;
  margin: auto;
}

.site-header {
  background-color: var(--bg-dark);
  color: white;
  position: sticky;
  top: 0;
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
}

.logo {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.nav {
  display: flex;
  gap: 20px;
}

.nav-link {
  color: white;
  text-decoration: none;
}

.menu-btn {
  display: none;
}

.mobile-menu {
  display: none;
  background-color: #1e1613;
}

.mobile-menu.is-open {
  display: block;
}

.mobile-link {
  display: block;
  color: white;
  text-decoration: none;
  padding: 12px;
}

.hero {
  background-color: var(--bg-dark);
  color: white;
  padding: 60px 0;
}

.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  align-items: center;
}

.hero-img {
  width: 100%;
  border-radius: 10px;
}

.hero-actions {
  margin-top: 20px;
  display: flex;
  gap: 12px;
}

.btn {
  border: none;
  padding: 12px 18px;
  cursor: pointer;
  border-radius: 8px;
  font-weight: bold;
}

.btn-primary {
  background-color: var(--accent);
  color: white;
}

.btn-secondary {
  background-color: transparent;
  border: 2px solid white;
  color: white;
}

.features {
  padding: 60px 0;
}

.section-title {
  margin-bottom: 30px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.feature-card {
  background-color: white;
  padding: 16px;
  border-radius: 10px;
}

.feature-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  margin-bottom: 12px;
  border-radius: 10px;
}

.cta {
  background-color: var(--accent);
  color: white;
  padding: 50px 0;
}

.site-footer {
  background-color: var(--bg-dark);
  color: white;
  padding: 50px 0;
}

.footer-inner {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.footer-bottom {
  margin-top: 30px;
  text-align: center;
}

@media (max-width: 900px) {

  .nav {
    display: none;
  }

  .menu-btn {
    display: block;
  }

  .hero-inner {
    grid-template-columns: 1fr;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .footer-inner {
    grid-template-columns: 1fr;
  }

}

--------------------------------------------------------

*/


// =====================================================
// STEP 4 — BUILD main.js
// =====================================================

/*

Inside js/main.js write this code.

--------------------------------------------------------

// DOM ELEMENTS
const yearEl = document.getElementById("year");

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

const ctaBtn = document.getElementById("ctaBtn");
const callBtn = document.getElementById("callBtn");

const phoneLink = document.getElementById("phoneLink");

const heading = document.getElementById("heroHeading");

// SET CURRENT YEAR
function setCurrentYear() {
  const now = new Date();
  yearEl.textContent = now.getFullYear();
}

// UPDATE HERO HEADING
function updateHeadingText(newText) {
  heading.textContent = newText;
}

// MENU STATE
let isMenuOpen = false;

// TOGGLE MENU
function toggleMobileMenu() {

  if (isMenuOpen === false) {

    mobileMenu.classList.add("is-open");
    isMenuOpen = true;

  } else {

    mobileMenu.classList.remove("is-open");
    isMenuOpen = false;

  }

}

// CLOSE MENU
function closeMobileMenu() {
  mobileMenu.classList.remove("is-open");
  isMenuOpen = false;
}

// PAGE LOAD
setCurrentYear();

// BOOK BUTTON
ctaBtn.addEventListener("click", function() {

  updateHeadingText(
    "Booking coming next — great choice!"
  );

});

// CALL BUTTON
callBtn.addEventListener("click", function() {

  if (phoneLink) {

    updateHeadingText(
      "Call us at " + phoneLink.textContent
    );

  } else {

    updateHeadingText(
      "Call feature coming next!"
    );

  }

});

// MENU BUTTON
menuBtn.addEventListener("click", function() {
  toggleMobileMenu();
});

// CLOSE MENU ON LINK CLICK
mobileMenu.addEventListener("click", function(event) {

  if (event.target.tagName === "A") {
    closeMobileMenu();
  }

});

--------------------------------------------------------

*/

let name = "Martin";

let age = 33;

let sentence = `Hello, ${name}, you are ${age} years old.`



// =====================================================
// FINAL TEST CHECKLIST
// =====================================================

/*

Check these:

1. Does the page load?

2. Does the CSS apply?

3. Does the footer show the current year?

4. Does the Book Now button change the heading?

5. Does the Call Us button work?

6. Does the mobile menu open on smaller screens?

7. Does the mobile menu close when a mobile link is clicked?

8. Are all images loading correctly?

*/