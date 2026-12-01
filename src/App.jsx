import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
  translations,
} from "./data";

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Certifications", "certifications"],
  ["Education", "education"],
];

const accentIcons = {
  violet: Sparkles,
  rose: MapPin,
  blue: Code2,
  plum: BriefcaseBusiness,
};

const projectMediaPresets = {
  mraap: {
    image: "/projects/mraap/mraap-banner.png",
    gallery: [
      {
        src: "/projects/mraap/usecase.png",
        caption:
          "MRAAP Use Case Diagram: User, Admin, Sensor, Camera, and Google Maps",
      },
      {
        src: "/projects/mraap/uml.png",
        caption:
          "MRAAP UML Class Diagram: User, Account, Reservation, Payment, Occupation, and Parking",
      },
    ],
  },
  mokhtabar: {
    image: "/projects/mokhtabar/mokhtabar_banner.png",
    gallery: [
      {
        src: "/projects/mokhtabar/mokhtabar-poster.png",
        caption:
          "Mokhtabar project poster: 3D virtual science lab for high school students",
      },
    ],
  },
  portalRedesign: {
    image: "/projects/portalRedesign/SmartSol_banner.png",
    gallery: [
      {
        src: "/projects/portalRedesign/main.png",
        caption: "Smart Solutions Portal dashboard and statistics overview",
      },
      {
        src: "/projects/portalRedesign/users.png",
        caption: "Users management table, search, and filtering interface",
      },
      {
        src: "/projects/portalRedesign/social-media.png",
        caption: "Social media channels management and publishing hub",
      },
    ],
  },
  avt: {
    image: "/projects/avt/avt_banner.png",
    gallery: [
      {
        src: "/projects/avt/tracking-demo.png",
        caption: "Real-time trajectory tracking demo on the test track",
      },
      {
        src: "/projects/avt/apriltag-detection.png",
        caption: "AprilTag marker detection and center tracking",
      },
      {
        src: "/projects/avt/path-ui.png",
        caption: "Live path recording and movement tracking view",
      },
      {
        src: "/projects/avt/materials.png",
        caption:
          "Hardware setup: ELP USB camera, AprilTag marker, and test environment",
      },
    ],
  },
  viora: {
    image: "/projects/viora/vioraBanner.png",
    gallery: [
      {
        src: "/projects/viora/HomePage.png",
        caption: "Landing page introducing AI mock interviews and feedback",
      },
      {
        src: "/projects/viora/CVUploadConfirmation.png",
        caption: "CV upload confirmation and target job role selection",
      },
      {
        src: "/projects/viora/CVUploadGuidlines.png",
        caption: "CV formatting guidelines modal before starting a session",
      },
      {
        src: "/projects/viora/InterviewSession.png",
        caption:
          "Interactive interview question screen with timer and voice recording",
      },
      {
        src: "/projects/viora/SessionFeedback1.png",
        caption: "Confidence score, answer accuracy, and improvement areas",
      },
      {
        src: "/projects/viora/SessionFeedback2.png",
        caption: "Feedback summary, recommended courses, and performance chart",
      },
      {
        src: "/projects/viora/SessionHistory.png",
        caption: "Session history log with filtering across roles and dates",
      },
      {
        src: "/projects/viora/ProfilePage.png",
        caption: "User profile hub with quick access to reports and settings",
      },
      {
        src: "/projects/viora/AboutPage.png",
        caption: "About VIORA: vision, methodology, and goal",
      },
      {
        src: "/projects/viora/LoginPage.png",
        caption: "Sign-in screen for accessing saved sessions and feedback",
      },
    ],
  },
  sawwah: {
    image: "/projects/sawwah/sawwahBanner.png",
    liveUrl: "https://sawwah-4cf98.web.app/",
    gallery: [
      {
        src: "/projects/sawwah/discover.png",
        caption: "Discover page: budget selection and curated Jeddah experiences",
      },
      {
        src: "/projects/sawwah/suggestions.png",
        caption: "Tailored place recommendations in Jeddah with ratings & details",
      },
      {
        src: "/projects/sawwah/my-trip.png",
        caption: "My Trip planner with ordered stops, budget, and discount codes",
      },
      {
        src: "/projects/sawwah/ai-chat.png",
        caption: "Sawwah AI assistant for conversational Jeddah recommendations",
      },
      {
        src: "/projects/sawwah/challenges.png",
        caption: "Gamified tourism challenges, points, and explorer rank",
      },
      {
        src: "/projects/sawwah/profile.png",
        caption: "User profile hub with saved favorites, trips, and posts",
      },
      {
        src: "/projects/sawwah/create-account.png",
        caption:
          "Account creation screen with accessibility preferences & Google sign-in",
      },
      {
        src: "/projects/sawwah/login.png",
        caption: "Sign-in screen for accessing saved trips and preferences",
      },
    ],
  },
};

