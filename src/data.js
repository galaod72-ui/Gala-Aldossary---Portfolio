export const profile = {
  name: "Gala Aldossary",
  role: "Frontend Developer",
  tagline: "Computer Science Graduate | AI Integration",
  intro:
    "I build user-centered digital experiences and intelligent applications by combining modern frontend technologies, software development, and artificial intelligence.",
  email: "Galaod72@gmail.com",
  phone: "+966 50 650 2736",
  location: "Makkah, Saudi Arabia",
  linkedin: "https://www.linkedin.com/in/gala-aldossary-4061b01b7",
  github: "https://github.com/galaod72-ui",
};

export const skills = [
  {
    title: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript", "React", "Vite", "Responsive Design", "RTL & Bilingual UI", "NDS", "Angular (learning)", "NGXS (learning)"],
  },
  {
    title: "Software & Backend",
    items: ["C#", "Python", "REST API Integration"],
  },
  {
    title: "AI & Computer Vision",
    items: ["Artificial Intelligence", "Google Gemini API", "Google Places API", "OpenCV", "Computer Vision", "ROS2", "AprilTag"],
  },
  {
    title: "Mobile Development",
    items: ["Flutter", "Dart", "Firebase"],
  },
  {
    title: "Databases & Tools",
    items: ["SQL", "SQLite", "Firebase Firestore", "Git", "Vercel", "Docker (learning)"],
  },
  {
    title: "3D & Simulation",
    items: ["Unity", "Blender", "3D Modeling"],
  },
];

