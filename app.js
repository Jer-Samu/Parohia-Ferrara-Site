document.addEventListener("DOMContentLoaded", () => {
  let currentLang = "ro";

  const langButtons = document.querySelectorAll(".lang-btn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navList = document.getElementById("navList");
  const copyIbanBtn = document.getElementById("copyIbanBtn");

  // Imposta dati contatto reali
  document.getElementById("contactPhone").textContent = PARISH_DATA.contact.phone;
  document.getElementById("contactEmail").textContent = PARISH_DATA.contact.email;
  document.getElementById("parishIban").textContent = PARISH_DATA.contact.iban;

  // Data odierna nel widget calendario
  const now = new Date();
  const formattedDate = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
  document.getElementById("currentDayDisplay").textContent = formattedDate;

  function renderLanguage(lang) {
    currentLang = lang;
    const dict = PARISH_DATA[lang];
    document.documentElement.lang = lang;

    // Aggiorna tutti gli elementi statici con data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Aggiorna sezione Festa Speciale / Hram
    document.getElementById("feastTitle").textContent = dict.feastTitle;
    document.getElementById("feastDescription").textContent = dict.feastDescription;

    const feastList = document.getElementById("feastScheduleList");
    feastList.innerHTML = dict.feastSchedule
      .map(
        (item) => `
        <div class="feast-day-row">
          <strong>${item.day}</strong>
          <span>${item.time}</span>
        </div>
      `
      )
      .join("");

    // Aggiorna Feed Notizie
    const newsFeed = document.getElementById("newsFeed");
    newsFeed.innerHTML = dict.newsItems
      .map(
        (news) => `
        <article class="news-item">
          <div class="news-date-box">
            <span class="news-day">${news.day}</span>
            <span class="news-month">${news.month}</span>
          </div>
          <div class="news-body">
            <h4>${news.title}</h4>
            <p>${news.excerpt}</p>
          </div>
        </article>
      `
      )
      .join("");

    // Aggiorna Programma Settimanale Sidebar
    const weeklyContainer = document.getElementById("weeklyScheduleContainer");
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

    // Aggiorna stato bottoni RO / IT
    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  // Eventi cambio lingua
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderLanguage(btn.dataset.lang);
    });
  });

  // Menu mobile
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

  // Avvio iniziale in Romeno
  renderLanguage("ro");
});