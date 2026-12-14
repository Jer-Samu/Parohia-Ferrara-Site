document.addEventListener("DOMContentLoaded", () => {
  let currentLang = localStorage.getItem("parohia_lang") || "ro";
  let currentCategory = "all";
  let searchQuery = "";
  let currentSlideIndex = 0;
  let sliderInterval = null;

  // Rimuove automaticamente eventuali vecchie immagini placehold.co rimaste nelle sottopagine
  const realFallbackPhotos = [
    "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1000&q=85"
  ];
  document.querySelectorAll("img").forEach((img, idx) => {
    if (img.src && img.src.includes("placehold.co")) {
      if (img.classList.contains("priest-avatar")) {
        img.src = "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&w=400&q=85";
      } else {
        img.src = realFallbackPhotos[idx % realFallbackPhotos.length];
      }
    }
  });

  const langButtons = document.querySelectorAll(".lang-btn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navList = document.getElementById("navList");
  const copyIbanBtn = document.getElementById("copyIbanBtn");
  const searchInput = document.getElementById("siteSearchInput");
  const searchBtn = document.getElementById("siteSearchBtn");
  const modalBackdrop = document.getElementById("articleModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // 1. Dati di contatto reali
  const phoneEl = document.getElementById("contactPhone");
  const emailEl = document.getElementById("contactEmail");
  const ibanEl = document.getElementById("parishIban");
  if (phoneEl) phoneEl.textContent = PARISH_DATA.contact.phone;
  if (emailEl) emailEl.textContent = PARISH_DATA.contact.email;
  if (ibanEl) ibanEl.textContent = PARISH_DATA.contact.iban;

  // 2. Data odierna nel widget calendario
  const dayDisplayEl = document.getElementById("currentDayDisplay");
  if (dayDisplayEl) {
    const now = new Date();
    dayDisplayEl.textContent = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
  }

  // 3. Countdown Live al 26 Dicembre (Hramul Sfântului Nicodim)
  function updateCountdown() {
    const cdDays = document.getElementById("cdDays");
    if (!cdDays) return;

    const today = new Date();
    let targetYear = today.getFullYear();
    let feastDate = new Date(targetYear, 11, 26, 8, 30, 0);
    if (today > feastDate) {
      feastDate = new Date(targetYear + 1, 11, 26, 8, 30, 0);
    }

    const diff = feastDate - today;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(days).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(mins).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(secs).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 4. Barra scorrevole Loghi Istituzionali con Emblemi Vettoriali SVG
  function getPartnerSvg(type) {
    const svgs = {
      diocese: `<svg class="partner-svg-badge" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="28" fill="#6D1A22" stroke="#C29627" stroke-width="2"/><rect x="28" y="10" width="4" height="40" fill="#E2BE5B"/><rect x="20" y="18" width="20" height="3.5" fill="#E2BE5B"/><rect x="14" y="27" width="32" height="4" fill="#E2BE5B"/><polygon points="22,42 38,37 38,40 22,45" fill="#E2BE5B"/></svg>`,
      patriarchate: `<svg class="partner-svg-badge" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="28" fill="#121824" stroke="#C29627" stroke-width="2"/><path d="M30 10L34 22H46L36 29L40 41L30 34L20 41L24 29L14 22H26L30 10Z" stroke="#E2BE5B" stroke-width="1.8" fill="none"/><rect x="28.5" y="16" width="3" height="28" fill="#E2BE5B"/><rect x="21" y="24" width="18" height="3" fill="#E2BE5B"/></svg>`,
      news: `<svg class="partner-svg-badge" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="28" fill="#6D1A22" stroke="#C29627" stroke-width="2"/><circle cx="30" cy="30" r="16" stroke="#E2BE5B" stroke-width="1.5"/><rect x="28.5" y="14" width="3" height="32" fill="#E2BE5B"/><rect x="18" y="25" width="24" height="3" fill="#E2BE5B"/></svg>`,
      spirituality: `<svg class="partner-svg-badge" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="28" fill="#1E2738" stroke="#C29627" stroke-width="2"/><path d="M18 20C22 18 27 19 30 22C33 19 38 18 42 20V40C38 38 33 39 30 42C27 39 22 38 18 40V20Z" stroke="#E2BE5B" stroke-width="2" fill="none"/><line x1="30" y1="22" x2="30" y2="42" stroke="#E2BE5B" stroke-width="1.8"/></svg>`,
      media: `<svg class="partner-svg-badge" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="28" fill="#6D1A22" stroke="#C29627" stroke-width="2"/><polygon points="25,20 41,30 25,40" fill="#E2BE5B"/></svg>`,
      calendar: `<svg class="partner-svg-badge" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="28" fill="#121824" stroke="#C29627" stroke-width="2"/><rect x="17" y="18" width="26" height="24" rx="3" stroke="#E2BE5B" stroke-width="2"/><line x1="17" y1="25" x2="43" y2="25" stroke="#E2BE5B" stroke-width="2"/><rect x="28.8" y="28" width="2.4" height="11" fill="#E2BE5B"/><rect x="24.5" y="32" width="11" height="2.4" fill="#E2BE5B"/></svg>`
    };
    return svgs[type] || svgs.diocese;
  }

  function renderMarqueeLogos() {
    const track = document.getElementById("logosMarqueeTrack");
    if (!track) return;
    const itemsHtml = PARISH_DATA.partners
      .map(
        (p) => `
        <a href="${p.url}" target="_blank" rel="noopener" class="partner-logo-card">
          ${getPartnerSvg(p.badgeType)}
          <div class="partner-meta">
            <strong>${p.name}</strong>
            <small>${p.sub}</small>
          </div>
        </a>
      `
      )
      .join("");
    track.innerHTML = itemsHtml + itemsHtml;
  }
  renderMarqueeLogos();

  // 5. Hero Slider con Foto Reali
  function renderSlider(lang) {
    const sliderContainer = document.getElementById("heroSlider");
    const dotsContainer = document.getElementById("sliderDots");
    if (!sliderContainer || !dotsContainer) return;

    const slides = PARISH_DATA[lang].slides;
    sliderContainer.innerHTML = slides
      .map(
        (s, idx) => `
        <div class="hero-slide ${idx === currentSlideIndex ? "active" : ""}">
          <div class="hero-slide-bg" style="background-image: url('${s.bg}')"></div>
          <div class="container">
            <div class="hero-slide-content">
              <span class="slide-kicker">${s.kicker}</span>
              <h2>${s.title}</h2>
              <p>${s.desc}</p>
              <a href="${s.btnLink}" class="slide-btn">${s.btnText}</a>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    dotsContainer.innerHTML = slides
      .map(
        (_, idx) => `
        <button type="button" class="slider-dot ${idx === currentSlideIndex ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
      `
      )
      .join("");

    dotsContainer.querySelectorAll(".slider-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide));
      });
    });
  }

  function goToSlide(index) {
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".slider-dot");
    if (!slides.length) return;
    currentSlideIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentSlideIndex));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentSlideIndex));
  }

  function startSliderAutoplay() {
    if (!document.getElementById("heroSlider")) return;
    clearInterval(sliderInterval);
    sliderInterval = setInterval(() => {
      goToSlide(currentSlideIndex + 1);
    }, 6500);
  }

  const sliderPrev = document.getElementById("sliderPrev");
  const sliderNext = document.getElementById("sliderNext");
  if (sliderPrev && sliderNext) {
    sliderPrev.addEventListener("click", () => {
      goToSlide(currentSlideIndex - 1);
      startSliderAutoplay();
    });
    sliderNext.addEventListener("click", () => {
      goToSlide(currentSlideIndex + 1);
      startSliderAutoplay();
    });
  }

  // 6. Render Notizie con Foto Reali e Modal
  function renderNews(lang) {
    const newsFeed = document.getElementById("newsFeed");
    if (!newsFeed) return;

    const dict = PARISH_DATA[lang];
    const filtered = dict.newsItems.filter((item) => {
      const matchesCat = currentCategory === "all" || item.category === currentCategory;
      const matchesSearch =
        !searchQuery ||
        item.title.toLowerCase().includes(searchQuery) ||
        item.excerpt.toLowerCase().includes(searchQuery);
      return matchesCat && matchesSearch;
    });

    if (!filtered.length) {
      newsFeed.innerHTML = `<div class="history-card"><div class="tab-panel active"><p>${
        lang === "ro" ? "Nu au fost găsite anunțuri pentru căutarea selectată." : "Nessun avviso trovato per la ricerca selezionata."
      }</p></div></div>`;
      return;
    }

    newsFeed.innerHTML = filtered
      .map(
        (news) => `
        <article class="news-item">
          <div class="news-media-wrap">
            <img class="news-thumb" src="${news.image}" alt="${news.title}" />
            <div class="news-date-badge">
              <span class="news-day">${news.day}</span>
              <span class="news-month">${news.month}</span>
            </div>
          </div>
          <div class="news-body">
            <div>
              <span class="news-cat-tag">${news.categoryLabel}</span>
              <h4>${news.title}</h4>
              <p>${news.excerpt}</p>
            </div>
            <button type="button" class="read-more-btn" data-news-id="${news.id}">${dict.readMoreLabel}</button>
          </div>
        </article>
      `
      )
      .join("");

    newsFeed.querySelectorAll(".read-more-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.newsId);
        const article = dict.newsItems.find((n) => n.id === id);
        if (article) openArticleModal(article);
      });
    });
  }

  // 7. Modal Lettura Articolo / Lightbox Foto
  function openArticleModal(article) {
    if (!modalBackdrop) return;
    document.getElementById("modalMeta").textContent = `${article.day} ${article.month} 2026 • ${article.categoryLabel}`;
    document.getElementById("modalTitle").textContent = article.title;
    document.getElementById("modalBody").innerHTML =
      `<img src="${article.image}" alt="${article.title}" style="width:100%; height:260px; object-fit:cover; border-radius:8px; margin-bottom:14px;" />` +
      article.fullText.map((p) => `<p>${p}</p>`).join("");
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function openPhotoModal(item) {
    if (!modalBackdrop) return;
    document.getElementById("modalMeta").textContent = "Parohia Ortodoxă Română Ferrara";
    document.getElementById("modalTitle").textContent = item.caption;
    document.getElementById("modalBody").innerHTML = `<img src="${item.src}" alt="${item.caption}" style="width:100%; border-radius:8px; margin-top:6px;" />`;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  // 8. Render Completo Lingua (RO / IT) su tutte le pagine
  function renderLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("parohia_lang", lang);
    const dict = PARISH_DATA[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;

    const tickerTrack = document.getElementById("tickerTrack");
    if (tickerTrack) {
      const tickerHtml = dict.tickerItems.map((t) => `<span class="ticker-item">${t}</span>`).join("");
      tickerTrack.innerHTML = tickerHtml + tickerHtml;
    }

    renderSlider(lang);

    const feastTitleEl = document.getElementById("feastTitle");
    const feastDescEl = document.getElementById("feastDescription");
    const feastListEl = document.getElementById("feastScheduleList");
    if (feastTitleEl) feastTitleEl.textContent = dict.feastTitle;
    if (feastDescEl) feastDescEl.textContent = dict.feastDescription;
    if (feastListEl) {
      feastListEl.innerHTML = dict.feastSchedule
        .map(
          (item) => `
          <div class="feast-day-row">
            <strong>${item.day}</strong>
            <span>${item.time}</span>
          </div>
        `
        )
        .join("");
    }

    renderNews(lang);

    const activitiesGrid = document.getElementById("activitiesGrid");
    if (activitiesGrid) {
      const actAnchors = ["scoala", "tineri", "cor", "filantropie"];
      activitiesGrid.innerHTML = dict.activities
        .map(
          (act, i) => `
          <div class="activity-card">
            <img class="card-cover-img" src="${act.image}" alt="${act.title}" />
            <div class="card-inner-pad">
              <div>
                <h4>${act.title}</h4>
                <p>${act.desc}</p>
              </div>
              <a href="activitati.html#${actAnchors[i] || ""}" class="card-page-link">${dict.readMoreLabel}</a>
            </div>
          </div>
        `
        )
        .join("");
    }

    const sacramentsGrid = document.getElementById("sacramentsGrid");
    if (sacramentsGrid) {
      const sacAnchors = ["botez", "cununie", "sfestanie"];
      sacramentsGrid.innerHTML = dict.sacraments
        .map(
          (sac, i) => `
          <div class="sacrament-card">
            <img class="card-cover-img" src="${sac.image}" alt="${sac.title}" />
            <div class="card-inner-pad">
              <div>
                <h4>${sac.title}</h4>
                <p>${sac.desc}</p>
              </div>
              <a href="taine.html#${sacAnchors[i] || ""}" class="card-page-link">${dict.readMoreLabel}</a>
            </div>
          </div>
        `
        )
        .join("");
    }

    const galleryGrid = document.getElementById("galleryGrid");
    if (galleryGrid) {
      galleryGrid.innerHTML = dict.galleryItems
        .map(
          (g, i) => `
          <div class="gallery-item" data-gal-idx="${i}">
            <img src="${g.src}" alt="${g.caption}" />
            <div class="gallery-caption">${g.caption}</div>
          </div>
        `
        )
        .join("");

      galleryGrid.querySelectorAll(".gallery-item").forEach((el) => {
        el.addEventListener("click", () => {
          const idx = Number(el.dataset.galIdx);
          openPhotoModal(dict.galleryItems[idx]);
        });
      });
    }

    const weeklyContainer = document.getElementById("weeklyScheduleContainer");
    if (weeklyContainer) {
      weeklyContainer.innerHTML = dict.weeklySchedule
        .map(
          (row) => `
          <div class="schedule-row">
            <span class="schedule-day">${row.day}</span>
            <span class="schedule-time">${row.time}</span>
          </div>
        `
        )
        .join("");
    }

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  // Eventi Switch Lingua
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderLanguage(btn.dataset.lang);
    });
  });

  // Filtri Categoria Notizie
  document.querySelectorAll("#newsFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#newsFilters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.cat;
      renderNews(currentLang);
    });
  });

  // Ricerca live
  if (searchBtn && searchInput) {
    const handleSearch = () => {
      searchQuery = searchInput.value.trim().toLowerCase();
      renderNews(currentLang);
      const stiriEl = document.getElementById("stiri");
      if (stiriEl) stiriEl.scrollIntoView({ behavior: "smooth" });
    };
    searchBtn.addEventListener("click", handleSearch);
    searchInput.addEventListener("keyup", (e) => {
      if (e.key === "Enter") handleSearch();
      if (!searchInput.value.trim()) {
        searchQuery = "";
        renderNews(currentLang);
      }
    });
  }

  // Tabs Storia Parrocchia / Chiesa / Santo
  document.querySelectorAll(".history-tabs .tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".history-tabs .tab-btn").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const targetPanel = document.getElementById(`panel-${tab.dataset.tab}`);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  // Form Prenotazione su program.html
  const requestForm = document.getElementById("parishRequestForm");
  if (requestForm) {
    requestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reqName").value.trim();
      const phone = document.getElementById("reqPhone").value.trim();
      const type = document.getElementById("reqType").value;
      const notes = document.getElementById("reqNotes").value.trim();
      const feedback = document.getElementById("formFeedback");

      feedback.style.display = "block";
      feedback.innerHTML = `<strong>Doamne ajută, ${name}!</strong> Cererea dumneavoastră pentru <em>${type}</em> (Tel: ${phone}${notes ? ` — ${notes}` : ""}) este pregătită. Puteți transmite aceste detalii direct Părintelui Paroh Vasile Jora la numărul afișat în secțiunea Contact.`;
    });
  }

  // Menu Mobile
  if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Copia IBAN
  if (copyIbanBtn) {
    copyIbanBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(PARISH_DATA.contact.iban).then(() => {
        copyIbanBtn.textContent = PARISH_DATA[currentLang].copiedBtn;
        setTimeout(() => {
          copyIbanBtn.textContent = PARISH_DATA[currentLang].copyBtn;
        }, 2500);
      });
    });
  }

  // Avvio iniziale
  renderLanguage(currentLang);
  startSliderAutoplay();
});