export const projects = [
  {
    number: "01",
    name: "Smart Solutions Portal",
    category: "Government Digital Solutions",
    type: "Frontend Developer · Holy Makkah Municipality · 2026 – 2027",
    description:
      "Independently redesigning the Holy Makkah Municipality Smart Solutions Portal (11+ main pages with their sub-pages and administrative dashboards) to National Design System (NDS) standards, while preserving the original content and workflows.",
    technologies: ["HTML", "CSS", "JavaScript", "NDS"],
    accent: "plum",
    status: "In Progress",
    details: [
      "Rebuilding complex legacy pages into clean, usable layouts that match NDS specifications in detail.",
      "Adapted NDS component templates to fit the portal's content and user flows, then standardized them into reusable components shared across all pages.",
      "Applied consistent typography, spacing, and layouts while keeping existing system workflows intact.",
    ],
  },
  {
    number: "02",
    name: "VIORA",
    category: "AI Interview Simulator",
    type: "Graduation Project · Frontend & Firebase Developer · 2025 – 2026",
    description:
      "An AI-powered interview simulation platform that provides interactive interview experiences and evaluates users’ responses.",
    technologies: ["React", "Vite", "JavaScript", "CSS", "Firebase Firestore", "FastAPI", "GPT-4o mini", "Whisper"],
    accent: "violet",
    details: [
      "Built the platform's complete user interface using React, Vite, JavaScript, and CSS.",
      "Designed and managed the Firebase Firestore database.",
      "Interactive interview simulation experience with AI-based response analysis and evaluation (GPT-4o mini).",
      "Speech-to-text using Whisper, integrated by a teammate on the FastAPI backend.",
    ],
  },
  {
    number: "03",
    name: "SAWWAH",
    category: "AI-Powered Tourism Platform",
    type: "Technical Lead & Frontend Developer · StartSmart Competition · 2026",
    description:
      "An AI-powered tourism platform designed to deliver personalized tourism experiences and location-based discovery, launched as a live web link for user testing.",
    technologies: ["Flutter", "Dart", "Firebase", "Google Places API", "Google Gemini API", "Cloudflare"],
    accent: "rose",
    details: [
      "Designed and built the interfaces and integrated them with Google Gemini API for AI-powered tourism interactions.",
      "Location-based services and discovery.",
      "Built with Flutter and Firebase; launched as a live web link for user testing.",
    ],
  },
  {
    number: "04",
    name: "Personal Portfolio",
    category: "Frontend & Design",
    type: "Personal Project · Main Developer · 2026",
    description:
      "A bilingual (English/Arabic) portfolio with RTL support, light/dark themes, and project galleries, designed and built from scratch.",
    technologies: ["React", "Vite", "CSS", "Responsive Design", "RTL"],
    accent: "violet",
    status: "Complete",
    liveUrl: "https://gala-aldossary-portfolio-2nxu.vercel.app",
    image: "/projects/portfolio/portfolio-banner.png",
    details: [
      "Designed a custom visual identity based on my logo palette.",
      "Implemented full Arabic/English switching with RTL layout.",
      "Built accessible modals, galleries, and a light/dark theme.",
      "Deployed on Vercel.",
    ],
  },
  {
    number: "05",
    name: "Autonomous Vehicle Tracker",
    category: "AI & Computer Vision",
    type: "Technical Lead & Developer · KACST Summer Training Project · 2025",
    description:
      "A computer vision project focused on vehicle tracking, image processing, and AI-based system development.",
    technologies: ["Python", "ROS2", "OpenCV", "AprilTag", "Computer Vision"],
    accent: "blue",
    details: [
      "Vehicle tracking using computer vision techniques.",
      "Image processing with OpenCV.",
      "Real-time vehicle tracking and localization using ROS2 (Humble) and AprilTag, detecting tags on the vehicle and plotting its movement path.",
      "Led a team of 5, coordinating tasks across hardware-software integration and computer vision pipelines; presented in a final demo.",
    ],
  },
  {
    number: "06",
    name: "Mukhtabar | مختبر",
    type: "Academic 3D Simulation Project",
    category: "3D Interactive & Simulation",
    accent: "violet",
    status: "Completed",
    description:
      "Interactive 3D virtual science lab designed for high school students to conduct curriculum-aligned experiments and explore scientific concepts in a safe, engaging digital environment.",
    technologies: ["Unity", "Blender", "C#", "3D Modeling", "Physics Simulation"],
    details: [
      "Designed 3D lab equipment, environments, and a lab character using Blender.",
      "Built interactive scenes, animations, and physics behaviors in Unity controlled via C# scripts.",
      "Included virtual setups for friction, light reflection and refraction, frequency and pendulum, dye separation, metal reactions with acids, and water analysis.",
    ],
  },
  {
    number: "07",
    name: "MRAAP | مرآب",
    type: "System Analysis & Smart Parking Project",
    category: "Smart Mobility & System Design",
    accent: "blue",
    status: "Complete",
    description:
      "Smart parking reservation and guidance platform designed to help drivers find available spots quickly, save time, and reduce traffic congestion through mobile booking, Google Maps location tracking, sensors, and license plate scanning.",
    technologies: [
      "UML Modeling",
      "Use Case & Sequence Diagrams",
      "Google Maps Integration",
      "Smart Sensors & LPR",
      "Black-Box Testing",
    ],
    details: [
      "Modeled system workflows and architecture using Use Case, UML Class, Sequence, State, and Activity diagrams.",
      "Designed parking search, reservation, modification/cancellation, extra services, pre-payment and final payment (Apple Pay & Credit Card), and loyalty points flows.",
      "Specified automated entry/exit verification via license plate scanning, barrier control, sensor status monitoring, admin management, and test plans.",
    ],
  },
];

