// ==========================================
// AVYAN BAKEHOUSE — INTERACTIVE JAVASCRIPT
// ==========================================

// 1. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// 2. SMART MENU SEARCH & CATEGORY FILTERS
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const menuSearch = document.getElementById("menuSearch");
const menuEmptyState = document.getElementById("menuEmptyState");

let activeCategory = "all";

function applyMenuFilters() {
  const query = menuSearch ? menuSearch.value.trim().toLowerCase() : "";
  let visibleCount = 0;

  productCards.forEach((card) => {
    const category = card.dataset.category || "";
    const searchable = (card.dataset.name || "").toLowerCase();

    const matchesCategory = activeCategory === "all" || activeCategory === category;
    const matchesSearch = !query || searchable.includes(query);
    const shouldShow = matchesCategory && matchesSearch;

    card.classList.toggle("hidden", !shouldShow);

    if (shouldShow) {
      visibleCount += 1;
    } else {
      const video = card.querySelector(".product-video");
      const productMedia = card.querySelector(".video-product");
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
      if (productMedia) {
        productMedia.classList.remove("is-playing");
      }
    }
  });

  if (menuEmptyState) {
    menuEmptyState.hidden = visibleCount > 0;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter || "all";
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    applyMenuFilters();
  });
});

if (menuSearch) {
  menuSearch.addEventListener("input", applyMenuFilters);
}

// 3. PRODUCT VIDEO HOVER EFFECT (DESKTOP)
const videoProducts = document.querySelectorAll(".video-product");
const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function stopProductVideo(product) {
  const video = product.querySelector(".product-video");
  if (!video) return;
  video.pause();
  video.currentTime = 0;
  product.classList.remove("is-playing");
}

if (supportsHover) {
  videoProducts.forEach((product) => {
    const video = product.querySelector(".product-video");
    if (!video) return;

    product.addEventListener("pointerenter", () => {
      video.load();
      product.classList.add("is-playing");
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => product.classList.remove("is-playing"));
      }
    });

    product.addEventListener("pointerleave", () => stopProductVideo(product));
  });
} else if ("IntersectionObserver" in window) {
  const mobileVideoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const product = entry.target;
        const video = product.querySelector(".product-video");
        if (!video) return;

        if (entry.isIntersecting) {
          video.load();
          product.classList.add("is-playing");
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => product.classList.remove("is-playing"));
          }
        } else {
          stopProductVideo(product);
        }
      });
    },
    { threshold: 0.55 }
  );

  videoProducts.forEach((product) => mobileVideoObserver.observe(product));
}

// 4. INTERACTIVE PRODUCT & IMAGE LIGHTBOX
const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxVideo = document.getElementById("lightboxVideo");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDescription = document.getElementById("lightboxDescription");
const lightboxPrice = document.getElementById("lightboxPrice");
const lightboxToggleVideo = document.getElementById("lightboxToggleVideo");
const lightboxClose = document.getElementById("lightboxClose");
const mediaTriggers = document.querySelectorAll(".media-trigger");

let showingVideoInModal = false;

function resetModalMedia() {
  showingVideoInModal = false;
  if (lightboxVideo) {
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.hidden = true;
  }
  if (lightboxImage) {
    lightboxImage.hidden = false;
  }
  if (lightboxToggleVideo) {
    lightboxToggleVideo.textContent = "Watch Preparation Video";
  }
}

function openLightbox(trigger) {
  if (!imageLightbox || !lightboxImage || !lightboxTitle || !lightboxDescription) return;
  const image = trigger.querySelector("img");
  if (!image) return;

  resetModalMedia();

  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxTitle.textContent = trigger.dataset.title || image.alt;
  lightboxDescription.textContent = trigger.dataset.description || "";

  if (lightboxPrice) {
    const price = trigger.dataset.price;
    lightboxPrice.textContent = price ? `${price} (Sample)` : "";
    lightboxPrice.hidden = !price;
  }

  if (lightboxToggleVideo && lightboxVideo) {
    const videoSrc = trigger.dataset.video;
    if (videoSrc) {
      lightboxToggleVideo.hidden = false;
      lightboxToggleVideo.dataset.video = videoSrc;
    } else {
      lightboxToggleVideo.hidden = true;
    }
  }

  imageLightbox.showModal();
  document.body.style.overflow = "hidden";
}

if (lightboxToggleVideo && lightboxVideo && lightboxImage) {
  lightboxToggleVideo.addEventListener("click", () => {
    showingVideoInModal = !showingVideoInModal;
    if (showingVideoInModal) {
      lightboxVideo.src = lightboxToggleVideo.dataset.video || "";
      lightboxImage.hidden = true;
      lightboxVideo.hidden = false;
      lightboxVideo.play().catch(() => {});
      lightboxToggleVideo.textContent = "View Photograph";
    } else {
      lightboxVideo.pause();
      lightboxVideo.hidden = true;
      lightboxImage.hidden = false;
      lightboxToggleVideo.textContent = "Watch Preparation Video";
    }
  });
}

mediaTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => openLightbox(trigger));
});

function closeLightbox() {
  if (!imageLightbox) return;
  resetModalMedia();
  imageLightbox.close();
  document.body.style.overflow = "";
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (imageLightbox) {
  imageLightbox.addEventListener("click", (event) => {
    if (event.target === imageLightbox) closeLightbox();
  });
  imageLightbox.addEventListener("close", () => {
    resetModalMedia();
    document.body.style.overflow = "";
  });
}

// 5. BUILD YOUR OWN BAKERY BOX (SAMPLE DEMO)
const boxProducts = [
  { id: "sourdough", name: "Slow-rise sourdough", price: 320, qty: 1 },
  { id: "croissant", name: "Butter croissant", price: 180, qty: 2 },
  { id: "brownie", name: "Chocolate indulgence", price: 220, qty: 0 },
  { id: "country", name: "Country loaf", price: 280, qty: 0 },
  { id: "pastry", name: "Morning pastry", price: 190, qty: 0 },
  { id: "sweet", name: "Little sweet things", price: 240, qty: 0 }
];

const boxItemsList = document.getElementById("boxItemsList");
const boxTotalEl = document.getElementById("boxTotal");
const boxCountEl = document.getElementById("boxCount");

function renderBoxBuilder() {
  if (!boxItemsList || !boxTotalEl || !boxCountEl) return;

  boxItemsList.innerHTML = "";
  let total = 0;
  let count = 0;

  boxProducts.forEach((item, index) => {
    total += item.price * item.qty;
    count += item.qty;

    const row = document.createElement("div");
    row.className = "box-item-row";
    row.innerHTML = `
      <div>
        <div class="box-item-name">${item.name}</div>
        <div class="box-item-price">₹${item.price}</div>
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn" data-index="${index}" data-delta="-1" aria-label="Decrease ${item.name} quantity">−</button>
        <span>${item.qty}</span>
        <button type="button" class="qty-btn" data-index="${index}" data-delta="1" aria-label="Increase ${item.name} quantity">+</button>
      </div>
    `;
    boxItemsList.appendChild(row);
  });

  boxTotalEl.textContent = `₹${total.toLocaleString("en-IN")}`;
  boxCountEl.textContent = `${count} ${count === 1 ? "item" : "items"} selected`;

  boxItemsList.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const delta = Number(btn.dataset.delta);
      boxProducts[idx].qty = Math.max(0, boxProducts[idx].qty + delta);
      renderBoxBuilder();
    });
  });
}

renderBoxBuilder();

// 6. PERFECT PAIRING FINDER
const pairingData = {
  morning: {
    title: "Butter Croissant + Double Espresso",
    desc: "Crisp, laminated cultured butter balanced by a rich, syrupy dark-roast espresso."
  },
  afternoon: {
    title: "Slow-Rise Sourdough + Pour-Over Coffee",
    desc: "Toasted sourdough with cultured butter alongside a clean, aromatic single-origin pour-over."
  },
  sweet: {
    title: "Chocolate Indulgence + Warm Oat Latte",
    desc: "Deep dark cocoa brownie paired with velvety steamed oat milk and espresso."
  },
  sharing: {
    title: "Country Loaf + Spiced Chai",
    desc: "Hearty stone-milled wheat loaf made for tearing and sharing over warm, spiced chai."
  }
};

const moodButtons = document.querySelectorAll(".mood-btn");
const pairingTitle = document.getElementById("pairingTitle");
const pairingDesc = document.getElementById("pairingDesc");

moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    moodButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const rec = pairingData[btn.dataset.mood];
    if (rec && pairingTitle && pairingDesc) {
      pairingTitle.textContent = rec.title;
      pairingDesc.textContent = rec.desc;
    }
  });
});

// 7. SEASONAL COLLECTIONS SWITCHER
const collectionsData = {
  daily: [
    { tag: "01 / THE CLASSIC", status: "Freshly Baked", statusClass: "fresh", title: "Slow-rise sourdough", desc: "Golden crust, open crumb, and a balanced, gentle tang." },
    { tag: "02 / THE FLAKY ONE", status: "Limited Batch", statusClass: "limited", title: "Butter croissant", desc: "Delicate, shattering layers with a rich cultured-butter aroma." },
    { tag: "03 / THE CHOCOLATE FIX", status: "Sold Out", statusClass: "sold", title: "Fudgy brownie", desc: "Deep, dark cocoa with a crisp crust and a soft centre." }
  ],
  seasonal: [
    { tag: "01 / AUTUMN SPICE", status: "Freshly Baked", statusClass: "fresh", title: "Cinnamon brioche", desc: "Soft enriched dough swirled with brown butter and warm spice." },
    { tag: "02 / ROASTED NUT", status: "Limited Batch", statusClass: "limited", title: "Hazelnut tart", desc: "Crisp cocoa pastry filled with roasted hazelnut frangipane." },
    { tag: "03 / HARVEST LOAF", status: "Freshly Baked", statusClass: "fresh", title: "Seeded country loaf", desc: "Toasted sesame, flax, and sunflower seeds folded into wheat dough." }
  ],
  weekend: [
    { tag: "01 / SATURDAY SPECIAL", status: "Limited Batch", statusClass: "limited", title: "Almond croissant", desc: "Twice-baked with almond cream and toasted flaked almonds." },
    { tag: "02 / TABLE LOAF", status: "Freshly Baked", statusClass: "fresh", title: "Rosemary focaccia", desc: "Olive-oil rich, pillowy crumb topped with sea salt and rosemary." },
    { tag: "03 / AFTERNOON BOX", status: "Freshly Baked", statusClass: "fresh", title: "Little sweet things", desc: "A curated quartet of bite-sized patisserie for sharing." }
  ]
};

