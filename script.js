/* =========================================================
   EDITABLE WEBSITE SETTINGS
   Replace placeholders before publishing.
   ========================================================= */

const SETTINGS = {
  whatsappNumber: "923125546366",
  email: "ayazsundas5@gmail.com",
  tiktokUrl: "https://www.tiktok.com/@sarevia.pk",
  instagramUrl: "https://www.instagram.com/sarevia.pk/"
};

/*
Product information is intentionally kept in this one data section.
Add each product's real name, price, image path and description here.
Use an empty image value to display a clearly labelled placeholder.
*/
const PRODUCTS = [
  {
    category: "Watches",
    id: "watches",
    heading: "Watches",
    items: [
      {
        name: "Dar-e-Nijat Style",
        price: "Rs. 4,499",
        image: "assets/dar-e-nijat-style.jpg",
        description: "A sophisticated gold-tone watch featuring a vivid green dial, polished bracelet, crystal-accented bezel and an elegant rectangular case."
      },
      {
        name: "Bracelet Watch",
        price: "Rs. 3,499",
        image: "assets/bracelet-watch.jpg",
        description: "An elegant bracelet watch with a refined oval dial, sparkling accents and a polished adjustable strap for sophisticated everyday style."
      },
      {
        name: "Genuine Leather Strap Watch",
        price: "Rs. 2,499",
        image: "assets/genuine-leather-strap-watch.jpg",
        description: "A graceful timepiece featuring a clean ivory dial, gold-tone detailing and a textured light-coloured strap for a polished, understated look."
      }
    ]
  },
  {
    category: "Rings",
    id: "rings",
    heading: "Rings",
    items: [
      {
        name: "Pearl Ring",
        price: "Rs. 799",
        image: "assets/pearl-ring.jpg",
        description: "A graceful gold-tone ring accented with a luminous pearl and delicate sparkling details—an elegant finishing touch for everyday looks and special occasions."
      },
      {
        name: "Premium Stones Adjustable Ring",
        price: "Rs. 899",
        image: "assets/premium-stones-adjustable-ring.jpg",
        description: "A striking adjustable ring with a gold-tone finish and colourful premium stone accents. Its adaptable fit and refined sparkle make it a standout choice for special moments or an elevated everyday look."
      },
      {
        name: "Roman Ring",
        price: "Rs. 499",
        image: "assets/roman-ring.jpg",
        description: "A pair of polished gold-tone Roman numeral rings accented with sparkling details—a coordinated, eye-catching choice for sharing or gifting."
      }
    ]
  },
  {
    category: "Bracelets",
    id: "bracelets",
    heading: "Bracelets",
    items: [
      {
        name: "Green Stone Bracelet",
        price: "Rs. 999",
        image: "assets/green-stone-bracelet.jpg",
        description: "A striking gold-tone bracelet set with vivid green square-cut stone accents. Its sleek open silhouette adds a polished pop of colour to both everyday outfits and special occasions."
      },
      {
        name: "Multi Stone Bracelet",
        price: "Rs. 899",
        image: "assets/multi-stone-bracelet.jpg",
        description: "A graceful gold-tone bangle finished with a row of colourful, faceted stone accents. A bright statement piece that adds a touch of colour and elegance to your look."
      }
    ]
  },
  {
    category: "Jhumkas",
    id: "jhumkas",
    heading: "Jhumkas",
    items: [
      {
        name: "Multi Stones Pearl Jhumkas",
        price: "Rs. 1,299",
        image: "assets/multi-stones-pearl-jhumkas.jpg",
        description: "Elegant layered jhumkas featuring sparkling multi-coloured stones, fine detailing and classic pearl drops for a graceful, statement-making finish."
      },
      {
        name: "YSL Style",
        price: "Rs. 999",
        image: "assets/ysl-style-jhumkas.jpg",
        description: "Distinctive gold-tone drop earrings with crystal embellishments and a polished circular accent, designed to bring a glamorous touch to your occasionwear."
      }
    ]
  },
  {
    category: "Pendants",
    id: "pendants",
    heading: "Pendants",
    items: [
      {
        name: "Round Pendant",
        price: "Rs. 699",
        image: "assets/round-pendant-detail.jpg",
        description: "A sleek gold-tone round pendant on a fine chain, featuring a timeless circular design that brings a subtle, polished touch to everyday styling."
      },
      {
        name: "Swan Duo Pendant",
        price: "Rs. 599",
        image: "assets/duck-pendant.jpg",
        description: "A charming bird-inspired pendant necklace with sparkling stone details, presented in rich blue and brilliant clear accents for a distinctive, graceful look."
      }
    ]
  }
];