export const certifications = [
  {
    id: "kau-ai-track",
    number: "01",
    name: "Completion of Artificial Intelligence Track",
    issuer: "King Abdulaziz University",
    context: "Minor / Sub-Track",
    period: "Academic Track",
    accent: "violet",
    image: "/certifications/kau-ai.jpeg",
    credentialUrl: "",
    description:
      "Completed the Artificial Intelligence sub-track at King Abdulaziz University, building foundations in intelligent systems, data-driven modeling, and AI applications.",
    highlights: [
      "Completed academic coursework and requirements for the AI sub-track.",
      "Strengthened foundational knowledge in artificial intelligence concepts and practical problem solving.",
    ],
  },
  {
    id: "oracle-scm-rel1",
    number: "02",
    name: "Oracle Fusion Cloud Applications SCM Process Essentials Certified - Rel 1",
    issuer: "Oracle",
    context: "Oracle Cloud Certification",
    period: "Rel 1",
    accent: "rose",
    image: "/certifications/oracle-scm.jpeg",
    credentialUrl: "",
    description:
      "Oracle certification covering core supply chain management business processes, workflows, and operational essentials across Oracle Fusion Cloud Applications (Release 1).",
    highlights: [
      "Demonstrates understanding of end-to-end Supply Chain Management (SCM) cloud processes.",
      "Covers core operational flows, configuration concepts, and Release 1 essentials.",
    ],
  },
  {
    id: "hajj-pilgrim-service",
    number: "03",
    name: "Worker in Serving the Guests of Rahman Training Program",
    issuer: "Ministry of Hajj and Umrah",
    context: "Licensing & Training Center for Workers in the Guests of Rahman Service Sector",
    period: "Training Program",
    accent: "blue",
    image: "/certifications/hajj-service.jpeg",
    credentialUrl: "",
    description:
      "Completed the specialized training program for serving the Guests of Rahman through the Licensing & Training Center for Workers in the Guests of Rahman Service Sector at the Ministry of Hajj and Umrah.",
    highlights: [
      "Issued by the Ministry of Hajj and Umrah — Licensing & Training Center for Workers in the Guests of Rahman Service Sector.",
      "Focused on field readiness, hospitality standards, and supporting pilgrims effectively.",
    ],
  },
];

export const experience = [
  {
    role: "Computer Engineer – Tamheer Program",
    organization: "Holy Makkah Municipality",
    location: "Makkah, Saudi Arabia",
    period: "Aug 2026 – Present",
    points: [
      "Independently redesigning the Smart Solutions Portal (11+ main pages with their sub-pages and admin dashboards), converting legacy interfaces to the Saudi National Design System (NDS) using HTML, CSS, and JavaScript.",
      "Rebuilding complex legacy pages into clean, usable layouts while preserving the original content and system workflows, and matching NDS specifications in detail (typography, spacing, components).",
      "Part of a municipality-wide effort to move all internal systems to NDS.",
      "Training in Angular and NGXS for frontend development, and learning Docker and Docker Compose for containerization and development environment management.",
    ],
  },
  {
    role: "Seasonal Field Operations Assistant – Hajj Season",
    organization: "Ikram Al Dayf Company",
    location: "Makkah, Saudi Arabia",
    period: "May 2026 – Jun 2026",
    points: [
      "Supported pilgrims and assisted with field operations across the holy sites during the Hajj season.",
      "Coordinated with field teams and supported day-to-day operational activities.",
      "Addressed on-site challenges and supported service quality in a fast-paced, time-sensitive environment.",
    ],
  },
  {
    role: "Summer Trainee",
    organization: "King Abdulaziz City for Science and Technology (KACST)",
    location: "Riyadh, Saudi Arabia",
    period: "Jun 2025 – Aug 2025",
    points: [
      "Contributed to an AI and Computer Vision project focused on vehicle tracking as part of a 5-member trainee team.",
      "Applied ROS2 (Humble), OpenCV, and AprilTag for image processing, real-time spatial tracking, and hardware-software integration.",
      "Collaborated with researchers and engineers at KACST's Future Mobility Institute on implementing and testing AI-based solutions.",
    ],
  },
];

export const education = {
  degree: "Bachelor’s Degree in Computer Science",
  institution: "King Abdulaziz University",
  location: "Jeddah, Saudi Arabia",
  period: "2022 – 2026",
  gpa: "4.60 / 5.00",
  coursework:
    "Software Engineering, Database Systems, Project Management, Information Security, Artificial Intelligence, and Computer Networks.",
};