const collectionTabs = document.querySelectorAll(".collection-tab");
const collectionGrid = document.getElementById("collectionGrid");

function renderCollection(key) {
  if (!collectionGrid) return;
  const items = collectionsData[key] || collectionsData.daily;
  collectionGrid.innerHTML = items
    .map(
      (item) => `
      <article class="today-card">
        <div class="today-card-top">
          <span class="editorial-label">${item.tag}</span>
          <span class="bake-status ${item.statusClass}">${item.status}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `
    )
    .join("");
}

renderCollection("daily");

collectionTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    collectionTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderCollection(tab.dataset.collection);
  });
});

// 8. TEXTURE COMPARISON SLIDER
const compareRange = document.getElementById("compareRange");
const compareOverlay = document.getElementById("compareOverlay");
const compareHandle = document.getElementById("compareHandle");

if (compareRange && compareOverlay && compareHandle) {
  compareRange.addEventListener("input", () => {
    const val = `${compareRange.value}%`;
    compareOverlay.style.width = val;
    compareHandle.style.left = val;
  });
}

// 9. BEHIND THE BAKE TIMELINE
const processStepsData = [
  {
    title: "01. Mixing — Flour, Water & Wild Starter",
    desc: "Stone-milled flour and cool water rest together in autolyse before our house starter is gently folded in."
  },
  {
    title: "02. Kneading — Building Gentle Strength",
    desc: "Coil folds every thirty minutes develop elasticity without overworking the delicate dough."
  },
  {
    title: "03. Proofing — 36-Hour Cold Fermentation",
    desc: "Shaped loaves rest overnight in linen-lined baskets, deepening flavour and aroma."
  },
  {
    title: "04. Scoring — The Baker’s Signature",
    desc: "A swift, confident slash with a lame guides how the loaf blooms in the hot oven."
  },
  {
    title: "05. Baking — Stone Hearth & Steam",
    desc: "Baked on blazing stone hearths with a burst of steam for a deeply caramelised, blistered crust."
  }
];

const processStepButtons = document.querySelectorAll(".process-step");
const processTitle = document.getElementById("processTitle");
const processDesc = document.getElementById("processDesc");

processStepButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    processStepButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const step = processStepsData[Number(btn.dataset.step)];
    if (step && processTitle && processDesc) {
      processTitle.textContent = step.title;
      processDesc.textContent = step.desc;
    }
  });
});

// 10. DIGITAL GIFT CARD PREVIEW
const giftRecipient = document.getElementById("giftRecipient");
const giftAmount = document.getElementById("giftAmount");
const previewRecipient = document.getElementById("previewRecipient");
const previewAmount = document.getElementById("previewAmount");
const giftCardVisual = document.getElementById("giftCardVisual");
const themeButtons = document.querySelectorAll(".theme-btn");

if (giftRecipient && previewRecipient) {
  giftRecipient.addEventListener("input", () => {
    previewRecipient.textContent = giftRecipient.value.trim() || "Friend";
  });
}

if (giftAmount && previewAmount) {
  giftAmount.addEventListener("change", () => {
    previewAmount.textContent = giftAmount.value;
  });
}

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    themeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (giftCardVisual) {
      giftCardVisual.className = `gift-card-visual theme-${btn.dataset.theme}`;
    }
  });
});

// 11. PRE-ORDER / INQUIRY FORM
const inquiryForm = document.getElementById("inquiryForm");
const formFeedback = document.getElementById("formFeedback");

if (inquiryForm && formFeedback) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const contact = document.getElementById("guestEmail").value.trim();
    const message = document.getElementById("guestMessage").value.trim();

    if (!name || !contact || !message) {
      formFeedback.textContent = "Please fill in your name, contact, and inquiry details.";
      return;
    }

    const whatsappMessage = [
      "Hello Avyan Bakehouse!",
      `Name: ${name}`,
      `Email or phone: ${contact}`,
      `Inquiry: ${message}`
    ].join("\n");
    const whatsappUrl = `https://wa.me/919820012345?text=${encodeURIComponent(whatsappMessage)}`;

    formFeedback.textContent = "Opening WhatsApp with your inquiry...";
    inquiryForm.reset();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

// 12. SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}
