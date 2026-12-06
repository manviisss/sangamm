// Curated & Actual Store Photography for Products & Store Gallery
const PRODUCTS = [
  {
    id: "notebooks-books",
    category: "books",
    categoryLabel: "Notebooks & Books",
    title: "Notebooks, Registers & Solved Papers",
    desc: "All sizes of ruled/unruled copies, spiral registers, textbooks, and exam solved papers.",
    badge: "Exam Ready",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "pens-markers",
    category: "stationery",
    categoryLabel: "Stationery & Art",
    title: "Pens, Highlighters & Geometry Boxes",
    desc: "Ball & gel pens (Reynolds, Linc, Flair, Hauser), Camlin compass boxes, and highlighters.",
    badge: "Top Brands",
    image: "stationery-wall.jpg"
  },
  {
    id: "art-craft",
    category: "stationery",
    categoryLabel: "Stationery & Art",
    title: "Colors, Crayons & Craft Adhesives",
    desc: "Doms, Nataraj & Faber-Castell color pencils, crayons, Fevicol/Fevigum, and stamp pads.",
    badge: "10% Xmas Combo",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "novelty-pens",
    category: "stationery",
    categoryLabel: "Stationery & Art",
    title: "Cartoon Multicolor Pens & Scented Tubes",
    desc: "Fun kids' character multicolor pens and fresh fruit scented paper-soap/eraser tubes.",
    badge: "Secret Santa Pick",
    image: "novelty-pens.jpg"
  },
  {
    id: "gift-mugs",
    category: "gifts",
    categoryLabel: "Gifts & Mugs",
    title: "Printed Coffee Mugs & Tea Sets",
    desc: "Christmas & birthday mugs, smiley mugs, quote mugs, and boxed cup-and-saucer gift sets.",
    badge: "20% Xmas OFF",
    image: "frames-mugs.jpg"
  },
  {
    id: "wall-frames",
    category: "gifts",
    categoryLabel: "Gifts & Mugs",
    title: "Decorative & Devotional Wall Frames",
    desc: "Framed Radha-Krishna, Shiva-Parvati, Ganesha, and scenic wall art for home gifting.",
    badge: "20% Xmas OFF",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "lunch-bottles",
    category: "gifts",
    categoryLabel: "Gifts & Mugs",
    title: "Lunch Boxes, Bottles & School Bags",
    desc: "Insulated lunch boxes, water bottles, and durable school bags for daily student use.",
    badge: "Daily Essentials",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "toys-sports",
    category: "toys",
    categoryLabel: "Toys & Sports",
    title: "Soft Toys, Cushions & Badminton Sets",
    desc: "Plush dolls, emoji cushions, toy keyboards, and badminton racket sets for kids.",
    badge: "15% Xmas OFF",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80"
  }
];

const GALLERY = [
  {
    src: "stationery-wall.jpg",
    caption: "Real Store Wall — Complete Doms, Camlin, Nataraj, Pens, Colors & Badminton Sets",
    isRealShop: true,
    tag: "Store Shelves"
  },
  {
    src: "frames-mugs.jpg",
    caption: "Real Gift Counter — Smiley & Birthday Mugs, Tea Cup Sets, Copies & Devotional Wall Frames",
    isRealShop: true,
    tag: "Gift Showcase"
  },
  {
    src: "novelty-pens.jpg",
    caption: "Real Kids' Counter — Cartoon Multicolor Pens & Fresh Fruit Scented Paper-Soap Tubes",
    isRealShop: true,
    tag: "Kids' Favorites"
  },
  {
    src: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=1000&q=80",
    caption: "Festive Christmas Gift Wrapping & Holiday Hampers Ready at Sangam Store",
    isRealShop: false
  },
  {
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80",
    caption: "Art & Craft Supplies — Doms, Camlin, Nataraj & Faber-Castell Ranges",
    isRealShop: false
  },
  {
    src: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=1000&q=80",
    caption: "Kids' Favorite Soft Toys, Cushions, Sports & Secret Santa Gifts",
    isRealShop: false
  }
];

let activeCategory = "all";
let searchQuery = "";
let currentLightboxIdx = 0;

