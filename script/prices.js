// 1. جلب وتحديث الأسعار من ملف prices.json
fetch("prices.json?v=" + Date.now())
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
  .then(function (prices) {
    var items = document.querySelectorAll("[data-price]");
    items.forEach(function (item) {
      var key = item.getAttribute("data-price");
      if (prices[key] !== undefined) {
        item.textContent = prices[key];

        if (String(prices[key]).trim().toUpperCase() === "X") {
          item.classList.add("unavailable");
        } else {
          item.classList.remove("unavailable");
        }
      }
    });
  })
  .catch(function (error) {
    console.log("Using default HTML prices");
  });

// 2. دوال فتح وإغلاق نافذة تفاصيل الوجبة (Modal)
function openModal(name, desc, price, imgSrc) {
  document.getElementById("foodName").innerText = name;
  document.getElementById("foodDescription").innerText = desc;
  const priceEl = document.getElementById("foodPrice");
  if (price && price.trim() !== "") {
    priceEl.innerText = price;
    priceEl.style.display = "inline-block";
  } else {
    priceEl.style.display = "none";
  }
  document.getElementById("foodImage").src = imgSrc;
  document.getElementById("foodModal").classList.add("active");
}

function closeModal() {
  document.getElementById("foodModal").classList.remove("active");
}

// 3. تحديث القسم النشط فوراً وتحريك الشريط الأفقي بعد هدوء التمرير لتجنب التعليق
const sections = document.querySelectorAll(".category-block");
const navLinks = document.querySelectorAll(".nav-pill");
const navContainer = document.querySelector(".nav-scroll-container");

let isScrolling = false;
let lastActiveId = "";
let navScrollTimer = null;

function centerNavLink(link) {
  if (!navContainer || !link) return;
  const containerRect = navContainer.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();

  const linkCenterInContainer =
    linkRect.left - containerRect.left + navContainer.scrollLeft + linkRect.width / 2;

  navContainer.scrollLeft = linkCenterInContainer - containerRect.width / 2;
}

window.addEventListener("scroll", () => {
  if (isScrolling) return;

  isScrolling = true;
  requestAnimationFrame(() => {
    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 130) {
        current = section.getAttribute("id");
      }
    });

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) current = lastSection.getAttribute("id");
    }

    if (current && current !== lastActiveId) {
      lastActiveId = current;
      let activeLink = null;

      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${current}`;
        link.classList.toggle("active", isMatch);
        if (isMatch) {
          activeLink = link;
        }
      });

      if (activeLink) {
        clearTimeout(navScrollTimer);
        navScrollTimer = setTimeout(() => {
          centerNavLink(activeLink);
        }, 120);
      }
    }

    isScrolling = false;
  });
}, { passive: true });

