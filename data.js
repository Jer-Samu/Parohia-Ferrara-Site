const PARISH_DATA = {
  contact: {
    phone: "+39 000 000 0000 (în curs de actualizare)",
    email: "ferrara@mitropolia.eu",
    iban: "IT00 X000 0000 0000 0000 0000 000"
  },

  partners: [
    {
      abbr: "EO",
      name: "Episcopia Italiei",
      sub: "episcopia-italiei.it",
      url: "https://www.episcopia-italiei.it/ro"
    },
    {
      abbr: "PR",
      name: "Patriarhia Română",
      sub: "patriarhia.ro",
      url: "https://patriarhia.ro"
    },
    {
      abbr: "BS",
      name: "Agenția Basilica",
      sub: "basilica.ro",
      url: "https://basilica.ro"
    },
    {
      abbr: "DX",
      name: "Portalul Doxologia",
      sub: "doxologia.ro",
      url: "https://doxologia.ro"
    },
    {
      abbr: "TV",
      name: "Trinitas TV",
      sub: "trinitas.tv",
      url: "https://www.trinitas.tv"
    },
    {
      abbr: "ZL",
      name: "Ziarul Lumina",
      sub: "ziarullumina.ro",
      url: "https://ziarullumina.ro"
    },
    {
      abbr: "AP",
      name: "Revista Apostolia",
      sub: "apostolia.eu",
      url: "https://www.episcopia-italiei.it/ro"
    },
    {
      abbr: "CO",
      name: "Calendar Ortodox",
      sub: "calendar-ortodox.ro",
      url: "https://www.calendar-ortodox.ro"
    }
  ],

  ro: {
    topCalendar: "Calendar Ortodox",
    selectLang: "Limba:",
    searchPlaceholder: "Caută în site...",
    dioceseName: "Episcopia Ortodoxă Română a Italiei • Protopopiatul Emilia-Romagna",
    parishTitle: "Parohia „Sfântul Cuvios Nicodim de la Tismana”",
    parishLocation: "Ferrara — Biserica „Sfinții Cosma și Damian” (Via Carlo Mayr 44)",
    parishPriestLabel: "Preot Paroh",
    menuLabel: "Meniu Parohie",

    navHome: "ACASĂ",
    navParish: "PAROHIA ▾",
    dropHistory: "Istoricul Parohiei",
    dropChurch: "Biserica „Sfinții Cosma și Damian”",
    dropPriest: "Preotul Paroh Vasile Jora",
    dropGallery: "Galerie Foto",
    navFeast: "HRAM & SĂRBĂTORI",
    navSchedule: "PROGRAM LITURGIC",
    navActivities: "ACTIVITĂȚI ▾",
    dropSchool: "Școala Parohială",
    dropYouth: "Grupul de Tineri",
    dropChoir: "Corul Parohiei",
    dropCharity: "Activitate Filantropică",
    navResources: "RESURSE & TAINE ▾",
    dropBaptism: "Sfântul Botez",
    dropWedding: "Sfânta Cununie",
    dropBlessing: "Sfeștanie și Spovedanie",
    dropSpiritual: "Cuvânt de folos",
    navContact: "CONTACT & DONAȚII",

    tickerBadge: "ANUNȚURI RAPIDE",
    tickerItems: [
      "☩ 26 Decembrie: Hramul Parohiei noastre — Sfântul Cuvios Nicodim de la Tismana (Via Carlo Mayr 44, Ferrara).",
      "☩ Programul Spovedaniilor în Postul Nașterii Domnului: sâmbăta după Vecernie și duminica înainte de Sfânta Liturghie.",
      "☩ Vă așteptăm cu drag la Școala Parohială și la activitățile dedicate copiilor și tinerilor din comunitate."
    ],

    slides: [
      {
        kicker: "HRAMUL PAROHIEI • 26 DECEMBRIE",
        title: "Sfântul Cuvios Nicodim de la Tismana — Ocrotitorul Parohiei din Ferrara",
        desc: "Vă invităm cu bucurie duhovnicească să prăznuim împreună pe marele rugător și înnoitor al vieții monahale, ocrotitorul comunității noastre din Ferrara.",
        btnText: "Vezi Programul Sărbătorilor",
        btnLink: "#sarbatoare",
        bg: "https://placehold.co/1400x520/161D2A/C59B27?text=Biserica+Ortodox%C4%83+Rom%C3%A2n%C4%83+Ferrara+%E2%80%A2+Hramul+Sf.+Nicodim"
      },
      {
        kicker: "VIAȚA LITURGICĂ • VIA CARLO MAYR 44",
        title: "O casă a rugăciunii și a comuniunii ortodoxe în inima orașului Ferrara",
        desc: "Sub păstorirea Preotului Paroh Vasile Jora, Biserica „Sfinții Cosma și Damian” adună în rugăciune familiile de credincioși din Ferrara și împrejurimi.",
        btnText: "Programul Slujbelor",
        btnLink: "#program",
        bg: "https://placehold.co/1400x520/4A1116/E6C875?text=Biserica+Sfin%C8%9Bii+Cosma+%C8%99i+Damian+%E2%80%A2+Interior"
      },
      {
        kicker: "COMUNITATE, TINERI ȘI EDUCAȚIE",
        title: "Păstrăm vie credința strămoșească, limba și tradițiile românești",
        desc: "Prin Școala Parohială, Grupul de Tineri, Corul Parohial și acțiunile filantropice, creștem împreună în dragostea lui Hristos.",
        btnText: "Descoperă Activitățile",
        btnLink: "#activitati",
        bg: "https://placehold.co/1400x520/232E42/C59B27?text=Comunitatea+Ortodox%C4%83+din+Ferrara"
      }
    ],

    troparText: "„Celui Ce a Răsărit din Fecioara, Mai Marelui Păstorilor, ca o oaie de turmă ai urmat, Părinte al nostru Sfinte Nicodim. Cu postul, cu privegherea şi cu rugăciunile, te-ai făcut lucrător sfinţit de cele cereşti, tămăduind sufletele celor ce aleargă la tine cu credinţă. Pentru aceasta strigăm: Slavă Celui Ce te-a preaslăvit pe tine; Slavă Celui Ce ţi-a dat ţie putere; Slavă Celui Ce a arătat tuturor prin tine îndreptare.”",
    troparRef: "Troparul Sfântului Cuvios Nicodim de la Tismana, Glasul 8 (26 Decembrie)",

    feastTag: "EVENIMENT SPECIAL • HRAMUL PAROHIEI",
    countdownLabel: "Până la Hram (26 Dec):",
    cdDays: "Zile",
    cdHours: "Ore",
    cdMins: "Min",
    cdSecs: "Sec",
    feastTitle: "Nașterea Domnului și Hramul Parohiei — Sfântul Cuvios Nicodim de la Tismana",
    feastDescription: "Cu bucurie duhovnicească invităm toți credincioșii din Ferrara și împrejurimi să participăm împreună la sfintele slujbe ale Nașterii Domnului și la prăznuirea ocrotitorului parohiei noastre, Sfântul Cuvios Nicodim de la Tismana (26 Decembrie).",
    feastIconCaption: "Sfântul Cuvios Nicodim de la Tismana • Ocrotitorul Parohiei noastre",
    feastSchedule: [
      { day: "25 Decembrie — Nașterea Domnului (Crăciunul)", time: "08:30 Utrenia • 10:00 Sfânta Liturghie" },
      { day: "26 Decembrie — Hramul Parohiei (Sf. Cuv. Nicodim)", time: "08:30 Utrenia • 10:00 Sfânta Liturghie de Hram și Agapă" },
      { day: "27 Decembrie — Sfântul Arhidiacon Ștefan", time: "09:00 Utrenia • 10:00 Sfânta Liturghie" }
    ],

    newsSectionTitle: "Știri, Anunțuri și Cateheză",
    catAll: "Toate",
    catNews: "Anunțuri",
    catCatechesis: "Cateheză",
    catCommunity: "Comunitate",
    readMoreLabel: "Citește mai departe →",

    newsItems: [
      {
        id: 1,
        day: "26",
        month: "DEC",
        category: "anunturi",
        categoryLabel: "Anunț Parohial",
        title: "Pregătiri pentru Hramul Parohiei noastre – Sfântul Cuvios Nicodim de la Tismana",
        excerpt: "Ne apropiem cu bucurie de sărbătoarea ocrotitorului parohiei noastre din Ferrara. Vă așteptăm împreună cu familiile la rugăciune și agapă frățească.",
        fullText: [
          "Iubiți credincioși, în data de 26 decembrie, a doua zi de Crăciun, Biserica Ortodoxă îl prăznuiește pe Sfântul Cuvios Nicodim cel Sfințit de la Tismana, ocrotitorul parohiei noastre din Ferrara.",
          "Vă așteptăm cu mic, cu mare, în Biserica „Sfinții Cosma și Damian” (Via Carlo Mayr 44) pentru a aduce împreună slavă lui Dumnezeu și a cere mijlocirea Sfântului Nicodim pentru familiile noastre și pentru întreaga comunitate.",
          "După Sfânta Liturghie va avea loc agapa frățească pregătită cu dragoste de gospodinele și voluntarii parohiei."
        ]
      },
      {
        id: 2,
        day: "14",
        month: "DEC",
        category: "cateheza",
        categoryLabel: "Cateheză & Post",
        title: "Pregătirea duhovnicească în Postul Nașterii Domnului: Spovedania și Împărtășania",
        excerpt: "Postul Crăciunului este o călătorie de lumină spre Betleem. Află cum ne pregătim sufletește pentru primirea Pruncului Iisus.",
        fullText: [
          "Postul Nașterii Domnului nu este doar o înfrânare de la bucate, ci mai ales o curățire a inimii prin rugăciune, iertare, milostenie și participare la sfintele slujbe.",
          "În parohia noastră, Spovedania se săvârșește în fiecare sâmbătă seara după slujba Vecerniei și duminica dimineața înainte de începerea Sfintei Liturghii.",
          "Îndemnăm toți credincioșii să nu lase mărturisirea păcatelor pentru ultimele zile, ci să se apropie din timp cu liniște și evlavie de Sfintele Taine."
        ]
      },
      {
        id: 3,
        day: "08",
        month: "DEC",
        category: "comunitate",
        categoryLabel: "Viața Comunității",
        title: "Întâlnirile copiilor și tinerilor la Școala Parohială din Ferrara",
        excerpt: "Copiii și tinerii parohiei noastre participă activ la repetițiile de colinde tradiționale românești și la atelierele catehetice.",
        fullText: [
          "Bucuria parohiei noastre sunt copiii și tinerii care, duminică de duminică, umplu biserica de lumină și cântare.",
          "În aceste săptămâni pregătim programul de colinde tradiționale românești pentru praznicul Nașterii Domnului și pentru Hramul Sfântului Nicodim.",
          "Părinții care doresc să își înscrie copiii la activitățile Școlii Parohiale sunt rugați să ia legătura cu Părintele Paroh Vasile Jora sau cu Doamna Preoteasă."
        ]
      }
    ],

    historySectionTitle: "Istoricul Parohiei și Lăcașul de Cult",
    tabParish: "Parohia „Sf. Nicodim de la Tismana”",
    tabChurch: "Biserica „Sfinții Cosma și Damian”",
    tabSaint: "Viața Sfântului Nicodim",

    historyP1: "Parohia Ortodoxă Română din Ferrara, pusă sub ocrotirea Sfântului Cuvios Nicodim de la Tismana, adună laolaltă credincioșii români și ortodocși din orașul Ferrara și din localitățile învecinate (Bondeno, Cento, Copparo, Argenta), păstrând vie credința strămoșească, limba și tradițiile noastre sfinte.",
    historyP2: "Slujbele parohiale se săvârșesc în istorica Biserică „Sfinții Cosma și Damian” (Via Carlo Mayr 44, Ferrara), un loc plin de pace și rugăciune, unde sub păstorirea Părintelui Paroh Vasile Jora comunitatea crește prin participarea la Sfânta Liturghie și activități duhovnicești.",
    historyPlaceholderNote: "* Textul complet al istoricului parohiei (anul înființării și momentele principale) va fi completat împreună cu Părintele Paroh și Doamna Preoteasă.",

    churchHistoryP1: "Biserica „Sfinții Cosma și Damian” (Chiesa dei Santi Cosma e Damiano), situată în centrul istoric al orașului Ferrara pe Via Carlo Mayr 44, este un lăcaș de cult încărcat de istorie și liniște duhovnicească.",
    churchHistoryP2: "Găzduind comunitatea ortodoxă română din Ferrara, interiorul bisericii a fost împodobit cu sfinte icoane și catapeteasmă, devenind o adevărată „acasă” departe de casă pentru sute de familii.",

    saintLifeP1: "Sfântul Cuvios Nicodim cel Sfințit de la Tismana (prăznuit la 26 decembrie) este unul dintre cei mai mari sfinți ai Ortodoxiei românești, reorganizator al vieții monahale din Țara Românească în secolul al XIV-lea și ctitor al mănăstirilor Vodița și Tismana.",
    saintLifeP2: "Bărbat al rugăciunii neîncetate, al postului aspru și al iubirii de aproapele, Sfântul Nicodim a primit de la Dumnezeu darul facerii de minuni, fiind cinstit până astăzi ca grabnic ajutător al tuturor celor ce îl cheamă cu credință.",

    activitiesSectionTitle: "Viața și Activitățile Comunității",
    activities: [
      {
        icon: "📖",
        title: "Școala Parohială",
        desc: "Ore de cateheză, limbă, cultură și tradiții românești pentru copiii din Ferrara, organizate cu dragoste în cadrul parohiei."
      },
      {
        icon: "🕊️",
        title: "Grupul de Tineri",
        desc: "Tinerii implicați activ în organizarea sărbătorilor, a pelerinajelor și în sprijinirea tuturor inițiativelor parohiale."
      },
      {
        icon: "🎶",
        title: "Corul Parohiei",
        desc: "Răspunsurile liturgice la Sfânta Liturghie și cântările tradiționale la marile praznice de peste an."
      },
      {
        icon: "🤝",
        title: "Activitate Filantropică",
        desc: "Sprijin concret pentru familiile aflate în dificultate, bolnavi și persoane singure din comunitatea noastră."
      }
    ],

    sacramentsTitle: "Sfintele Taine și Ierurgii (Ghid Practic)",
    sacraments: [
      {
        title: "Sfântul Botez",
        desc: "Programarea botezului se face din timp împreună cu Părintele Paroh. Nașii trebuie să fie creștini ortodocși cununați religios. Sunt necesare certificatul de naștere al copilului și acordul părinților."
      },
      {
        title: "Sfânta Cununie",
        desc: "Pentru săvârșirea Sfintei Taine a Cununiei sunt necesare certificatul de căsătorie civilă, adeverințele de botez ale mirilor și o întâlnire prealabilă de pregătire duhovnicească cu Părintele Paroh."
      },
      {
        title: "Sfeștanie și Pomeniri",
        desc: "Pentru sfințirea casei (Sfeștanie), parastase, pomeniri sau spovedanie în afara programului obișnuit, credincioșii pot lua legătura direct cu Părintele Vasile Jora."
      }
    ],

    galleryTitle: "Galerie Foto din Viața Parohiei",
    galleryItems: [
      {
        src: "https://placehold.co/600x420/6B1D24/FAF7F2?text=Catapeteasma+și+Sfântul+Altar",
        caption: "Interiorul Bisericii și Sfânta Catapeteasmă"
      },
      {
        src: "https://placehold.co/600x420/161D2A/C59B27?text=Sfânta+Liturghie+Duminicală",
        caption: "Momente de rugăciune la Sfânta Liturghie"
      },
      {
        src: "https://placehold.co/600x420/4A1116/E6C875?text=Hramul+Sf.+Nicodim+de+la+Tismana",
        caption: "Prăznuirea Ocrotitorului Parohiei"
      },
      {
        src: "https://placehold.co/600x420/232E42/FAF7F2?text=Copiii+și+Tinerii+Parohiei",
        caption: "Comunitatea și tinerii din Ferrara"
      }
    ],

    scheduleWidgetTitle: "Programul Slujbelor",
    nextServiceLabel: "Următoarea slujbă principală:",
    nextServiceValue: "Duminică • 08:30 Utrenia | 10:00 Sf. Liturghie",
    weeklySchedule: [
      { day: "Sâmbăta", time: "17:00 Vecernia și Taina Spovedaniei" },
      { day: "Duminica", time: "08:30 Utrenia • 10:00 Sfânta Liturghie" },
      { day: "Sărbători în cursul săptămânii", time: "Conform anunțurilor parohiale" }
    ],
    scheduleNote: "* Programul exact al fiecărei săptămâni este confirmat la biserică și în secțiunea Anunțuri.",

    priestWidgetTitle: "Preotul Paroh",
    priestRoleDesc: "Parohia Ortodoxă Română „Sfântul Cuvios Nicodim de la Tismana” – Ferrara",
    contactPriestBtn: "Date de contact",
    bookBlessingBtn: "Programare Sfeștanie / Spovedanie",

    calendarWidgetTitle: "Calendar Ortodox & Sinaxar",
    liturgicalSeasonLabel: "Postul Nașterii Domnului",
    fastingRuleLabel: "Rânduială: Post (Conform Calendarului Ortodox)",
    sinaxarTodayTitle: "Pomenirea de astăzi:",
    sinaxarTodayText: "Sfinții Mucenici Tirs, Calinic, Filimon și Arian; Sfântul Mucenic Apolonie.",
    linkFullCal: "Calendar Ortodox Complet (Patriarhia Română)",
    linkSinaxar: "Sinaxarul zilei (Episcopia Italiei)",
    linkSaints: "Viețile Sfinților (Doxologia.ro)",

    spiritualWidgetTitle: "Cuvânt de Folos",
    patristicQuote: "„Rugăciunea este lumina sufletului, adevărata cunoștință de Dumnezeu, mijlocitoare între Dumnezeu și oameni.”",
    patristicAuthor: "— Sfântul Ioan Gură de Aur",

    donationWidgetTitle: "Susține Parohia",
    donationText: "Contribuția dumneavoastră ajută la întreținerea bisericii și la activitățile filantropice ale parohiei noastre.",
    ibanHolderLabel: "Titular: Parohia Ortodoxă Română Ferrara",
    copyBtn: "Copiază IBAN",
    copiedBtn: "IBAN Copiat ✓",

    marqueeTitle: "PORTALURI ȘI INSTITUȚII ORTODOXE OFICIALE",

    contactKicker: "UNDE NE GĂSIȚI",
    contactHeading: "Contact și Localizare în Ferrara",
    contactIntro: "Vă așteptăm cu drag la sfintele slujbe în Biserica „Sfinții Cosma și Damian” din centrul orașului Ferrara.",
    addrLabel: "Adresă Biserică:",
    priestContactLabel: "Preot Paroh:",
    phoneLabel: "Telefon / WhatsApp:",
    officeHoursLabel: "Program Secretariat / Spovedanii:",
    officeHoursValue: "Sâmbăta 17:00 – 19:00 & Duminica 08:30 – 13:00",

    footerDesc: "Sub jurisdicția canonică a Episcopiei Ortodoxe Române a Italiei — Patriarhia Română.",
    footerNavTitle: "Navigare Rapidă",
    footerLinksTitle: "Link-uri Episcopale",
    footerAddrTitle: "Lăcaș de Cult"
  },

  it: {
    topCalendar: "Calendario Ortodosso",
    selectLang: "Lingua:",
    searchPlaceholder: "Cerca nel sito...",
    dioceseName: "Diocesi Ortodossa Romena d'Italia • Decanato Emilia-Romagna",
    parishTitle: "Parrocchia „San Nicodemo di Tismana”",
    parishLocation: "Ferrara — Chiesa dei „Santi Cosma e Damiano” (Via Carlo Mayr 44)",
    parishPriestLabel: "Parroco",
    menuLabel: "Menu Parrocchia",

    navHome: "HOME",
    navParish: "PARROCCHIA ▾",
    dropHistory: "Storia della Parrocchia",
    dropChurch: "Chiesa dei „Santi Cosma e Damiano”",
    dropPriest: "Il Parroco Padre Vasile Jora",
    dropGallery: "Galleria Foto",
    navFeast: "FESTA PATRONALE",
    navSchedule: "ORARI CELEBRAZIONI",
    navActivities: "ATTIVITÀ ▾",
    dropSchool: "Scuola Parrocchiale",
    dropYouth: "Gruppo Giovani",
    dropChoir: "Coro Parrocchiale",
    dropCharity: "Attività Filantropica",
    navResources: "RISORSE & SACRAMENTI ▾",
    dropBaptism: "Santo Battesimo",
    dropWedding: "Santo Matrimonio",
    dropBlessing: "Benedizione Case e Confessioni",
    dropSpiritual: "Parola Spirituale",
    navContact: "CONTATTI & DONAZIONI",

    tickerBadge: "AVVISI RAPIDI",
    tickerItems: [
      "☩ 26 Dicembre: Festa Patronale della nostra Parrocchia — San Nicodemo di Tismana (Via Carlo Mayr 44, Ferrara).",
      "☩ Orario Confessioni nel Digiuno del Natale: sabato dopo il Vespro e domenica prima della Divina Liturgia.",
      "☩ Vi aspettiamo alla Scuola Parrocchiale e agli incontri dedicati ai bambini e ai giovani della comunità."
    ],

    slides: [
      {
        kicker: "FESTA PATRONALE • 26 DICEMBRE",
        title: "San Nicodemo di Tismana — Santo Patrono della Parrocchia di Ferrara",
        desc: "Vi invitiamo con gioia spirituale a celebrare insieme il Santo Patrono della nostra comunità ortodossa di Ferrara.",
        btnText: "Vedi Programma delle Feste",
        btnLink: "#sarbatoare",
        bg: "https://placehold.co/1400x520/161D2A/C59B27?text=Parrocchia+Ortodossa+Romena+Ferrara+%E2%80%A2+San+Nicodemo"
      },
      {
        kicker: "VITA LITURGICA • VIA CARLO MAYR 44",
        title: "Una casa di preghiera e comunione ortodossa nel cuore di Ferrara",
        desc: "Sotto la guida del Parroco Padre Vasile Jora, la Chiesa dei „Santi Cosma e Damiano” riunisce in preghiera le famiglie di Ferrara e dintorni.",
        btnText: "Orari delle Celebrazioni",
        btnLink: "#program",
        bg: "https://placehold.co/1400x520/4A1116/E6C875?text=Chiesa+dei+Santi+Cosma+e+Damiano+%E2%80%A2+Interno"
      },
      {
        kicker: "COMUNITÀ, GIOVANI E CULTURA",
        title: "Custodiamo viva la fede, la lingua e le tradizioni ortodosse",
        desc: "Attraverso la Scuola Parrocchiale, il Gruppo Giovani, il Coro e le opere di carità, cresciamo insieme nell'amore di Cristo.",
        btnText: "Scopri le Attività",
        btnLink: "#activitati",
        bg: "https://placehold.co/1400x520/232E42/C59B27?text=Comunit%C3%A0+Ortodossa+di+Ferrara"
      }
    ],

    troparText: "„A Colui che è sorto dalla Vergine, al Sommo Pastore, come una pecora del gregge hai seguito, Padre nostro Santo Nicodemo. Con il digiuno, con la veglia e con le preghiere ti sei reso operaio santificato dalle cose celesti, guarendo le anime di coloro che accorrono a te con fede. Per questo gridiamo: Gloria a Colui che ti ha glorificato; Gloria a Colui che ti ha dato potenza; Gloria a Colui che ha mostrato a tutti per mezzo tuo la retta via.”",
    troparRef: "Tropario di San Nicodemo di Tismana, Tono 8 (26 Dicembre)",

    feastTag: "EVENTO SPECIALE • FESTA PATRONALE",
    countdownLabel: "Alla Festa Patronale (26 Dic):",
    cdDays: "Giorni",
    cdHours: "Ore",
    cdMins: "Min",
    cdSecs: "Sec",
    feastTitle: "Natività del Signore e Festa Patronale — San Nicodemo di Tismana",
    feastDescription: "Con gioia spirituale invitiamo tutti i fedeli di Ferrara e dintorni a partecipare insieme alle sante celebrazioni del Natale e alla festa del nostro Santo Patrono, San Nicodemo di Tismana (26 Dicembre).",
    feastIconCaption: "San Nicodemo di Tismana • Santo Patrono della nostra Parrocchia",
    feastSchedule: [
      { day: "25 Dicembre — Natività del Signore (Natale)", time: "08:30 Mattutino • 10:00 Divina Liturgia" },
      { day: "26 Dicembre — Festa Patronale (San Nicodemo)", time: "08:30 Mattutino • 10:00 Divina Liturgia Solenne e Agape" },
      { day: "27 Dicembre — Santo Protomartire Stefano", time: "09:00 Mattutino • 10:00 Divina Liturgia" }
    ],

    newsSectionTitle: "Notizie, Avvisi e Catechesi",
    catAll: "Tutte",
    catNews: "Avvisi",
    catCatechesis: "Catechesi",
    catCommunity: "Comunità",
    readMoreLabel: "Leggi di più →",

    newsItems: [
      {
        id: 1,
        day: "26",
        month: "DIC",
        category: "anunturi",
        categoryLabel: "Avviso Parrocchiale",
        title: "Preparativi per la Festa Patronale – San Nicodemo di Tismana",
        excerpt: "Ci avviciniamo con gioia alla festa del santo patrono della nostra parrocchia di Ferrara. Vi aspettiamo insieme alle vostre famiglie per la preghiera e l'agape fraterna.",
        fullText: [
          "Cari fedeli, il 26 dicembre, secondo giorno di Natale, la Chiesa Ortodossa celebra San Nicodemo il Santificato di Tismana, santo patrono della nostra parrocchia di Ferrara.",
          "Vi aspettiamo con le vostre famiglie nella Chiesa dei „Santi Cosma e Damiano” (Via Carlo Mayr 44) per rendere gloria a Dio e invocare l'intercessione di San Nicodemo per tutta la comunità.",
          "Al termine della Divina Liturgia seguirà l'agape fraterna preparata dai volontari della parrocchia."
        ]
      },
      {
        id: 2,
        day: "14",
        month: "DIC",
        category: "cateheza",
        categoryLabel: "Catechesi & Digiuno",
        title: "Preparazione spirituale nel Digiuno del Natale: Confessione e Comunione",
        excerpt: "Il digiuno della Natività è un cammino di luce verso Betlemme. Scopri come prepararci spiritualmente ad accogliere Cristo.",
        fullText: [
          "Il Digiuno della Natività non è soltanto astinenza dai cibi, ma soprattutto purificazione del cuore attraverso la preghiera, il perdono, la carità e la partecipazione alle celebrazioni.",
          "Nella nostra parrocchia le Confessioni si tengono il sabato sera dopo il Vespro e la domenica mattina prima della Divina Liturgia.",
          "Incoraggiamo tutti i fedeli ad accostarsi per tempo e con raccoglimento ai Santi Sacramenti."
        ]
      },
      {
        id: 3,
        day: "08",
        month: "DIC",
        category: "comunitate",
        categoryLabel: "Vita della Comunità",
        title: "Gli incontri dei bambini e dei giovani alla Scuola Parrocchiale di Ferrara",
        excerpt: "I bambini e i giovani della parrocchia partecipano attivamente alle prove dei canti natalizi e agli incontri catechistici.",
        fullText: [
          "La gioia della nostra parrocchia sono i bambini e i giovani che ogni domenica animano la comunità con la loro presenza e il loro canto.",
          "In queste settimane stiamo preparando i canti tradizionali natalizi (colinde) per il Santo Natale e per la Festa Patronale di San Nicodemo.",
          "I genitori che desiderano iscrivere i propri figli possono rivolgersi al Parroco Padre Vasile Jora o alla Doamna Preoteasă."
        ]
      }
    ],

    historySectionTitle: "Storia della Parrocchia e Luogo di Culto",
    tabParish: "Parrocchia „San Nicodemo di Tismana”",
    tabChurch: "Chiesa dei „Santi Cosma e Damiano”",
    tabSaint: "Vita di San Nicodemo",

    historyP1: "La Parrocchia Ortodossa Romena di Ferrara, posta sotto la protezione di San Nicodemo di Tismana, riunisce i fedeli romeni e ortodossi della città di Ferrara e dei comuni limitrofi (Bondeno, Cento, Copparo, Argenta), mantenendo viva la fede, la lingua e le tradizioni liturgiche.",
    historyP2: "Le celebrazioni parrocchiali si svolgono nella storica Chiesa dei „Santi Cosma e Damiano” (Via Carlo Mayr 44, Ferrara), luogo di pace e preghiera dove, sotto la guida del Parroco Padre Vasile Jora, la comunità cresce nella partecipazione alla Divina Liturgia.",
    historyPlaceholderNote: "* Il testo completo della storia della parrocchia sarà aggiornato con i dettagli forniti dal Parroco e dalla Doamna Preoteasă.",

    churchHistoryP1: "La Chiesa dei „Santi Cosma e Damiano”, situata nel centro storico di Ferrara in Via Carlo Mayr 44, è un antico luogo di culto ricco di storia e raccoglimento spirituale.",
    churchHistoryP2: "Ospitando la comunità ortodossa romena di Ferrara, l'interno è stato abbellito con le sante icone e l'iconostasi, diventando una vera casa spirituale per centinaia di famiglie.",

    saintLifeP1: "San Nicodemo il Santificato di Tismana (celebrato il 26 dicembre) è uno dei più grandi santi dell'Ortodossia romena, riorganizzatore della vita monastica in Valacchia nel XIV secolo e fondatore dei monasteri di Vodița e Tismana.",
    saintLifeP2: "Uomo di preghiera incessante, digiuno e carità, San Nicodemo ricevette da Dio il dono dei miracoli ed è venerato come pronto soccorritore di quanti lo invocano con fede.",

    activitiesSectionTitle: "Vita e Attività della Comunità",
    activities: [
      {
        icon: "📖",
        title: "Scuola Parrocchiale",
        desc: "Incontri di catechesi, lingua, cultura e tradizioni romene per i bambini di Ferrara, organizzati in parrocchia."
      },
      {
        icon: "🕊️",
        title: "Gruppo Giovani",
        desc: "Giovani attivamente impegnati nell'organizzazione delle feste, nei pellegrinaggi e nel supporto alla comunità."
      },
      {
        icon: "🎶",
        title: "Coro Parrocchiale",
        desc: "I canti liturgici durante la Divina Liturgia e gli inni tradizionali nelle grandi festività dell'anno."
      },
      {
        icon: "🤝",
        title: "Attività Filantropica",
        desc: "Sostegno concreto alle famiglie in difficoltà, agli ammalati e alle persone sole della nostra comunità."
      }
    ],

    sacramentsTitle: "Santi Sacramenti e Benedizioni (Guida Pratica)",
    sacraments: [
      {
        title: "Santo Battesimo",
        desc: "La data del battesimo viene concordata per tempo con il Parroco. I padrini devono essere cristiani ortodossi. Sono necessari il certificato di nascita del bambino e il consenso dei genitori."
      },
      {
        title: "Santo Matrimonio",
        desc: "Per la celebrazione del Santo Matrimonio sono necessari il certificato di matrimonio civile, i certificati di battesimo degli sposi e un incontro preparatorio con il Parroco."
      },
      {
        title: "Benedizione Case e Commemorazioni",
        desc: "Per la benedizione della casa (Sfeștanie), commemorazioni dei defunti o confessioni fuori dall'orario ordinario, è possibile contattare direttamente Padre Vasile Jora."
      }
    ],

    galleryTitle: "Galleria Foto della Vita Parrocchiale",
    galleryItems: [
      {
        src: "https://placehold.co/600x420/6B1D24/FAF7F2?text=Iconostasi+e+Santo+Altare",
        caption: "Interno della Chiesa e Santa Iconostasi"
      },
      {
        src: "https://placehold.co/600x420/161D2A/C59B27?text=Divina+Liturgia+Domenicale",
        caption: "Momenti di preghiera alla Divina Liturgia"
      },
      {
        src: "https://placehold.co/600x420/4A1116/E6C875?text=Festa+Patronale+San+Nicodemo",
        caption: "Celebrazione del Santo Patrono"
      },
      {
        src: "https://placehold.co/600x420/232E42/FAF7F2?text=Bambini+e+Giovani+della+Parrocchia",
        caption: "La comunità e i giovani di Ferrara"
      }
    ],

    scheduleWidgetTitle: "Orari delle Celebrazioni",
    nextServiceLabel: "Prossima celebrazione principale:",
    nextServiceValue: "Domenica • 08:30 Mattutino | 10:00 Divina Liturgia",
    weeklySchedule: [
      { day: "Sabato", time: "17:00 Vespro e Sacramento della Confessione" },
      { day: "Domenica", time: "08:30 Mattutino • 10:00 Divina Liturgia" },
      { day: "Feste infrasettimanali", time: "Secondo gli avvisi parrocchiali" }
    ],
    scheduleNote: "* Gli orari esatti della settimana sono confermati in chiesa e nella sezione Avvisi.",

    priestWidgetTitle: "Il Parroco",
    priestRoleDesc: "Parrocchia Ortodossa Romena „San Nicodemo di Tismana” – Ferrara",
    contactPriestBtn: "Contatti",
    bookBlessingBtn: "Prenota Benedizione / Confessione",

    calendarWidgetTitle: "Calendario Ortodosso & Sinassario",
    liturgicalSeasonLabel: "Digiuno della Natività del Signore",
    fastingRuleLabel: "Regola: Digiuno (Secondo il Calendario Ortodosso)",
    sinaxarTodayTitle: "Memoria di oggi:",
    sinaxarTodayText: "Santi Martiri Tirso, Callinico, Filemone e Ariano; Santo Martire Apollonio.",
    linkFullCal: "Calendario Ortodosso Completo (Patriarcato Romeno)",
    linkSinaxar: "Sinassario del giorno (Diocesi d'Italia)",
    linkSaints: "Vite dei Santi (Doxologia.ro)",

    spiritualWidgetTitle: "Parola Spirituale",
    patristicQuote: "„La preghiera è la luce dell'anima, vera conoscenza di Dio, mediatrice tra Dio e gli uomini.”",
    patristicAuthor: "— San Giovanni Crisostomo",

    donationWidgetTitle: "Sostieni la Parrocchia",
    donationText: "Il vostro contributo aiuta il mantenimento della chiesa e le attività caritative della nostra parrocchia.",
    ibanHolderLabel: "Intestatario: Parohia Ortodoxă Română Ferrara",
    copyBtn: "Copia IBAN",
    copiedBtn: "IBAN Copiato ✓",

    marqueeTitle: "PORTALI E ISTITUZIONI ORTODOSSE UFFICIALI",

    contactKicker: "DOVE TROVARCI",
    contactHeading: "Contatti e Posizione a Ferrara",
    contactIntro: "Vi aspettiamo alle sante celebrazioni nella Chiesa dei „Santi Cosma e Damiano” nel centro di Ferrara.",
    addrLabel: "Indirizzo Chiesa:",
    priestContactLabel: "Parroco:",
    phoneLabel: "Telefono / WhatsApp:",
    officeHoursLabel: "Orario Segreteria / Confessioni:",
    officeHoursValue: "Sabato 17:00 – 19:00 & Domenica 08:30 – 13:00",

    footerDesc: "Sotto la giurisdizione canonica della Diocesi Ortodossa Romena d'Italia — Patriarcato Romeno.",
    footerNavTitle: "Navigazione Rapida",
    footerLinksTitle: "Link Diocesani",
    footerAddrTitle: "Luogo di Culto"
  }
};