function getWhatsAppUrl(message) {
  const number = SETTINGS.whatsappNumber.replace(/\D/g, "");
  if (!number || number.length < 8) {
    return "";
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
  const url = getWhatsAppUrl(message);
  if (!url) {
    window.alert("Please add the business WhatsApp number in the SETTINGS section of script.js.");
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function renderProducts() {
  const container = document.getElementById("product-sections");

  container.innerHTML = PRODUCTS.map(category => `
    <section class="product-category" id="${category.id}" aria-labelledby="${category.id}-title">
      <div class="category-heading">
        <h3 id="${category.id}-title">${escapeHtml(category.heading)}</h3>
      </div>
      <div class="product-grid">
        ${category.items.map((product, index) => `
          <article class="product-card">
            <div class="product-image">
              ${product.image
                ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.replaceWith(createImagePlaceholder())">`
                : `<span>[ADD PRODUCT IMAGE ${index + 1}]</span>`}
            </div>
            <div class="product-details">
              <h4>${escapeHtml(product.name)}</h4>
              <p class="product-price">${escapeHtml(product.price)}</p>
              <p class="product-description">${escapeHtml(product.description)}</p>
              ${category.id === "watches" && index === 0
                ? `<a class="button button-primary order-button"
                    href="${getWhatsAppUrl(`Assalamualaikum! Mujhe ${product.name} watch order karni hai. Price ${product.price}`)}"
                    target="_blank" rel="noopener">
                    Order Now
                  </a>`
                : `<button class="button button-primary order-button" type="button"
                    data-product-name="${escapeHtml(product.name)}"
                    data-product-price="${escapeHtml(product.price)}">
                    Order Now
                  </button>`}
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function createImagePlaceholder() {
  const placeholder = document.createElement("span");
  placeholder.textContent = "[ADD PRODUCT IMAGE]";
  return placeholder;
}

function setupMenu() {
  const menu = document.getElementById("main-menu");
  const toggle = document.querySelector(".menu-toggle");
  const closeButton = document.querySelector(".menu-close");
  const overlay = document.querySelector(".menu-overlay");

  menu.inert = true;

  function setMenu(open) {
    menu.inert = !open;
    menu.classList.toggle("open", open);
    overlay.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  closeButton.addEventListener("click", () => setMenu(false));
  overlay.addEventListener("click", () => setMenu(false));
  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
  });
}

function setupTheme() {
  const themeToggle = document.querySelector(".theme-toggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("sarevia-theme");
  const initialTheme = savedTheme === "dark" ? "dark" : "light";

  root.setAttribute("data-theme", initialTheme);
  themeToggle.setAttribute("aria-label", initialTheme === "dark" ? "Switch to light mode" : "Switch to dark mode");

  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("sarevia-theme", nextTheme);
    themeToggle.setAttribute("aria-label", nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  });
}

function setupFaq() {
  document.querySelectorAll(".faq-question").forEach(question => {
    question.addEventListener("click", () => {
      const item = question.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const isOpen = item.classList.contains("open");

      document.querySelectorAll(".faq-item.open").forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove("open");
          openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          openItem.querySelector(".faq-answer").style.maxHeight = null;
        }
      });

      item.classList.toggle("open", !isOpen);
      question.setAttribute("aria-expanded", String(!isOpen));
      answer.style.maxHeight = isOpen ? null : `${answer.scrollHeight}px`;
    });
  });
}

function setupOrderButtons() {
  document.querySelectorAll("button.order-button").forEach(button => {
    button.addEventListener("click", () => {
      const name = button.dataset.productName;
      const price = button.dataset.productPrice;
      openWhatsApp(`Hello Sarevia Collection! I am interested in ordering ${name}. The displayed price is ${price}. Please provide more details about ordering.`);
    });
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = form.fullName.value.trim();
    const message = form.message.value.trim();

    if (!name || !message) {
      status.textContent = "Please enter your full name and message.";
      if (!name) form.fullName.focus();
      else form.message.focus();
      return;
    }

    status.textContent = "";
    openWhatsApp(`Hello Sarevia Collection!\nMy Name: ${name}\nMy Message: ${message}`);
  });
}

function setupSocialLinks() {
  const whatsappLink = document.querySelector(".footer-whatsapp");
  const footerWhatsAppText = document.querySelector(".footer-whatsapp-text");
  const floatingWhatsApp = document.querySelector(".floating-whatsapp");
  const emailLinks = document.querySelectorAll(".footer-email");
  const tiktokLink = document.querySelector(".social-tiktok");
  const instagramLink = document.querySelector(".social-instagram");

  const generalMessage = "Hello Sarevia Collection! I would like to know more about your jewellery collection.";
  const whatsappUrl = getWhatsAppUrl(generalMessage);
  [whatsappLink, footerWhatsAppText, floatingWhatsApp].forEach(link => {
    if (whatsappUrl && link) link.href = whatsappUrl;
  });

  if (SETTINGS.email) {
    emailLinks.forEach(link => {
      link.href = `mailto:${SETTINGS.email}`;
    });
  }

  if (tiktokLink) tiktokLink.href = SETTINGS.tiktokUrl;
  if (instagramLink) instagramLink.href = SETTINGS.instagramUrl;
}

function setupBackToTop() {
  const button = document.querySelector(".back-to-top");
  window.addEventListener("scroll", () => {
    button.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

renderProducts();
setupMenu();
setupTheme();
setupFaq();
setupOrderButtons();
setupContactForm();
setupSocialLinks();
setupBackToTop();
const chatBtn = document.getElementById("chat-btn");
const chatBox = document.getElementById("chat-box");
chatBtn.addEventListener("click", () => {
  chatBox.classList.toggle("open");
});