function detectProjectPresetKey(project) {
  const combined = `${project.name || ""} ${project.image || ""} ${
    project.liveUrl || project.url || project.demoUrl || ""
  }`.toLowerCase();
  if (/mraap|مرآب|smart parking|\/projects\/mraap\//.test(combined)) {
    return "mraap";
  }
  if (/mokhtabar|مختبر|virtual science lab|\/projects\/mokhtabar\//.test(combined)) {
    return "mokhtabar";
  }
  if (
    /portalredesign|smart solutions|بوابة الحلول الذكية|\/projects\/portalredesign\//.test(
      combined
    )
  ) {
    return "portalRedesign";
  }
  if (/avt|autonomous vehicle tracker|kacst|\/projects\/avt\//.test(combined)) {
    return "avt";
  }
  if (/viora|\/projects\/viora\//.test(combined)) {
    return "viora";
  }
  if (/sawwah|سواح|sawwah-4cf98\.web\.app|\/projects\/sawwah\//.test(combined)) {
    return "sawwah";
  }
  return null;
}

function getNormalizedProjectStatus(project) {
  const presetKey = detectProjectPresetKey(project);
  const rawStatus = (project.status || "").trim();

  if (presetKey === "portalRedesign") {
    return rawStatus || "In progress";
  }

  if (/in\s*progress|ongoing|current/i.test(rawStatus)) {
    return "In progress";
  }

  return rawStatus || "Complete";
}

function orderProjectsForDisplay(projectList) {
  const completed = [];
  const inProgress = [];

  projectList.forEach((project) => {
    const status = getNormalizedProjectStatus(project);
    const enrichedProject = { ...project, status };
    if (status.toLowerCase() === "in progress") {
      inProgress.push(enrichedProject);
    } else {
      completed.push(enrichedProject);
    }
  });

  return [...completed, ...inProgress].map((project, idx) => ({
    ...project,
    number: String(idx + 1).padStart(2, "0"),
  }));
}

function resolveProjectMedia(project) {
  const presetKey = detectProjectPresetKey(project);
  const preset = presetKey ? projectMediaPresets[presetKey] : null;

  const image = preset?.image || project.image || null;
  const gallery =
    project.gallery?.length > 0 ? project.gallery : preset?.gallery || [];
  const liveUrl =
    project.liveUrl ||
    project.url ||
    project.demoUrl ||
    preset?.liveUrl ||
    null;

  return { image, gallery, presetKey, liveUrl };
}

function BrandLogo({ onClick, labelText, ariaLabel }) {
  return (
    <a
      className="brand"
      href="#home"
      onClick={onClick}
      aria-label={ariaLabel || "Gala Aldossary home"}
    >
      <span className="brand-mark">
        <img src="/logo-ga.png" alt="" className="brand-logo-img" />
      </span>
      <span className="brand-text">{labelText || "Gala Aldossary"}</span>
    </a>
  );
}

