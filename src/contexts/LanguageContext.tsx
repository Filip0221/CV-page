import { createContext, useContext, useState, ReactNode } from "react";

type Language = "pl" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const translations = {
  pl: {
    // Navigation
    "nav.home": "home",
    "nav.about": "about",
    "nav.projects": "projects",
    "nav.contact": "contact",
    "nav.portfolio": "Portfolio",

    // Hero
    "hero.title": "Filip Skup",
    "hero.subtitle": "Full Stack Developer",
    "hero.description":
      "Python, Django, AI | React, Next.js | iOS, Swift, SwiftUI | C#, ASP.NET",

    // About
    "about.title": "O Mnie",
    "about.description":
      "Jestem absolwentem Politechnice Lubelskiej, gdzie uzyskałem tytuł inżyniera na kierunku Informatyki o specjalizacji inżyniera oprogramowania. Tworzę aplikacje webowe w Python/Django oraz C# i ASP.NET, mobilne w SwiftUI, a także rozwijam projekty wykorzystujące machine learning w Pythonie. Mam doświadczenie w projektowaniu systemów inteligentnych instalacji, pracy z bazami danych (PostgreSQL) oraz rozwijaniu systemów automatyki. Programuję również w Java, C++ i JavaScript, a w projektach wykorzystuję React, REST API, Git oraz nowoczesne narzędzia frontendowe. Szybko się uczę, łatwo adaptuję i stale rozwijam kompetencje, szczególnie w kierunku mobile i AI.",
    "about.skill1.title": "Backend",
    "about.skill1.description":
      "Python, Django, C#, ASP.NET, Java, C++, Swift, Kotlin",
    "about.skill2.title": "Frontend",
    "about.skill2.description": "React, Next.js, JavaScript, TypeScript",
    "about.skill3.title": "Mobile & AI",
    "about.skill3.description": "Swift, SwiftUI, Machine Learning, AI",
    "about.skill4.title": "Tools & Database",
    "about.skill4.description": "PostgreSQL, MongoDB, Docker, Git",
    "about.quote":
      "Nie możemy zmienić kierunku wiatru, ale możemy inaczej postawić żagle",
    "about.philosophy": "Moja filozofia",

    // Projects
    "projects.title": "Moje Projekty",
    "projects.description":
      "Wybrane projekty, które przedstawiają moje umiejętności i doświadczenie w różnych obszarach rozwoju oprogramowania",
    "project.overview": "Opis projektu",
    "project.keyFeatures": "Kluczowe funkcje",
    "project.techStack": "Technologie",
    "project.gallery": "Galeria",
    "project.backToProjects": "Powrót do strony głownej",

    // Project 1 (PL)
    "projects.project1.title": "Automatyczne obliczanie kąta skoliozy",
    "projects.project1.description":
      "Aplikacja do automatycznej diagnostyki deformacji kręgosłupa na podstawie zdjęć RTG z wykorzystaniem YOLOv11 i OpenCV.",
    "projects.project1.fullDescription":
      "Praca inżynierska opisuje proces tworzenia systemu do automatycznej diagnostyki chorób kręgosłupa na podstawie obrazów medycznych w postaci zdjęć rentgenowskich (RTG). Opracowany system wykorzystuje techniki głębokiego uczenia oparte na modelu YOLOv11 do automatycznego wykrywania pedicle – kluczowych struktur anatomicznych używanych przy ocenie deformacji kręgosłupa. System został napisany w Pythonie z wykorzystaniem Ultralytics YOLO, OpenCV oraz interfejsu Tkinter umożliwiającego wizualizację wyników.",
    "projects.project1.features":
      "YOLOv11 – detekcja struktur kręgosłupa | Analiza RTG w OpenCV | Automatyczne obliczanie kąta skoliozy | Aplikacja desktopowa Tkinter | Przygotowanie i adnotacja danych",
    "projects.project1.techStack":
      "Python 3.11+ | Ultralytics YOLO | OpenCV | NumPy | Tkinter",

    // Project 2 (PL)
    "projects.project2.title": "Scoliometer",
    "projects.project2.description":
      "Aplikacja iOS w SwiftUI do pomiaru kąta rotacji tułowia z użyciem czujników akcelerometru i żyroskopu.",
    "projects.project2.fullDescription":
      "Scoliometer to aplikacja mobilna na iOS wykorzystująca SwiftData i CoreMotion do wykonywania precyzyjnych pomiarów kąta rotacji tułowia. Umożliwia zapisywanie pomiarów, dodawanie notatek, ich edycję oraz korzysta z lokalizacji PL/EN.",
    "projects.project2.features":
      "Pomiary akcelerometrem i żyroskopem | Zapisy pomiarów w SwiftData | Notatki, edycja i usuwanie | UI SwiftUI | PL/EN",
    "projects.project2.techStack":
      "Swift 6.2 | SwiftUI | SwiftData | CoreMotion | Xcode 26",

    // Project 3 (PL)
    "projects.project3.title": "Formulas of Mother Earth – Sklep internetowy",
    "projects.project3.description":
      "Sklep internetowy z kosmetykami umożliwiający składanie zamówień przez formularz kontaktowy.",
    "projects.project3.fullDescription":
      "Formulas of Mother Earth to minimalistyczny sklep internetowy z kosmetykami naturalnymi. Aplikacja pozwala użytkownikom składać zamówienia za pomocą prostego formularza kontaktowego. Projekt jest w aktywnym rozwoju — planowane funkcje to logowanie użytkowników, koszyk zakupowy, integracja płatności online. System korzysta z Django jako backendu oraz React jako frontendowego interfejsu użytkownika.",
    "projects.project3.features":
      "Formularz zamówień | Minimalistyczny design | SEO | Backend API w Django | Możliwość łatwej rozbudowy",
    "projects.project3.techStack":
      "Django (Python) | React | REST API | VPS",

    // Project 4 (PL)
    "projects.project4.title": "Sterowanie LED (iPhone + Apple Watch) z ESP32",
    "projects.project4.description":
      "Aplikacja iOS oraz watchOS sterująca LEDami przez ESP32 z MicroPython.",
    "projects.project4.fullDescription":
      "Projekt łączy aplikacje na iPhone i Apple Watch (SwiftUI) z kontrolerem ESP32 działającym w MicroPythonie. System umożliwia zdalne sterowanie LED, regulację jasności PWM oraz efekt fade.",
    "projects.project4.features":
      "Sterowanie iPhone / Apple Watch | PWM | Fade | ESP32 HTTP",
    "projects.project4.techStack": "SwiftUI | MicroPython | ESP32 | PWM",

    // Contact
    "contact.title": "Skontaktuj się",
    "contact.description":
      "Jeśli masz pytania lub chcesz porozmawiać o projekcie — napisz do mnie.",
    "contact.email": "Email",
    "contact.phone": "Telefon",
    "contact.linkedin": "LinkedIn",
    "contact.footer": "© 2025 Portfolio. Wszystkie prawa zastrzeżone.",
  },

  en: {
    // Navigation
    "nav.home": "home",
    "nav.about": "about",
    "nav.projects": "projects",
    "nav.contact": "contact",
    "nav.portfolio": "Portfolio",

    // Hero
    "hero.title": "Filip Skup",
    "hero.subtitle": "Full Stack Developer",
    "hero.description":
      "Python, Django, AI | React, Next.js | iOS, Swift, SwiftUI | C#, ASP.NET",

    // About
    "about.title": "About Me",
    "about.description":
      "I am a graduate of the Lublin University of Technology, where I obtained an engineering degree in Computer Science with specialization in software engineer. I build web applications using Python/Django as well as C# and ASP.NET, and mobile applications in SwiftUI, while also expanding my skills in machine learning with Python. I have experience with smart electrical system design, PostgreSQL databases, and automation systems. I also work with Java, C++, JavaScript, React, REST APIs, and modern frontend tools. I learn quickly, adapt easily, and continuously develop my skills—especially in mobile development and AI.",
    "about.skill1.title": "Backend",
    "about.skill1.description": "Python, Django, C#, ASP.NET, Java, C++",
    "about.skill2.title": "Frontend",
    "about.skill2.description": "React, Next.js, JavaScript, TypeScript",
    "about.skill3.title": "Mobile & AI",
    "about.skill3.description": "Swift, SwiftUI, Machine Learning, AI",
    "about.skill4.title": "Tools & Database",
    "about.skill4.description": "PostgreSQL, MongoDB, Docker, Git",
    "about.quote":
      "Code is not just work — it's the art that shapes the world.",
    "about.philosophy": "My philosophy",

    // Projects
    "projects.title": "My Projects",
    "projects.description":
      "Selected projects that showcase my skills and experience across different areas of software development",
    "project.overview": "Project Overview",
    "project.keyFeatures": "Key Features",
    "project.techStack": "Tech Stack",
    "project.gallery": "Gallery",
    "project.backToProjects": "Back to the homepage",

    // Project 1 (EN)
    "projects.project1.title": "Automatic Scoliosis Angle Calculation",
    "projects.project1.description":
      "An application for automatic diagnosis of spinal deformities based on X-ray images using YOLOv11 and OpenCV.",
    "projects.project1.fullDescription":
      "This engineering thesis describes the process of developing a system for automatic diagnosis of spinal disorders based on medical imaging in the form of X-ray (RTG) scans. The developed system uses deep learning techniques based on the YOLOv11 model to automatically detect pedicles — key anatomical structures used in the assessment of spinal deformities. The system was implemented in Python using Ultralytics YOLO, OpenCV, and a Tkinter-based interface for result visualization.",
    "projects.project1.features":
      "YOLOv11 – spinal structure detection | X-ray analysis with OpenCV | Automatic scoliosis angle calculation | Tkinter desktop application | Data preparation and annotation",
    "projects.project1.techStack":
      "Python 3.11+ | Ultralytics YOLO | OpenCV | NumPy | Tkinter",

    // Project 2 (EN)
    "projects.project2.title": "Scoliometer",
    "projects.project2.description":
      "An iOS SwiftUI application for measuring trunk rotation angle using accelerometer and gyroscope sensors.",
    "projects.project2.fullDescription":
      "Scoliometer is a mobile iOS application that uses SwiftData and CoreMotion to perform precise trunk rotation angle measurements. It allows users to save measurements, add notes, edit records, and supports PL/EN localization.",
    "projects.project2.features":
      "Accelerometer and gyroscope measurements | Measurement storage with SwiftData | Notes, editing and deletion | SwiftUI UI | PL/EN localization",
    "projects.project2.techStack":
      "Swift 6.2 | SwiftUI | SwiftData | CoreMotion | Xcode 26",

    // Project 3 (EN)
    "projects.project3.title": "Formulas of Mother Earth – Online Store",
    "projects.project3.description":
      "An online cosmetics store allowing customers to place orders via a contact form.",
    "projects.project3.fullDescription":
      "Formulas of Mother Earth is a minimalist online store offering natural cosmetics. The application allows users to place orders through a simple contact form. The project is under active development — planned features include user authentication, a shopping cart, and online payment integration. The system uses Django as the backend and React as the frontend user interface.",
    "projects.project3.features":
      "Order form | Minimalist design | SEO | Django backend API | Easily extensible architecture",
    "projects.project3.techStack":
      "Django (Python) | React | REST API | VPS",

    // Project 4 (EN)
    "projects.project4.title": "LED Control (iPhone + Apple Watch) with ESP32",
    "projects.project4.description":
      "iOS and watchOS applications for controlling LEDs via ESP32 using MicroPython.",
    "projects.project4.fullDescription":
      "The project connects iPhone and Apple Watch applications (SwiftUI) with an ESP32 controller running MicroPython. The system enables remote LED control, PWM brightness adjustment, and fade effects.",
    "projects.project4.features":
      "iPhone / Apple Watch control | PWM | Fade effects | ESP32 HTTP communication",
    "projects.project4.techStack": "SwiftUI | MicroPython | ESP32 | PWM",

    // Contact
    "contact.title": "Contact",
    "contact.description":
      "If you have any questions or would like to discuss a project — feel free to contact me.",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.linkedin": "LinkedIn",
    "contact.footer": "© 2025 Portfolio. All rights reserved.",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pl");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "pl" ? "en" : "pl"));
  };

  const t = (key: string): string =>
    (translations[language] as any)[key] || key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
