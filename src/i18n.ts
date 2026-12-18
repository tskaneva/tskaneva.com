export type Locale = "en" | "bg";

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  bg: "Български",
};

export const ui = {
  en: {
    seo: {
      title: "Tsvetelina Kaneva, PhD | AI Researcher and Assistant Professor",
      description: "Personal website of Tsvetelina Kaneva, PhD, Assistant Professor at the University of Ruse, focused on machine learning, computer vision, intelligent systems, IoT, and renewable energy analytics.",
      keywords: ["Tsvetelina Kaneva, PhD", "machine learning", "artificial intelligence", "computer vision", "intelligent systems", "renewable energy analytics", "photovoltaic systems", "IoT", "University of Ruse"],
    },
    identity: {
      brandName: "Tsvetelina Kaneva",
      fullName: "Tsvetelina Kaneva, PhD",
      position: "Assistant Professor",
      institution: "University of Ruse “Angel Kanchev”",
      ogLocale: "en_US",
      profileImageAlt: "Tsvetelina Kaneva academic profile preview",
    },
    nav: { research: "Research", publications: "Publications", teaching: "Teaching", contact: "Contact" },
    footer: {
      pages: "Pages",
      profiles: "Profiles",
      contactDetails: "Contact details",
      email: "Email",
      publicationsProfile: "University publications profile",
      bio: "Assistant Professor at the University of Ruse. Research in machine learning, computer vision, intelligent systems, IoT, and renewable energy analytics.",
      pagesAria: "Footer navigation",
      profilesAria: "Academic profiles",
    },
    common: { top: "Top", language: "Language", menu: "Menu", skipToContent: "Skip to content", mainNavAria: "Main navigation", mobileNavAria: "Mobile navigation" },
    home: {
      eyebrow: "Academic / Researcher / Teacher / Engineer / Programmer",
      intro: "Research / Teaching / Artificial Intelligence",
      ieeeTitle: "IEEE Senior Member since 2026",
      researchAreas: "Research Areas",
      viewMore: "View more",
      experience: "Teaching",
      selectedPublications: "Selected Publications",
      viewAllPublications: "View all publications",
      projects: "Projects",
      awards: "Awards",
      awardsEmpty: "Awards will be added here.",
    },
    research: {
      keywords: ["Machine Learning", "Artificial Intelligence", "Computer Vision", "Deep Learning", "GANs", "Time-Series Forecasting", "Photovoltaic Systems", "Synthetic Data", "Energy Analytics", "Educational Technologies", "Intelligent Systems", "Data Analysis"],
      name: "Research",
      title: "Research, scientific work, and project participation",
      overview: "Research overview",
      overviewText: [
        "My research focuses on the intersection of machine learning, intelligent systems, and data-driven analysis, with particular emphasis on renewable energy systems, computer vision, and educational technologies.",
        "Current work explores generative and predictive deep learning approaches for photovoltaic systems, electricity forecasting, synthetic time-series data generation, smart home automation, and intelligent software systems.",
      ],
      areas: "Research areas",
      laboratories: "Laboratories",
      projects: "Projects & grants",
      projectsSummary: "Research projects, collaborations, and grants connected to applied artificial intelligence, data analysis, intelligent systems, and energy technologies.",
      type: "Type",
      funding: "Funding",
    },
    publications: {
      keywords: ["academic publications", "research papers", "machine learning", "computer vision", "intelligent systems", "renewable energy"],
      name: "Publications",
      title: "Research papers, articles, and academic work.",
      summary: "Selected publications and research outputs in machine learning, computer vision, intelligent systems, and data analysis.",
      search: "Search by title, authors, venue...",
      allYears: "All years",
      allTypes: "All types",
      allIndexes: "All indexes",
      count: { one: "publication shown", many: "publications shown" },
      typeLabels: {
        "Article": "Article", "Journal Article": "Journal Article", "Conference Paper": "Conference Paper",
        "Conference Paper – Supervised Student Publication": "Conference Paper – Supervised Student Publication",
        "Book Chapter": "Book Chapter", "Book": "Book", "Monograph": "Monograph",
        "Textbook": "Textbook", "PhD Dissertation": "PhD Dissertation",
      },
    },
    teaching: {
      keywords: ["teaching", "student supervision", "databases", "object-oriented programming", "computer vision", "IoT", "University of Ruse"],
      name: "Teaching",
      title: "Teaching, learning, and occasional debugging",
      summary: "A collection of topics, course materials, and useful resources for students.",
      semester: "semester",
      supervision: "Student supervision",
      graduates: "Supervised Bachelor’s and Master’s Graduates",
      supervisionText: "Teaching, mentoring, and supervising — because one project somehow became many. A collection of bachelor’s and master’s student projects, built through curiosity, experimentation, and persistence.",
    },
    contact: {
      name: "Contact",
      title: "Let’s connect",
      summary: "For research collaboration, academic projects, teaching, or student supervision, use the contacts and academic profiles below.",
      position: "Assistant Professor",
      department: "Department of Computer Systems and Technologies",
      institution: "University of Ruse “Angel Kanchev”",
      location: "Ruse, Bulgaria",
      profiles: "Academic and professional profiles",
      office: "Office",
      officeHours: "Office hours",
      officeHoursText: "Every Wednesday during the winter semester, 10:00–12:00",
    },
  },
  bg: {
    seo: {
      title: "Д-р Цветелина Кънева | Изследовател и преподавател",
      description: "Личен сайт на д-р Цветелина Кънева, главен асистент в Русенския университет. Изследвания в областта на машинното обучение, компютърното зрение, интелигентните системи, IoT и възобновяемата енергия.",
      keywords: ["Цветелина Кънева", "машинно обучение", "изкуствен интелект", "компютърно зрение", "интелигентни системи", "възобновяема енергия", "фотоволтаични системи", "IoT", "Русенски университет"],
    },
    identity: {
      brandName: "Цветелина Кънева",
      fullName: "д-р Цветелина Кънева",
      position: "Главен асистент",
      institution: "Русенски университет „Ангел Кънчев“",
      ogLocale: "bg_BG",
      profileImageAlt: "Академичен профил на Цветелина Кънева",
    },
    nav: { research: "Научна дейност", publications: "Публикации", teaching: "Преподаване", contact: "Контакти" },
    footer: {
      pages: "Страници",
      profiles: "Профили",
      contactDetails: "Контакти",
      email: "Имейл",
      publicationsProfile: "Профил в системата за публикации",
      bio: "Главен асистент в Русенски университет \"Ангел Кънчев\". Научни интереси в областта на машинното обучение, компютърното зрение, интелигентните системи, IoT и анализа на възобновяема енергия.",
      pagesAria: "Навигация във футъра",
      profilesAria: "Академични профили",
    },
    common: { top: "Нагоре", language: "Език", menu: "Меню", skipToContent: "Към съдържанието", mainNavAria: "Основна навигация", mobileNavAria: "Мобилна навигация" },
    home: {
      eyebrow: "Преподавател / Изследовател / Инженер / Програмист",
      intro: "Научна дейност / Преподаване / Изкуствен интелект",
      ieeeTitle: "IEEE Senior Member от 2026",
      researchAreas: "Научни направления",
      viewMore: "Виж повече",
      experience: "Преподаване",
      selectedPublications: "Избрани публикации",
      viewAllPublications: "Всички публикации",
      projects: "Проекти",
      awards: "Награди",
      awardsEmpty: "Информация за награди ще бъде добавена тук.",
    },
    research: {
      keywords: ["Машинно обучение", "Изкуствен интелект", "Компютърно зрение", "Дълбоко обучение", "GAN", "Прогнозиране на времеви редове", "Фотоволтаични системи", "Синтетични данни", "Енергиен анализ", "Образователни технологии", "Интелигентни системи", "Анализ на данни"],
      name: "Научна дейност",
      title: "Изследвания, научна работа и участие в проекти",
      overview: "Научен профил",
      overviewText: [
        "Научната ми работа е в пресечната точка на машинното обучение, интелигентните системи и анализа, основан на данни, с акцент върху възобновяемата енергия, компютърното зрение и образователните технологии.",
        "Текущите ми изследвания разглеждат генеративни и прогнозни модели за фотоволтаични системи, прогнозиране на електроенергия, синтетични времеви редове, автоматизация на интелигентен дом и интелигентни софтуерни системи.",
      ],
      areas: "Научни направления",
      laboratories: "Лаборатории",
      projects: "Проекти и финансиране",
      projectsSummary: "Научни проекти, сътрудничества и финансиране в областта на приложния изкуствен интелект, анализа на данни, интелигентните системи и енергийните технологии.",
      type: "Тип",
      funding: "Финансиране",
    },
    publications: {
      keywords: ["научни публикации", "научни статии", "машинно обучение", "компютърно зрение", "интелигентни системи", "възобновяема енергия"],
      name: "Публикации",
      title: "Научни статии, доклади и академични трудове.",
      summary: "Избрани публикации и научни резултати в областта на машинното обучение, компютърното зрение, интелигентните системи и анализа на данни.",
      search: "Търсене по заглавие, автори, издание...",
      allYears: "Всички години",
      allTypes: "Всички видове",
      allIndexes: "Всички индекси",
      count: { one: "публикация", many: "публикации" },
      typeLabels: {
        "Article": "Статия", "Journal Article": "Статия в списание", "Conference Paper": "Доклад от конференция",
        "Conference Paper – Supervised Student Publication": "Доклад от конференция със студент",
        "Book Chapter": "Глава от книга", "Book": "Книга", "Monograph": "Монография",
        "Textbook": "Учебник", "PhD Dissertation": "Докторска дисертация",
      },
    },
    teaching: {
      keywords: ["преподаване", "научно ръководство", "бази от данни", "обектно-ориентирано програмиране", "компютърно зрение", "IoT", "Русенски университет"],
      name: "Преподаване",
      title: "Преподаване, учене и понякога дебъгване",
      summary: "Теми, учебни материали и полезни ресурси за студенти.",
      semester: "семестър",
      supervision: "Научно ръководство",
      graduates: "Ръководител на дипломанти в бакалавърска и магистърска степен",
      supervisionText: "Преподаване, наставничество и научно ръководство - защото един проект никога не остава само един. Списък от студентски проекти, създадени с любопитство, експерименти и постоянство.",
    },
    contact: {
      name: "Контакти",
      title: "Нека се свържем",
      summary: "За научно сътрудничество, академични проекти, преподаване или ръководство на студенти използвайте контактите и академичните профили по-долу.",
      position: "Главен асистент",
      department: "Катедра „Компютърни системи и технологии“",
      institution: "Русенски университет „Ангел Кънчев“",
      location: "Русе, България",
      profiles: "Академични и професионални профили",
      office: "Кабинет",
      officeHours: "Приемни часове",
      officeHoursText: "Всяка сряда през зимния семестър, 10:00–12:00",
    },
  },
} as const;

/** Returns a site path for the locale, always with a trailing slash (e.g. "/", "/bg/research/"). */
export function localizedPath(locale: Locale, path = "/") {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  const segments = [locale === "bg" ? "bg" : "", trimmed].filter(Boolean).join("/");
  return segments ? `/${segments}/` : "/";
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "bg" : "en";
}