function SectionHeading({ title, description }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProjectVisual({ project }) {
  const IconComponent = accentIcons[project.accent] || Sparkles;
  const { image } = resolveProjectMedia(project);

  return (
    <div className="project-visual" aria-hidden="true">
      {image ? (
        <img src={image} alt="" className="project-cover-img" loading="lazy" />
      ) : (
        <div className="visual-fallback">
          <IconComponent size={32} />
        </div>
      )}
    </div>
  );
}

/* The logo framed by circuit rings and nodes, echoing the traces in the GA mark */
function Emblem({ alt }) {
  return (
    <div className="emblem">
      <svg className="emblem-trace" viewBox="0 0 440 440" aria-hidden="true">
        <circle className="trace-ring" cx="220" cy="220" r="206" pathLength="1" />
        <circle className="trace-ring inner" cx="220" cy="220" r="176" pathLength="1" />
        <path className="trace-line" d="M365.7 74.3 L395 45 H428" pathLength="1" />
        <circle className="trace-node" cx="365.7" cy="74.3" r="6" />
        <circle className="trace-node" cx="428" cy="45" r="5" />
        <circle className="trace-node" cx="54.6" cy="280.2" r="6" />
        <circle className="trace-node" cx="184.2" cy="422.9" r="6" />
      </svg>
      <div className="emblem-img">
        <img src="/logo-ga.png" alt={alt} />
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return (
        localStorage.getItem("portfolio_theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light")
      );
    } catch {
      return "light";
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("portfolio_lang") || "en";
    } catch {
      return "en";
    }
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const openerElementRef = useRef(null);
  const isAr = lang === "ar";
  const arData = translations.ar;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, isAr]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  const closeMenu = () => setMenuOpen(false);

  const handleOpenProject = (project, event) => {
    openerElementRef.current = event.currentTarget;
    setLightboxIndex(null);
    setActiveCertificate(null);
    setActiveProject(project);
  };

  const handleCloseProject = () => {
    setLightboxIndex(null);
    setActiveProject(null);
    requestAnimationFrame(() => {
      openerElementRef.current?.focus();
    });
  };

  const handleOpenCertificate = (cert, event) => {
    openerElementRef.current = event.currentTarget;
    setLightboxIndex(null);
    setActiveProject(null);
    setActiveCertificate(cert);
  };

  const handleCloseCertificate = () => {
    setActiveCertificate(null);
    requestAnimationFrame(() => {
      openerElementRef.current?.focus();
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", ...navItems.map(([, id]) => id), "contact"];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const orderedProjects = orderProjectsForDisplay(projects);
  const t = (en, ar) => (isAr ? ar : en);
  const sec = (id) => `section${activeSection === id ? " is-active" : ""}`;

  const activeMedia = activeProject
    ? resolveProjectMedia(activeProject)
    : { gallery: [], presetKey: null, liveUrl: null };

  useEffect(() => {
    if (!activeProject && !activeCertificate) return;

    document.body.style.overflow = "hidden";
    const totalGallery = activeMedia.gallery.length;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else if (activeCertificate) {
          handleCloseCertificate();
        } else {
          handleCloseProject();
        }
      } else if (
        activeProject &&
        lightboxIndex !== null &&
        totalGallery > 1
      ) {
        if (event.key === "ArrowRight") {
          setLightboxIndex((prev) => (prev + 1) % totalGallery);
        } else if (event.key === "ArrowLeft") {
          setLightboxIndex((prev) => (prev - 1 + totalGallery) % totalGallery);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject, activeCertificate, lightboxIndex, activeMedia.gallery.length]);

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const activeLightboxItem =
    lightboxIndex !== null ? activeMedia.gallery[lightboxIndex] : null;

  const currentNav = isAr ? arData.nav : navItems;
  const displayedSkills = isAr ? arData.skills : skills;
  const displayedExperience = isAr ? arData.experience : experience;

  const getLocalizedProject = (project) => {
    if (!isAr || !arData.projects?.[project.name]) return project;
    const localized = arData.projects[project.name];
    return {
      ...project,
      name: localized.name || project.name,
      category: localized.category || project.category,
      type: localized.type || project.type,
      description: localized.description || project.description,
      details: localized.details || project.details,
    };
  };

  const getLocalizedCertification = (cert) => {
    if (!isAr || !arData.certifications?.[cert.id]) return cert;
    const localized = arData.certifications[cert.id];
    return {
      ...cert,
      name: localized.name || cert.name,
      issuer: localized.issuer || cert.issuer,
      context: localized.context || cert.context,
      period: localized.period || cert.period,
      description: localized.description || cert.description,
      highlights: localized.highlights || cert.highlights,
    };
  };

  const getLocalizedStatus = (status) => {
    if (!status) return status;
    const isProgress = status.toLowerCase() === "in progress";
    if (!isAr) return isProgress ? "In progress" : "Complete";
    return isProgress ? arData.statusInProgress : arData.statusComplete;
  };

  const activeLocalizedProject = activeProject
    ? getLocalizedProject(activeProject)
    : null;

  const activeLocalizedCert = activeCertificate
    ? getLocalizedCertification(activeCertificate)
    : null;

  return (
    <>
      {copiedEmail && (
        <div className="copy-toast" role="status" aria-live="polite">
          <Check size={15} />
          {t("Email address copied to clipboard", arData.contact.copiedToast)}
        </div>
      )}

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <BrandLogo
            onClick={closeMenu}
            labelText={t("Gala Aldossary", arData.brandName)}
            ariaLabel={t("Gala Aldossary home", arData.brandAria)}
          />

          <button
            className="menu-toggle"
            type="button"
            aria-label={
              menuOpen
                ? t("Close navigation", arData.closeNav)
                : t("Open navigation", arData.openNav)
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav className={menuOpen ? "main-nav open" : "main-nav"}>
            {currentNav.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? "is-active" : ""}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}

            <div className="header-tools">
              <button
                type="button"
                className="tool-btn"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? t("Switch to light mode", "التبديل إلى الوضع النهاري")
                    : t("Switch to dark mode", "التبديل إلى الوضع الليلي")
                }
              >
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <button
                type="button"
                className="tool-btn lang-btn"
                onClick={toggleLang}
                lang={isAr ? "en" : "ar"}
                aria-label={t("التبديل إلى العربية", "Switch to English")}
              >
                {isAr ? "EN" : "عربي"}
              </button>
            </div>

            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              {t("Let’s talk", arData.navCta)}
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title">
                {isAr ? (
                  <>
                    <span>{arData.heroFirstName}</span>
                    <span>{arData.heroLastName}</span>
                  </>
                ) : (
                  <>
                    <span>Gala</span>
                    <span>Aldossary</span>
                  </>
                )}
              </h1>
              <p className="hero-role">{isAr ? arData.profile.role : profile.role}</p>
              <p className="hero-tagline">
                {isAr ? arData.profile.tagline : profile.tagline}
              </p>
              <p className="hero-intro">
                {isAr ? arData.profile.intro : profile.intro}
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  {t("Explore my work", arData.exploreWork)}
                </a>
                <a
                  className="button button-secondary"
                  href="public/GalaAldossary-CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileText size={17} />
                  {t("View CV", arData.viewCv)}
                </a>
              </div>

              <div className="hero-socials">
                {profile.github && (
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Github size={17} /> {t("GitHub", arData.github)}
                  </a>
                )}
                {profile.linkedin && (
                  <a href={profile.linkedin} target="www.linkedin.com/in/gala-aldossary-4061b01b7" rel="noreferrer">
                    <ExternalLink size={17} /> {t("LinkedIn", arData.linkedin)}
                  </a>
                )}
                {profile.email && (
                  <a href={`mailto:${profile.email}`}>
                    <Mail size={17} /> {t("Email", arData.email)}
                  </a>
                )}
              </div>
            </div>

            <div className="emblem-wrap">
              <Emblem alt={t("Gala Aldossary emblem", arData.brandName)} />
              <div className="emblem-tags">
                {(isAr
                  ? arData.focusPills
                  : [
                      "Frontend Engineering",
                      "NDS Interfaces",
                      "AI & Computer Vision",
                      "Mobile Apps",
                    ]
                ).map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </div>
          </div>

          <ul className="wrap hero-facts">
            <li>
              <MapPin size={17} />
              {isAr ? arData.profile.location : profile.location}
            </li>
            <li>
              <GraduationCap size={17} />
              {t("Academic GPA", arData.academicGpa)} {education.gpa}
            </li>
            <li>
              <Layers size={17} />
              {projects.length} {t("Featured Projects", arData.featuredProjects)}
            </li>
          </ul>
        </section>

        <section className={sec("about")} id="about">
          <SectionHeading
            title={t(
              "From user-centered interfaces to full-scale applications.",
              arData.sections.about.title
            )}
          />
          <div className="about-grid">
            <blockquote className="about-quote">
              {t(
                "Turning complex technical requirements into reliable, intuitive digital products built to high design and engineering standards.",
                arData.aboutQuote
              )}
            </blockquote>
            <div className="about-story">
              {isAr ? (
                arData.aboutStory.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))
              ) : (
                <>
                  <p>
                    Computer Science graduate from King Abdulaziz University
                    (4.60/5 GPA) focused on frontend engineering and intelligent
                    applications. Through the Tamheer program at Holy Makkah
                    Municipality, I work on redesigning portals and administrative
                    dashboards aligned with National Design System (NDS) standards,
                    balancing visual consistency, usability, and accessibility with
                    solid software engineering practices.
                  </p>
                  <p>
                    My work spans AI-powered mobile experiences like Sawwah, AI
                    interview simulation with VIORA, and computer vision tracking
                    at KACST. I care deeply about clean structure, thoughtful
                    interaction, and building practical solutions that adapt
                    smoothly in real-world use.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>

        <section className={sec("skills")} id="skills">
          <SectionHeading
            title={t("Skills & technologies", arData.sections.skills.title)}
            description={t(
              "A growing toolkit across frontend, software development, AI, and mobile technologies.",
              arData.sections.skills.description
            )}
          />
          <div>
            {displayedSkills.map((group) => (
              <div className="skill-row" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tag-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={sec("experience")} id="experience">
          <SectionHeading
            title={t("Experience", arData.sections.experience.title)}
            description={t(
              "Experiences that have shaped my technical and professional growth.",
              arData.sections.experience.description
            )}
          />
          <div>
            {displayedExperience.map((item, index) => (
              <article
                className="xp-item"
                key={`${item.organization}-${item.role}-${index}`}
              >
                <p className="xp-period">{item.period}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p className="xp-org">
                    {item.organization} · {item.location}
                  </p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={sec("projects")} id="projects">
          <SectionHeading
            title={t("Projects I’m proud of.", arData.sections.projects.title)}
            description={t(
              "A selection of academic, technical, and real-world projects exploring software, AI, and digital experiences.",
              arData.sections.projects.description
            )}
          />
          <div className="projects-grid">
            {orderedProjects.map((rawProject) => {
              const project = getLocalizedProject(rawProject);
              const inProgress = rawProject.status?.toLowerCase() === "in progress";
              const visibleTech = rawProject.technologies.slice(0, 3);
              const extra = rawProject.technologies.length - visibleTech.length;
              return (
                <article className="project-card" key={rawProject.name}>
                  <ProjectVisual project={rawProject} />
                  <span
                    className={`status ${
                      inProgress ? "status-progress" : "status-complete"
                    }`}
                  >
                    {getLocalizedStatus(rawProject.status)}
                  </span>
                  <div className="project-body">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p className="project-type">{project.type}</p>
                    <p className="project-description">{project.description}</p>
                    <ul className="tag-list">
                      {visibleTech.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                      {extra > 0 && <li className="tag-more">+{extra}</li>}
                    </ul>
                    <button
                      className="text-link stretched"
                      type="button"
                      onClick={(event) => handleOpenProject(rawProject, event)}
                    >
                      {t("Explore project", arData.exploreProject)}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={sec("certifications")} id="certifications">
          <SectionHeading
            title={t("Certifications & training", arData.sections.certifications.title)}
            description={t(
              "Academic tracks, vendor certifications, and specialized training programs.",
              arData.sections.certifications.description
            )}
          />
          <ul>
            {certifications.map((rawCert) => {
              const cert = getLocalizedCertification(rawCert);
              return (
                <li className="cert-row" key={rawCert.id}>
                  <div className="cert-thumb">
                    {rawCert.image ? (
                      <img src={rawCert.image} alt="" loading="lazy" />
                    ) : (
                      <Award size={26} />
                    )}
                  </div>
                  <div>
                    <div className="cert-top">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <span className="cert-period">{cert.period}</span>
                    </div>
                    <h3>{cert.name}</h3>
                    <p className="cert-ctx">{cert.context}</p>
                  </div>
                  <button
                    type="button"
                    className="text-link"
                    onClick={(event) => handleOpenCertificate(rawCert, event)}
                  >
                    {t("View certificate", arData.viewCertificate)}
                    <ArrowRight size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={sec("education")} id="education">
          <SectionHeading title={t("Education", arData.sections.education.title)} />
          <article className="edu">
            <div>
              <span className="edu-period">{education.period}</span>
              <h3>{isAr ? arData.education.degree : education.degree}</h3>
              <p>
                {isAr ? arData.education.institution : education.institution} ·{" "}
                {isAr ? arData.education.location : education.location}
              </p>
              <p className="coursework">
                <strong>{t("Relevant coursework:", arData.relevantCoursework)}</strong>{" "}
                {isAr ? arData.education.coursework : education.coursework}
              </p>
            </div>
            <div className="edu-gpa">
              <span>{t("GPA", arData.gpaLabel)}</span>
              <strong>{education.gpa}</strong>
            </div>
          </article>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-inner">
            <h2>{t("Have a project or opportunity in mind?", arData.contact.title)}</h2>
            <p>
              {t(
                "I’d be happy to connect and discuss how I can contribute.",
                arData.contact.subtitle
              )}
            </p>

            <div className="contact-cta-group">
              {profile.email && (
                <a className="button button-light" href={`mailto:${profile.email}`}>
                  <Mail size={17} />
                  {t("Get in touch", arData.contact.getInTouch)}
                </a>
              )}
              {profile.email && (
                <button
                  type="button"
                  className="button button-ghost-light"
                  onClick={handleCopyEmail}
                  aria-label={t("Copy email address", arData.contact.copyAria)}
                >
                  {copiedEmail ? (
                    <>
                      <Check size={16} /> {t("Copied!", arData.contact.copied)}
                    </>
                  ) : (
                    <>
                      <Copy size={16} /> {t("Copy email", arData.contact.copyEmail)}
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="contact-details">
              {profile.email && (
                <a href={`mailto:${profile.email}`}>
                  <Mail size={16} /> {profile.email}
                </a>
              )}
              {profile.phone && (
                <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} dir="ltr">
                  <Phone size={16} /> {profile.phone}
                </a>
              )}
              {profile.location && (
                <span>
                  <MapPin size={16} />
                  {isAr ? arData.profile.location : profile.location}
                </span>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <BrandLogo
          labelText={t("Gala Aldossary", arData.brandName)}
          ariaLabel={t("Gala Aldossary home", arData.brandAria)}
        />
        <p>
          {isAr
            ? `${arData.footerText} ${new Date().getFullYear()} ${arData.brandName}`
            : `Designed & built with care · © ${new Date().getFullYear()} Gala Aldossary`}
        </p>
        <a href="#home" className="back-top">
          {t("Back to top ↑", arData.backTop)}
        </a>
      </footer>

      {activeProject && activeLocalizedProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={handleCloseProject}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              aria-label={
                isAr ? arData.modal.closeAria : "Close project details"
              }
              autoFocus
              onClick={handleCloseProject}
            >
              <X size={20} />
            </button>
            <span className="modal-kicker">{activeLocalizedProject.type}</span>
            <h2 id="modal-title">{activeLocalizedProject.name}</h2>
            <p className="project-category">
              {activeLocalizedProject.category}
            </p>
            <p>{activeLocalizedProject.description}</p>

            {activeMedia.liveUrl && (
              <div className="modal-live-link-wrap">
                <a
                  href={activeMedia.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary modal-live-link"
                >
                  {isAr ? arData.modal.visitLive : "Visit live app"}{" "}
                  <ExternalLink size={15} />
                </a>
              </div>
            )}

            {activeMedia.gallery.length > 0 && (
              <>
                <h3>{isAr ? arData.modal.gallery : "Gallery"}</h3>
                <div
                  className={`modal-gallery ${
                    activeMedia.presetKey ? `gallery-${activeMedia.presetKey}` : ""
                  }`}
                >
                  {activeMedia.gallery.map((item, idx) => (
                    <figure
                      className="modal-gallery-item"
                      key={item.src || idx}
                    >
                      <button
                        type="button"
                        className="gallery-zoom-btn"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`${
                          isAr ? arData.modal.previewAria : "Preview"
                        } ${
                          item.caption ||
                          `${activeLocalizedProject.name} ${
                            isAr ? arData.modal.screenshotAlt : "image"
                          } ${idx + 1}`
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={
                            item.caption ||
                            `${activeLocalizedProject.name} ${
                              isAr
                                ? arData.modal.screenshotAlt
                                : "screenshot"
                            } ${idx + 1}`
                          }
                          loading="lazy"
                        />
                      </button>
                      {item.caption && <figcaption>{item.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </>
            )}

            <h3>{isAr ? arData.modal.highlights : "Highlights"}</h3>
            <ul>
              {activeLocalizedProject.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <h3>{isAr ? arData.modal.technologies : "Technologies"}</h3>
            <div className="project-tags">
              {activeProject.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            {activeProject.status && (
              <span
                className={`status modal-status ${
                  activeProject.status?.toLowerCase() === "in progress"
                    ? "status-progress"
                    : "status-complete"
                }`}
              >
                {getLocalizedStatus(activeProject.status)}
              </span>
            )}
          </section>
        </div>
      )}

      {activeCertificate && activeLocalizedCert && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={handleCloseCertificate}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              aria-label={
                isAr ? "إغلاق تفاصيل الشهادة" : "Close certificate details"
              }
              autoFocus
              onClick={handleCloseCertificate}
            >
              <X size={20} />
            </button>

            <span className="modal-kicker">{activeLocalizedCert.period}</span>
            <h2 id="cert-modal-title">{activeLocalizedCert.name}</h2>
            <p className="project-category">
              {activeLocalizedCert.issuer} · {activeLocalizedCert.context}
            </p>
            <p>{activeLocalizedCert.description}</p>

            <div className="cert-modal-media">
              {activeCertificate.image ? (
                <img
                  src={activeCertificate.image}
                  alt={activeLocalizedCert.name}
                  className="cert-modal-img"
                />
              ) : (
                <div className="cert-modal-placeholder">
                  <Award size={28} />
                  <span>
                    {isAr
                      ? arData.certificatePendingImage
                      : "Certificate image will be added here soon."}
                  </span>
                </div>
              )}
            </div>

            <h3>{isAr ? "أبرز النقاط" : "Key Details"}</h3>
            <ul>
              {activeLocalizedCert.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {activeCertificate.credentialUrl && (
              <div className="modal-live-link-wrap">
                <a
                  href={activeCertificate.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary modal-live-link"
                >
                  {isAr ? "التحقق من الشهادة" : "Verify credential"}{" "}
                  <ExternalLink size={15} />
                </a>
              </div>
            )}
          </section>
        </div>
      )}

      {activeLightboxItem && activeMedia.gallery.length > 0 && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={
            isAr
              ? arData.lightbox.dialogAria
              : "Enlarged image preview"
          }
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="lightbox-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label={
                isAr ? arData.lightbox.closeAria : "Close enlarged image"
              }
              onClick={() => setLightboxIndex(null)}
            >
              <X size={20} />
            </button>

            {activeMedia.gallery.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-nav prev"
                  aria-label={
                    isAr ? arData.lightbox.prevAria : "Previous image"
                  }
                  onClick={() =>
                    setLightboxIndex(
                      (prev) =>
                        (prev - 1 + activeMedia.gallery.length) %
                        activeMedia.gallery.length
                    )
                  }
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav next"
                  aria-label={
                    isAr ? arData.lightbox.nextAria : "Next image"
                  }
                  onClick={() =>
                    setLightboxIndex(
                      (prev) => (prev + 1) % activeMedia.gallery.length
                    )
                  }
                >
                  <ArrowRight size={18} />
                </button>
              </>
            )}

            <img
              src={activeLightboxItem.src}
              alt={
                activeLightboxItem.caption ||
                (isAr ? arData.lightbox.fallbackAlt : "Preview image")
              }
              className="lightbox-img"
            />
            {activeLightboxItem.caption && (
              <p className="lightbox-caption">{activeLightboxItem.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;