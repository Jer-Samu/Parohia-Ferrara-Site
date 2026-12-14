document.addEventListener("DOMContentLoaded", () => {
  let currentLang = "ro";
  let currentCategory = "all";
  let searchQuery = "";
  let currentSlideIndex = 0;
  let sliderInterval = null;

  const langButtons = document.querySelectorAll(".lang-btn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navList = document.getElementById("navList");
  const copyIbanBtn = document.getElementById("copyIbanBtn");
  const searchInput = document.getElementById("siteSearchInput");
  const searchBtn = document.getElementById("siteSearchBtn");
  const modalBackdrop = document.getElementById("articleModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // 1. Dati di contatto reali
  document.getElementById("contactPhone").textContent = PARISH_DATA.contact.phone;
  document.getElementById("contactEmail").textContent = PARISH_DATA.contact.email;
  document.getElementById("parishIban").textContent = PARISH_DATA.contact.iban;

  // 2. Data odierna nel widget calendario
  const now = new Date();
  const formattedDate = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
  document.getElementById("currentDayDisplay").textContent = formattedDate;

  // 3. Countdown Live al 26 Dicembre (Hramul Sfântului Nicodim)
  function updateCountdown() {
    const today = new Date();
    let targetYear = today.getFullYear();
    let feastDate = new Date(targetYear, 11, 26, 8, 30, 0); // 26 Dicembre ore 08:30
    if (today > feastDate) {
      feastDate = new Date(targetYear + 1, 11, 26, 8, 30, 0);
    }

    const diff = feastDate - today;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("cdDays").textContent = String(days).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(mins).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(secs).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 4. Barra scorrevole Loghi Istituzionali (Marquee infinito)
  function renderMarqueeLogos() {
    const track = document.getElementById("logosMarqueeTrack");
    const itemsHtml = PARISH_DATA.partners
      .map(
        (p) => `
        <a href="${p.url}" target="_blank" rel="noopener" class="partner-logo-card">
          <div class="partner-emblem">${p.abbr}</div>
          <div class="partner-meta">
            <strong>${p.name}</strong>
            <small>${p.sub}</small>
          </div>
        </a>
      `
      )
      .join("");
    // Duplichiamo per scorrimento continuo senza interruzioni
    track.innerHTML = itemsHtml + itemsHtml;
  }
  renderMarqueeLogos();

  // 5. Hero Slider
  function renderSlider(lang) {
    const slides = PARISH_DATA[lang].slides;
    const sliderContainer = document.getElementById("heroSlider");
    const dotsContainer = document.getElementById("sliderDots");

    sliderContainer.innerHTML = slides
      .map(
        (s, idx) => `
        <div class="hero-slide ${idx === currentSlideIndex ? "active" : ""}" style="background-image: url('${s.bg}')">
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
    clearInterval(sliderInterval);
    sliderInterval = setInterval(() => {
      goToSlide(currentSlideIndex + 1);
    }, 6500);
  }

  document.getElementById("sliderPrev").addEventListener("click", () => {
    goToSlide(currentSlideIndex - 1);
    startSliderAutoplay();
  });

  document.getElementById("sliderNext").addEventListener("click", () => {
    goToSlide(currentSlideIndex + 1);
    startSliderAutoplay();
  });

  // 6. Render Notizie con filtri e ricerca
  function renderNews(lang) {
    const dict = PARISH_DATA[lang];
    const newsFeed = document.getElementById("newsFeed");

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
          <div class="news-date-box">
            <span class="news-day">${news.day}</span>
            <span class="news-month">${news.month}</span>
          </div>
          <div class="news-body">
            <span class="news-cat-tag">${news.categoryLabel}</span>
            <h4>${news.title}</h4>
            <p>${news.excerpt}</p>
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
    document.getElementById("modalMeta").textContent = `${article.day} ${article.month} 2026 • ${article.categoryLabel}`;
    document.getElementById("modalTitle").textContent = article.title;
    document.getElementById("modalBody").innerHTML = article.fullText.map((p) => `<p>${p}</p>`).join("");
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function openPhotoModal(item) {
    document.getElementById("modalMeta").textContent = "Parohia Ortodoxă Română Ferrara";
    document.getElementById("modalTitle").textContent = item.caption;
    document.getElementById("modalBody").innerHTML = `<img src="${item.src}" alt="${item.caption}" style="width:100%; border-radius:8px; margin-top:6px;" />`;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // 8. Render Completo Lingua (RO / IT)
  function renderLanguage(lang) {
    currentLang = lang;
    const dict = PARISH_DATA[lang];
    document.documentElement.lang = lang;

    // Testi statici con data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    searchInput.placeholder = dict.searchPlaceholder;

    // Ticker avvisi rapidi (duplicato per scorrimento continuo)
    const tickerHtml = dict.tickerItems.map((t) => `<span class="ticker-item">${t}</span>`).join("");
    document.getElementById("tickerTrack").innerHTML = tickerHtml + tickerHtml;

    // Hero Slider
    renderSlider(lang);

    // Sezione Festa Speciale / Hram
    document.getElementById("feastTitle").textContent = dict.feastTitle;
    document.getElementById("feastDescription").textContent = dict.feastDescription;
    document.getElementById("feastScheduleList").innerHTML = dict.feastSchedule
      .map(
        (item) => `
        <div class="feast-day-row">
          <strong>${item.day}</strong>
          <span>${item.time}</span>
        </div>
      `
      )
      .join("");

    // Notizie
    renderNews(lang);

    // Attività Parrocchiali
    document.getElementById("activitiesGrid").innerHTML = dict.activities
      .map(
        (act) => `
        <div class="activity-card">
          <span class="activity-icon">${act.icon}</span>
          <h4>${act.title}</h4>
          <p>${act.desc}</p>
        </div>
      `
      )
      .join("");

    // Sacramenti
    document.getElementById("sacramentsGrid").innerHTML = dict.sacraments
      .map(
        (sac) => `
        <div class="sacrament-card">
          <h4>${sac.title}</h4>
          <p>${sac.desc}</p>
        </div>
      `
      )
      .join("");

    // Galleria Foto
    const galleryGrid = document.getElementById("galleryGrid");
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

    // Programma Liturgico Sidebar
    document.getElementById("weeklyScheduleContainer").innerHTML = dict.weeklySchedule
      .map(
        (row) => `
        <div class="schedule-row">
          <span class="schedule-day">${row.day}</span>
          <span class="schedule-time">${row.time}</span>
        </div>
      `
      )
      .join("");

    // Aggiorna bottoni lingua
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
  function handleSearch() {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderNews(currentLang);
    document.getElementById("stiri").scrollIntoView({ behavior: "smooth" });
  }
  searchBtn.addEventListener("click", handleSearch);
  searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") handleSearch();
    if (!searchInput.value.trim()) {
      searchQuery = "";
      renderNews(currentLang);
    }
  });

  // Tabs Storia Parrocchia / Chiesa / Santo
  document.querySelectorAll(".history-tabs .tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".history-tabs .tab-btn").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`panel-${tab.dataset.tab}`).classList.add("active");
    });
  });

  // Menu Mobile
  if (mobileMenuBtn) {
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
  renderLanguage("ro");
  startSliderAutoplay();
});