export const translations = {
  ar: {
    nav: [
      ["نبذة عني", "about"],
      ["المهارات", "skills"],
      ["الخبرات", "experience"],
      ["المشاريع", "projects"],
      ["الشهادات", "certifications"],
      ["التعليم", "education"],
    ],
    navCta: "تواصل معي",
    brandAria: "الصفحة الرئيسية لغلا الدوسري",
    brandName: "غلا الدوسري",
    openNav: "فتح القائمة",
    closeNav: "إغلاق القائمة",
    heroBadge: "علوم الحاسب · تطوير الواجهات · الذكاء الاصطناعي",
    heroFirstName: "غلا",
    heroLastName: "الدوسري",
    profile: {
      name: "غلا الدوسري",
      role: "مطورة واجهات أمامية",
      tagline: "خريجة علوم حاسب | تكامل الذكاء الاصطناعي",
      intro:
        "أبني تجارب رقمية تركز على المستخدم وتطبيقات ذكية من خلال الجمع بين تقنيات الواجهات الحديثة، تطوير البرمجيات، والذكاء الاصطناعي.",
      location: "مكة المكرمة، المملكة العربية السعودية",
    },
    exploreWork: "استكشف أعمالي",
    viewCv: "عرض السيرة الذاتية",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "البريد الإلكتروني",
    bentoTag: "ملف الأعمال // 2026",
    bentoTitle: "تصميم · تطوير · ابتكار",
    featuredProjects: "مشاريع مختارة",
    academicGpa: "المعدل التراكمي",
    coreFocus: "الاهتمامات الأساسية",
    focusPills: [
      "هندسة الواجهات",
      "واجهات NDS",
      "الذكاء الاصطناعي والرؤية الحاسوبية",
      "تطبيقات الجوال",
    ],
    sections: {
      about: {
        index: "01",
        eyebrow: "نبذة عني",
        title: "من تصميم التجربة إلى بناء النظام المتكامل.",
      },
      skills: {
        index: "02",
        eyebrow: "الأدوات التقنية",
        title: "المهارات والتقنيات",
        description:
          "مجموعة متنامية من الأدوات في تطوير الواجهات، هندسة البرمجيات، الذكاء الاصطناعي، وتطبيقات الجوال.",
      },
      experience: {
        index: "03",
        eyebrow: "المسيرة والتدريب",
        title: "الخبرات",
        description: "محطات عملية وتدريبية ساهمت في تطوير مهاراتي التقنية والمهنية.",
      },
      projects: {
        index: "04",
        eyebrow: "أعمال مختارة",
        title: "مشاريع أعتز بها.",
        description:
          "مجموعة من المشاريع الأكاديمية والتقنية والعملية في البرمجيات، الذكاء الاصطناعي، والتجارب الرقمية.",
      },
      certifications: {
        index: "05",
        eyebrow: "الاعتمادات والبرامج",
        title: "الشهادات والدورات",
        description:
          "شهادات البرامج التدريبية والاعتمادات المهنية.",
      },
      education: {
        index: "06",
        eyebrow: "الخلفية الأكاديمية",
        title: "التعليم",
      },
    },
    aboutQuote:
      "أحوّل المتطلبات التقنية المعقدة إلى منتجات رقمية مستقرة وسهلة الاستخدام وفق أعلى معايير الجودة والتصميم.",
    aboutQuoteTag: "تجربة المستخدم · الأنظمة المتكاملة · معايير NDS",
    aboutStory: [
      "خريجة علوم حاسب من جامعة الملك عبدالعزيز بمعدل 4.60/5، تجمع بين هندسة الواجهات وبناء التطبيقات الذكية. أعمل ضمن برنامج تمهير في أمانة العاصمة المقدسة على إعادة تصميم واجهات البوابات ولوحات التحكم وفق معايير النظام الوطني للتصميم (NDS) مع عناية بالتفاصيل والاتساق البصري وسهولة الوصول، إلى جانب خبرتي العملية في الرؤية الحاسوبية وتطوير الأنظمة.",
      "أهتم بتحويل الأنظمة المعقدة إلى تجارب واضحة ومباشرة؛ سواء في القيادة التقنية لمنصة سواح السياحية المدعومة بالذكاء الاصطناعي وتكامل الخرائط والخدمات السحابية، أو بناء منصة VIORA لمحاكاة المقابلات، أو العمل على تتبع المركبات في KACST. أحب التفاصيل الدقيقة، وأتعلم بسرعة، وأبني حلولًا تخدم المستخدم وتصمد أمام الواقع.",
    ],
    filterAll: "الكل",
    filterAria: "تصفية المشاريع",
    exploreProject: "استكشاف المشروع",
    viewCertificate: "عرض الشهادة",
    certificateSlotLabel: "مكان مخصص لصورة الشهادة",
    certificatePendingImage: "سيتم إرفاق صورة هذه الشهادة هنا قريباً.",
    statusComplete: "مكتمل",
    statusInProgress: "قيد التنفيذ",
    relevantCoursework: "المقررات ذات الصلة:",
    gpaLabel: "المعدل",
    contact: {
      eyebrow: "07 · لنتواصل",
      title: "هل لديك مشروع أو فرصة مناسبة؟",
      subtitle: "يسعدني التواصل ومناقشة كيف يمكنني المساهمة.",
      getInTouch: "تواصل الآن",
      copyEmail: "نسخ البريد",
      copied: "تم النسخ!",
      copiedToast: "تم نسخ البريد الإلكتروني إلى الحافظة",
      copyAria: "نسخ عنوان البريد الإلكتروني",
    },
    footerText: "صُمم وبُني بعناية · ©",
    backTop: "العودة للأعلى ↑",
    modal: {
      projectPrefix: "مشروع",
      closeAria: "إغلاق تفاصيل المشروع",
      visitLive: "زيارة التطبيق المباشر",
      gallery: "معرض الصور",
      highlights: "أبرز التفاصيل",
      technologies: "التقنيات المستخدمة",
      previewAria: "معاينة",
      screenshotAlt: "لقطة شاشة",
    },
    lightbox: {
      dialogAria: "معاينة الصورة المكبرة",
      closeAria: "إغلاق الصورة المكبرة",
      prevAria: "الصورة السابقة",
      nextAria: "الصورة التالية",
      fallbackAlt: "صورة المعاينة",
    },
    skills: [
      {
        title: "تطوير الواجهات",
        items: ["HTML", "CSS", "JavaScript", "React", "Vite", "Responsive Design", "RTL & Bilingual UI", "NDS", "Angular (قيد التعلم)", "NGXS (قيد التعلم)"],
      },
      {
        title: "البرمجيات والواجهة الخلفية",
        items: ["C#", "Python", "REST API Integration"],
      },
      {
        title: "الذكاء الاصطناعي والرؤية الحاسوبية",
        items: ["Artificial Intelligence", "Google Gemini API", "Google Places API", "OpenCV", "Computer Vision", "ROS2", "AprilTag"],
      },
      {
        title: "تطوير الجوال",
        items: ["Flutter", "Dart", "Firebase"],
      },
      {
        title: "قواعد البيانات والأدوات",
        items: ["SQL", "SQLite", "Firebase Firestore", "Git", "Vercel", "Docker (قيد التعلم)"],
      },
      {
        title: "المحاكاة والرسوم ثلاثية الأبعاد",
        items: ["Unity", "Blender", "3D Modeling"],
      },
    ],
    experience: [
      {
        role: "مهندسة حاسب – برنامج تمهير",
        organization: "أمانة العاصمة المقدسة",
        location: "مكة المكرمة، المملكة العربية السعودية",
        period: "أغسطس 2026 – حتى الآن",
        points: [
          "إعادة تصميم بوابة الحلول الذكية بشكل مستقل (أكثر من 11 صفحة رئيسية مع صفحاتها الفرعية ولوحات التحكم الإدارية) وتحويل الواجهات القديمة إلى النظام الوطني للتصميم (NDS) باستخدام HTML و CSS و JavaScript.",
          "إعادة بناء الصفحات القديمة المعقدة بتخطيطات واضحة وسهلة الاستخدام مع الحفاظ على المحتوى الأصلي ومسارات عمل النظام، ومطابقة مواصفات NDS بدقة (الخطوط والمسافات والمكونات).",
          "جزء من جهد على مستوى الأمانة لنقل جميع الأنظمة الداخلية إلى NDS.",
          "التدرب على Angular و NGXS لتطوير الواجهات الأمامية، وتعلّم Docker و Docker Compose لإدارة الحاويات وبيئات التطوير.",
        ],
      },
      {
        role: "مساعد عمليات ميدانية موسمي – موسم الحج",
        organization: "شركة إكرام الضيف",
        location: "مكة المكرمة، المملكة العربية السعودية",
        period: "مايو 2026 – يونيو 2026",
        points: [
          "دعم الحجاج والمساعدة في العمليات الميدانية في المشاعر المقدسة خلال موسم الحج.",
          "التنسيق مع الفرق الميدانية ودعم الأنشطة التشغيلية اليومية.",
          "معالجة التحديات الميدانية ودعم جودة الخدمة في بيئة سريعة الإيقاع وحساسة للوقت.",
        ],
      },
      {
        role: "متدربة صيفية",
        organization: "مدينة الملك عبدالعزيز للعلوم والتقنية (KACST)",
        location: "الرياض، المملكة العربية السعودية",
        period: "يونيو 2025 – أغسطس 2025",
        points: [
          "المساهمة في مشروع للذكاء الاصطناعي والرؤية الحاسوبية يركز على تتبع المركبات ضمن فريق متدربين من 5 أعضاء.",
          "تطبيق ROS2 (Humble) و OpenCV و AprilTag لمعالجة الصور والتتبع المكاني اللحظي وتكامل العتاد والبرمجيات.",
          "التعاون مع الباحثين والمهندسين في معهد المستقبل للتنقل بمدينة الملك عبدالعزيز للعلوم والتقنية في تنفيذ واختبار الحلول المعتمدة على الذكاء الاصطناعي.",
        ],
      },
    ],
    projects: {
      VIORA: {
        category: "محاكي مقابلات بالذكاء الاصطناعي",
        type: "مشروع التخرج · مطورة واجهات أمامية و Firebase · 2025 – 2026",
        description:
          "منصة محاكاة مقابلات مدعومة بالذكاء الاصطناعي تقدم تجربة مقابلات تفاعلية وتقيّم إجابات المستخدمين.",
        details: [
          "بناء واجهة المنصة بالكامل باستخدام React و Vite و JavaScript و CSS.",
          "تصميم وإدارة قاعدة بيانات Firebase Firestore.",
          "تجربة محاكاة مقابلات تفاعلية مع تحليل وتقييم الإجابات بالاعتماد على الذكاء الاصطناعي (GPT-4o mini).",
          "تحويل الصوت إلى نص باستخدام Whisper، وتم ربطه من قبل زميل في الواجهة الخلفية FastAPI.",
        ],
      },
      SAWWAH: {
        category: "منصة سياحية مدعومة بالذكاء الاصطناعي",
        type: "قائدة تقنية ومطورة واجهات أمامية · مسابقة StartSmart · 2026",
        description:
          "منصة سياحية تعتمد على الذكاء الاصطناعي لتقديم تجارب سياحية مخصصة واستكشاف المواقع، أُطلقت كرابط مباشر لتجربة المستخدمين.",
        details: [
          "تصميم وبناء الواجهات وربطها بـ Google Gemini API لتفاعلات سياحية مدعومة بالذكاء الاصطناعي.",
          "خدمات واستكشاف معتمد على الموقع.",
          "بُنيت باستخدام Flutter و Firebase، وأُطلقت كرابط مباشر لتجربة المستخدمين.",
        ],
      },
      "Autonomous Vehicle Tracker": {
        category: "الذكاء الاصطناعي والرؤية الحاسوبية",
        type: "قائدة تقنية ومطورة · مشروع التدريب الصيفي في KACST · 2025",
        description:
          "مشروع رؤية حاسوبية يركز على تتبع المركبات، معالجة الصور، وتطوير الأنظمة الذكية.",
        details: [
          "تتبع المركبات باستخدام تقنيات الرؤية الحاسوبية.",
          "معالجة الصور باستخدام OpenCV.",
          "تتبع وتحديد موقع المركبات لحظيًا باستخدام ROS2 (Humble) و AprilTag، مع اكتشاف العلامات على المركبة ورسم مسار حركتها.",
          "قيادة فريق من 5 أعضاء وتنسيق المهام عبر تكامل العتاد والبرمجيات ومسارات الرؤية الحاسوبية، وتقديم المشروع في عرض نهائي.",
        ],
      },
      "Smart Solutions Portal": {
        category: "الحلول الرقمية الحكومية",
        type: "مطورة واجهات أمامية · أمانة العاصمة المقدسة · 2026 – 2027 · قيد التنفيذ",
        description:
          "إعادة تصميم بوابة الحلول الذكية بأمانة العاصمة المقدسة بشكل مستقل (أكثر من 11 صفحة رئيسية مع صفحاتها الفرعية ولوحات التحكم الإدارية) وفق معايير النظام الوطني للتصميم (NDS) مع الحفاظ على المحتوى ومسارات العمل الأصلية.",
        details: [
          "إعادة بناء الصفحات القديمة المعقدة بتخطيطات واضحة وسهلة الاستخدام تطابق مواصفات NDS بدقة.",
          "تكييف قوالب مكونات NDS لتناسب محتوى البوابة ومسارات المستخدم، ثم توحيدها في مكونات قابلة لإعادة الاستخدام عبر جميع الصفحات.",
          "تطبيق خطوط ومسافات وتخطيطات متسقة مع الحفاظ على مسارات عمل النظام الحالية.",
        ],
      },
      "Mukhtabar | مختبر": {
        name: "مختبر | Mukhtabar",
        type: "مشروع محاكاة ثلاثي الأبعاد أكاديمي",
        category: "تفاعل ومحاكاة ثلاثية الأبعاد",
        description:
          "مختبر علوم افتراضي تفاعلي ثلاثي الأبعاد مصمم لطلاب المرحلة الثانوية لإجراء تجارب متوافقة مع المنهج واستكشاف المفاهيم العلمية في بيئة رقمية آمنة وجذابة.",
        details: [
          "تصميم معدات المختبر والبيئات ثلاثية الأبعاد وشخصية المختبر باستخدام Blender.",
          "بناء المشاهد التفاعلية والرسوم المتحركة وسلوكيات الفيزياء في Unity عبر أكواد C#.",
          "تضمين تجارب افتراضية للاحتكاك، انعكاس وانكسار الضوء، التردد والبندول، فصل الأصباغ، تفاعل المعادن مع الأحماض، وتحليل المياه.",
        ],
      },
      "MRAAP | مرآب": {
        name: "مرآب | MRAAP",
        type: "مشروع تحليل أنظمة ومواقف ذكية",
        category: "التنقل الذكي وتصميم الأنظمة",
        description:
          "منصة حجز وإرشاد للمواقف الذكية لمساعدة السائقين على إيجاد المواقف المتاحة بسرعة وتوفير الوقت وتقليل الازدحام المروري عبر الحجز من الجوال، تتبع الموقع بخرائط Google، المستشعرات، ومسح اللوحات.",
        details: [
          "نمذجة مسارات النظام وهيكليته باستخدام مخططات Use Case و UML Class و Sequence و State و Activity.",
          "تصميم تدفقات البحث عن المواقف، الحجز، التعديل أو الإلغاء، الخدمات الإضافية، الدفع المسبق والنهائي (Apple Pay وبطاقات الائتمان)، ونقاط الولاء.",
          "تحديد التحقق الآلي للدخول والخروج عبر مسح اللوحات، التحكم بالحواجز، مراقبة حالة المستشعرات، إدارة النظام، وخطط الاختبار.",
        ],
      },
      "Personal Portfolio": {
        category: "تطوير الواجهات والتصميم",
        type: "مشروع شخصي · مطورة رئيسية · 2026",
        description:
          "موقع بورتفوليو ثنائي اللغة (عربي/إنجليزي) يدعم الاتجاه من اليمين لليسار والوضعين الفاتح والداكن ومعارض الصور، صُمم وبُني من الصفر.",
        details: [
          "تصميم هوية بصرية مخصصة مستوحاة من ألوان الشعار.",
          "تنفيذ التبديل الكامل بين العربية والإنجليزية مع دعم RTL.",
          "بناء نوافذ منبثقة ومعارض صور ووضع فاتح/داكن بسهولة وصول.",
          "نشر الموقع على Vercel.",
        ],
      },
    },
    certifications: {
      "kau-ai-track": {
        name: "شهادة إتمام مسار الذكاء الاصطناعي",
        issuer: "جامعة الملك عبدالعزيز",
        context: "مسار فرعي",
        period: "مسار أكاديمي",
        description:
          "إتمام مسار الذكاء الاصطناعي كمسار فرعي في جامعة الملك عبدالعزيز وبناء أساس متين في الأنظمة الذكية وتطبيقات الذكاء الاصطناعي.",
        highlights: [
          "إتمام متطلبات ومقررات المسار الفرعي للذكاء الاصطناعي.",
          "تعزيز الفهم التطبيقي لمفاهيم الذكاء الاصطناعي وبناء الحلول البرمجية.",
        ],
      },
      "oracle-scm-rel1": {
        name: "Oracle Fusion Cloud Applications SCM Process Essentials Certified - Rel 1",
        issuer: "أوراكل (Oracle)",
        context: "اعتماد تقني من أوراكل",
        period: "الإصدار الأول Rel 1",
        description:
          "شهادة معتمدة من أوراكل تغطي أساسيات عمليات إدارة سلسلة الإمداد (SCM) ومسارات العمل في تطبيقات أوراكل السحابية (Rel 1).",
        highlights: [
          "إلمام بعمليات سلسلة الإمداد (SCM) المتكاملة في تطبيقات Oracle Fusion Cloud.",
          "تغطية أساسيات التشغيل والإجراءات المعتمدة في الإصدار Rel 1.",
        ],
      },
      "hajj-pilgrim-service": {
        name: "شهادة برنامج تدريبي: العامل في خدمة ضيوف الرحمن",
        issuer: "وزارة الحج والعمرة",
        context: "مركز ترخيص وتدريب العاملين بقطاع خدمة ضيوف الرحمن",
        period: "برنامج تدريبي",
        description:
          "إتمام البرنامج التدريبي للعامل في خدمة ضيوف الرحمن عبر مركز ترخيص وتدريب العاملين بقطاع خدمة ضيوف الرحمن التابع لوزارة الحج والعمرة.",
        highlights: [
          "مقدمة من وزارة الحج والعمرة — مركز ترخيص وتدريب العاملين بقطاع خدمة ضيوف الرحمن.",
          "تعزيز الجاهزية الميدانية وجودة خدمة ضيوف الرحمن والعمل وفق المعايير المعتمدة.",
        ],
      },
    },
    education: {
      degree: "بكالوريوس في علوم الحاسب",
      institution: "جامعة الملك عبدالعزيز",
      location: "جدة، المملكة العربية السعودية",
      gpa: "4.60 / 5.00",
      coursework:
        "هندسة البرمجيات، نظم قواعد البيانات، إدارة المشاريع، أمن المعلومات، الذكاء الاصطناعي، وشبكات الحاسب.",
    },
  },
};