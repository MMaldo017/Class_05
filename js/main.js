// DOM ELEMENTS
const yearEl = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const ctaBtn = document.getElementById("ctaBtn");
const callBtn = document.getElementById("callBtn");
const phoneLink = document.getElementById("phoneLink");
const heading = document.getElementById("heroHeading");
const featureGrid = document.getElementById("featureGrid");
const nav = document.getElementById("nav");
const siteHeader = document.querySelector(".site-header");

const navLinks = [
  {label: "Home", href: "#hero"},
  {label: "Services", href: "#features"},
  {label: "Book", href: "#cta"},
  {label: "Contact", href: "#footer"}
];




const services = [
    {
        title: "Classic Haircut",
        text: "Timeless cuts with modern percision tailored to your style.",
        img: null
    }, 
    {
        title: "Beard Trim",
        text: "Shape and line-up your beard for a clean, sharp finish.",
        img: null
    },
    {
        title: "Straight Razor Shave",
        text: "Hot towel treatment with a smooth traditional shave.",
        img: null
    },
    {
        title: "Spray on Hairlines",
        text: "Making miracles happen by bringing back that line",
        img: null
    }
];

function renderNavigation(){
  if(nav){
    //use map to iterate through our nav array
    const navHTML = navLinks.map((link) => {
      //link = elements of the array map is being ran on
      //link =   {label: "Home", href: "#hero"},
              // {label: "Services", href: "#features"},
              // {label: "Book", href: "#cta"},
              // {label: "Contact", href: "#footer"}

      return `
      <a href="${link.href}" class="nav-link">
        ${link.label}
      </a>
      `
    }).join("");
    nav.innerHTML = navHTML;
  }

  if (mobileMenu) {

    const mobileHTML = navLinks.map(function(link) {

      return `
        <a href="${link.href}" class="mobile-link">
          ${link.label}
        </a>
      `;

    }).join("");

    mobileMenu.innerHTML = mobileHTML;
  }
  // mobile menu

}

renderNavigation();

function renderFeatures(){
    if(!featureGrid) return;

    services.forEach(function(service){

        const card = document.createElement("article");
        card.classList.add("feature-card");

        card.innerHTML = `
        <img src="${service.img}" alt="${service.title}" class="feature-img">
        <h3 class="feature-title">${service.title}</h3>
        <p class="feature-text">${service.text}</p>
        `
        featureGrid.appendChild(card)
    });
};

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

function handleHeaderOnScroll(){
  if(!siteHeader) return;
  
  if(window.scrollY > 10){
    siteHeader.classList.add("is-scrolled");
  }else{
    siteHeader.classList.remove("is-scrolled")
  }
}

window.addEventListener("scroll", handleHeaderOnScroll());
handleHeaderOnScroll();

renderFeatures();