// 1. Render Products (Compact h-36 image frames so shop photos stay crisp)
function renderProducts() {
  const grid = document.getElementById("product-grid");
  const emptyMsg = document.getElementById("no-products-msg");
  const q = searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyMsg.classList.remove("hidden");
    return;
  }

  emptyMsg.classList.add("hidden");
  grid.innerHTML = filtered.map(p => `
    <article class="bg-[#0F3D2E] rounded-2xl border border-[#236B53] hover:border-[#FF6B5B] overflow-hidden shadow-lg transition-all flex flex-col group">
      <div class="relative h-36 overflow-hidden bg-[#072219]">
        <img
          src="${p.image}"
          onerror="this.src='https://placehold.co/600x400/0F3D2E/FAFBF9?text=${encodeURIComponent(p.categoryLabel)}'"
          alt="${p.title}"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span class="absolute top-2.5 right-2.5 text-[11px] font-extrabold bg-[#072219]/90 text-[#FF8E81] border border-[#FF6B5B]/50 px-2.5 py-0.5 rounded-full">
          ${p.badge}
        </span>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block text-[11px] font-bold uppercase tracking-wide text-[#FF8577] bg-[#FF6B5B]/15 px-2.5 py-1 rounded-full">${p.categoryLabel}</span>
          <h3 class="text-base font-bold text-white mt-2.5">${p.title}</h3>
          <p class="text-xs sm:text-sm text-emerald-100/75 mt-1.5 leading-relaxed">${p.desc}</p>
        </div>
        <button type="button" data-inquire="${p.title}" class="inquire-btn w-full inline-flex items-center justify-center gap-1.5 bg-[#072219] hover:bg-[#FF6B5B] text-emerald-100 hover:text-white border border-[#236B53] hover:border-[#FF6B5B] text-xs font-bold py-2.5 rounded-xl transition-colors">
          <span>Inquire About This</span>
        </button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".inquire-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const itemTitle = btn.getAttribute("data-inquire");
      const itemInput = document.getElementById("inq-item");
      itemInput.value = itemTitle;
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      itemInput.focus();
    });
  });
}

// 2. Render Gallery (Dedicated Real Store Small Frames + Curated Highlights)
function renderGallery() {
  const realGrid = document.getElementById("real-store-grid");
  const grid = document.getElementById("gallery-grid");

  const realItems = GALLERY.map((item, idx) => ({ ...item, idx })).filter(item => item.isRealShop);
  const curatedItems = GALLERY.map((item, idx) => ({ ...item, idx })).filter(item => !item.isRealShop);

  realGrid.innerHTML = realItems.map(item => `
    <button type="button" data-idx="${item.idx}" class="gallery-item group relative rounded-2xl overflow-hidden border-2 border-[#FF6B5B]/50 hover:border-amber-300 bg-[#0F3D2E] p-1.5 text-left focus:outline-none focus:ring-2 focus:ring-[#FF6B5B] shadow-md transition-all">
      <div class="relative rounded-xl overflow-hidden">
        <img
          src="${item.src}"
          onerror="this.src='https://placehold.co/600x400/0F3D2E/FAFBF9?text=Sangam+Store'"
          alt="${item.caption}"
          class="w-full h-40 sm:h-44 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span class="absolute top-2 left-2 text-[10px] font-extrabold bg-[#FF6B5B] text-white px-2.5 py-0.5 rounded-full shadow">
          ${item.tag}
        </span>
      </div>
      <p class="text-[11px] font-semibold text-emerald-100 px-1.5 pt-2 pb-1 line-clamp-2">
        ${item.caption}
      </p>
    </button>
  `).join("");

  grid.innerHTML = curatedItems.map(item => `
    <button type="button" data-idx="${item.idx}" class="gallery-item group relative rounded-2xl overflow-hidden border border-[#236B53] hover:border-[#FF6B5B] bg-[#072219] text-left focus:outline-none focus:ring-2 focus:ring-[#FF6B5B] shadow-lg">
      <img
        src="${item.src}"
        onerror="this.src='https://placehold.co/600x400/0F3D2E/FAFBF9?text=Store+Gallery'"
        alt="${item.caption}"
        class="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041711] via-[#041711]/75 to-transparent p-3.5">
        <p class="text-xs font-medium text-white">${item.caption}</p>
      </div>
    </button>
  `).join("");

  document.querySelectorAll(".gallery-item").forEach(btn => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.getAttribute("data-idx")));
    });
  });
}

function openLightbox(idx) {
  currentLightboxIdx = (idx + GALLERY.length) % GALLERY.length;
  const item = GALLERY[currentLightboxIdx];
  document.getElementById("lightbox-img").src = item.src;
  document.getElementById("lightbox-img").alt = item.caption;
  document.getElementById("lightbox-caption").textContent = item.caption;
  document.getElementById("lightbox-modal").classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("lightbox-modal").classList.add("hidden");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.add("hidden"), 4200);
}

// 3. Moving JavaScript Christmas Lights Generator
function initChristmasLights() {
  const bar = document.getElementById("christmas-lights-bar");
  const colors = ["light-coral", "light-gold", "light-mint", "light-white"];
  const count = Math.max(16, Math.floor(window.innerWidth / 48));
  bar.innerHTML = Array.from({ length: count }, (_, i) => {
    const cls = colors[i % colors.length];
    return `<span class="light-bulb ${cls}"></span>`;
  }).join("");
}

// 4. Moving JavaScript Snowfall Engine
function initSnowfall() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let snowActive = true;

  const flakeCount = Math.min(75, Math.floor(width / 18));
  const flakes = Array.from({ length: flakeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.8 + 1.1,
    speedY: Math.random() * 0.9 + 0.35,
    drift: Math.random() * 0.6 - 0.3,
    phase: Math.random() * Math.PI * 2,
    opacity: Math.random() * 0.55 + 0.25
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initChristmasLights();
  });

  function animateSnow() {
    ctx.clearRect(0, 0, width, height);
    if (snowActive) {
      for (const f of flakes) {
        f.phase += 0.015;
        f.y += f.speedY;
        f.x += f.drift + Math.sin(f.phase) * 0.35;

        if (f.y > height + 5) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        if (f.x > width + 5) f.x = -5;
        if (f.x < -5) f.x = width + 5;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 245, ${f.opacity})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(animateSnow);
  }

  animateSnow();

  const toggleBtn = document.getElementById("snow-toggle-btn");
  const snowLabel = document.getElementById("snow-label");
  toggleBtn.addEventListener("click", () => {
    snowActive = !snowActive;
    snowLabel.textContent = snowActive ? "Snow On" : "Snow Off";
    toggleBtn.classList.toggle("opacity-70", !snowActive);
  });
}

// 5. Scroll Reveal Observer
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));
}

// Copy Promo Code Helper (iFrame-safe)
document.getElementById("copy-promo-btn").addEventListener("click", () => {
  const code = document.getElementById("promo-code-text").textContent.trim();
  const tempInput = document.createElement("input");
  tempInput.value = code;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand("copy");
    showToast(`Promo code "${code}" copied! Mention it at the counter or on WhatsApp.`);
  } catch (err) {
    showToast(`Use code "${code}" at Sangam Stationery & Gift Store!`);
  }
  document.body.removeChild(tempInput);
});

// Claim Deal Buttons
document.querySelectorAll(".claim-deal-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const deal = btn.getAttribute("data-deal");
    const itemInput = document.getElementById("inq-item");
    itemInput.value = `${deal} (Code: SANGAMXMAS)`;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    itemInput.focus();
  });
});

// Navigation & Filtering Listeners
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

document.querySelectorAll(".mobile-nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mobile-menu").classList.add("hidden");
  });
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeCategory = btn.getAttribute("data-category");
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.remove("bg-[#FF6B5B]", "text-white", "shadow-md");
      b.classList.add("bg-[#0F3D2E]", "text-emerald-100", "border", "border-[#236B53]");
    });
    btn.classList.remove("bg-[#0F3D2E]", "text-emerald-100", "border", "border-[#236B53]");
    btn.classList.add("bg-[#FF6B5B]", "text-white", "shadow-md");
    renderProducts();
  });
});

document.getElementById("product-search").addEventListener("input", e => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => openLightbox(currentLightboxIdx - 1));
document.getElementById("lightbox-next").addEventListener("click", () => openLightbox(currentLightboxIdx + 1));
document.getElementById("lightbox-modal").addEventListener("click", e => {
  if (e.target.id === "lightbox-modal") closeLightbox();
});

document.addEventListener("keydown", e => {
  const modal = document.getElementById("lightbox-modal");
  if (modal.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(currentLightboxIdx - 1);
  if (e.key === "ArrowRight") openLightbox(currentLightboxIdx + 1);
});

document.getElementById("inquiry-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("inq-name").value.trim();
  const phone = document.getElementById("inq-phone").value.trim();
  const msg = document.getElementById("inq-message").value.trim();
  const errBox = document.getElementById("form-error");

  if (!name || !phone || !msg) {
    errBox.textContent = "Please fill in your name, phone number, and message.";
    errBox.classList.remove("hidden");
    return;
  }
  errBox.classList.add("hidden");
  showToast(`Thank you, ${name}! Your inquiry is ready — call 8410233432 or send via WhatsApp.`);
  e.target.reset();
});

document.getElementById("whatsapp-send-btn").addEventListener("click", () => {
  const name = document.getElementById("inq-name").value.trim() || "Customer";
  const item = document.getElementById("inq-item").value.trim();
  const msg = document.getElementById("inq-message").value.trim() || "Hello, I would like to inquire about items at Sangam Stationery & Gift Store.";
  const text = `Hello Nitin ji, I am ${name}.${item ? " Item: " + item + "." : ""} ${msg}`;
  window.open(`https://wa.me/918410233432?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

// Initialize App
window.addEventListener("DOMContentLoaded", () => {
  initChristmasLights();
  initSnowfall();
  initScrollReveal();
  renderProducts();
  renderGallery();
  if (window.lucide) window.lucide.createIcons();
});
