"use client";

import { useCallback, useEffect, useState } from 'react';
import ProjectCard from './ProjectCard';
import { APPS } from '@/data/apps';
import styles from './FeaturedProjects.module.css';

export type Project = {
  title: string;
  description: string;
  tags: string[];
  /** One line for the card. Full `description` is shown in the details view. */
  summary?: string;
  /** Three short points for the card. Full `features` are shown in the details view. */
  highlights?: string[];
  /** Headline number for the card, e.g. "40K+ downloads". */
  metric?: string;
  features?: string[];
  liveLink?: string;
  playStoreLink?: string;
  appStoreLink?: string;
  githubLink?: string;
  image?: string;
  previewImages?: { title: string; src: string }[];
};

const featuredProjects: Project[] = [
  {
    title: "GitHub Organization & Activity Tracker",
    summary: "Engineering analytics dashboard tracking commits, PRs and code reviews across an organization.",
    highlights: ["Live activity across all branches, PRs and reviews", "1-click GitHub PAT auth and GitHub App webhooks", "Filters by date, developer, repo, branch and type"],
    description: "Enterprise-grade full-stack analytics dashboard that tracks commits across all branches, pull request lifecycles, code reviews, diffs, and developer velocity in real time.",
    tags: ["React", "Node.js", "Express", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Octokit"],
    features: [
      "Built a real-time developer activity dashboard tracking commits (all branches), PR creation/merge events, and code reviews",
      "Implemented 1-click GitHub PAT authentication and Enterprise GitHub App webhook integration",
      "Designed a high-performance dark-theme UI with interactive multi-axis velocity timeline charts (Recharts)",
      "Architected dual storage engine (PostgreSQL + Prisma ORM) with local fallback and zero-downtime static demo mode (/static)",
      "Added advanced multi-filter system (date range, developer, repository, branch, activity type)"
    ],
    previewImages: [
      { title: "Overview", src: "/previews/overview-tab.png" },
      { title: "Employees", src: "/previews/employees-tab.png" },
      { title: "Repositories", src: "/previews/repositories-tab.png" },
      { title: "Activity Feed", src: "/previews/activity-tab.png" },
    ]
  },
  {
    title: "DiscountBuddy (Client Project)",
    summary: "Deals app for discovering offers, redeeming them by QR and booking restaurant tables.",
    highlights: ["Flutter app on a Django REST + PostgreSQL backend", "Auth, push notifications and Firebase analytics", "AWS deployment and production support"],
    description: "A smart deals and savings app that helps users discover the best discounts, coupons, and offers from multiple brands and stores in one place.",
    tags: ["Flutter", "Django REST Framework", "PostgreSQL", "AWS", "REST APIs", "App Deployment"],
    features: [
      "Developed a cross-platform mobile application using Flutter with Django REST Framework backend",
      "Contributed to backend development in Django, including API integration and data management",
      "Designed a clean and user-friendly UI for a smooth browsing experience",
      "Implemented user authentication, push notifications, and performance optimizations",
      "Integrated Firebase for push notifications and analytics on both backend and app side",
      "Contributed to AWS deployment, server hosting, and production environment management"
    ],
    playStoreLink: APPS.discountBuddy.playStore,
    appStoreLink: APPS.discountBuddy.appStore,
  },
  {
    title: "Biometric Unlock",
    summary: "Mobile app that signs you in with your face or fingerprint, backed by a Django API.",
    highlights: [
      "Face match with a blink check against spoofing",
      "Fingerprint login signed by a hardware-backed key",
      "Secure sessions with phone-lock to reopen the app"
    ],
    metric: "22 automated backend tests",
    description: "Biometric Authentication System. A Flutter app and Django REST backend for passwordless sign-in using face recognition and fingerprint unlock, built the way banking apps handle device biometrics.",
    tags: [
      "Flutter",
      "Dart",
      "Django",
      "Django REST Framework",
      "Python",
      "Face Recognition",
      "Google ML Kit",
      "Cryptography"
    ],
    features: [
      "Built face sign-in that turns photos into 128-point face encodings and matches against several saved angles, so other people's faces are rejected.",
      "Added an on-device blink check with Google ML Kit that runs in a few seconds and blocks printed photos, with no long gesture sequence.",
      "Implemented fingerprint login the way banking apps do: the phone's secure hardware creates a key pair, signs a single-use server challenge after a fingerprint scan, and the server verifies the signature.",
      "Invalidated fingerprint keys automatically when fingerprints on the phone change, so a newly added finger can't unlock the account.",
      "Kept users signed in with signed 30-day session tokens in secure storage, re-locking the app with the phone's fingerprint or PIN after a minute in the background.",
      "Designed a clean, warm UI with light and dark themes, a home screen, sign-in history, and settings to update your face or turn fingerprint on and off.",
      "Covered the face, fingerprint and session flows with 22 Django tests and added Flutter widget tests for the login screen."
    ],
    githubLink: "https://github.com/priyanshu230704/Biometric-Unlock",
  },
  {
    title: "ChitChat (Personal Project)",
    summary: "Real-time chat app with secure login and a clean, minimal interface.",
    highlights: ["Live messaging over WebSockets (Django Channels)", "JWT authentication and session handling", "REST APIs for users and conversations"],
    description: "A real-time chat application designed for seamless and secure communication with a clean, minimal user experience.",
    tags: ["Flutter", "Django", "Django Channels", "JWT Authentication", "WebSockets", "REST APIs"],
    features: [
      "Developed a cross-platform mobile chat application using Flutter with a Django backend",
      "Implemented real-time messaging using WebSocket connections (Django Channels)",
      "Built JWT-based authentication for secure user access and session handling",
      "Designed and managed socket connection lifecycle, including connection handling and message broadcasting",
      "Created a simple, intuitive, and responsive UI focused on casual conversations",
      "Developed REST APIs for user management and chat-related operations"
    ]
  },
  {
    title: "InvoiceGen (Real-World Problem Solution)",
    summary: "Invoice generator that replaced manual Canva invoices for a small business.",
    highlights: ["Reusable templates with pre-filled company details", "One-click PDF generation and instant sharing", "Built for non-technical owners — minimal input"],
    metric: "Minutes → seconds per invoice",
    description: "A custom invoice generation system built to solve inefficiencies in manual invoice creation for small businesses.",
    tags: ["Flutter", "PDF Generation"],
    features: [
      "Identified a real-world problem where business owners repeatedly created invoices manually using tools like Canva, leading to time loss and inconsistency",
      "Designed a reusable invoice template system with pre-filled company details and dynamic input fields",
      "Enabled one-click PDF generation and instant sharing functionality for faster client communication",
      "Automated repetitive workflow, reducing invoice creation time from minutes to seconds",
      "Built a clean and user-friendly interface requiring minimal user input"
    ]
  },
  {
    title: "16Share – P2P Offline File Transfer App",
    summary: "Offline peer-to-peer file sharing over local Wi-Fi — no internet needed.",
    highlights: ["Auto device discovery over UDP, QR pairing", "TCP engine streaming large files in 64 KB chunks", "Native Kotlin via Platform Channels"],
    description: "High-speed peer-to-peer file sharing application enabling direct device-to-device transfer over local WiFi without internet.",
    tags: ["Flutter", "Kotlin", "TCP/UDP Sockets", "Android SDK", "Platform Channels"],
    features: [
      "Built a cross-platform Flutter app with native Kotlin integration using Platform Channels for performance-critical operations",
      "Implemented local device discovery using UDP broadcast over LAN (zero manual setup)",
      "Developed a TCP-based file transfer engine handling large files in 64KB chunks for efficient streaming",
      "Integrated QR-based connection flow for instant peer pairing without manual IP entry",
      "Enabled sharing of installed Android apps by extracting APKs via PackageManager",
      "Built real-time transfer analytics (progress, speed) using native callbacks"
    ],
    githubLink: "https://github.com/priyansuchavda/16share"
  }
];

const companyProjects: Project[] = [
  {
    title: "16Score",
    summary: "Esports companion app with live match scores, player stats and tournament brackets.",
    highlights: ["Live scores and match updates over WebSockets", "Brackets, points tables and match scheduling", "Team and player analytics with history"],
    description: "Esports Live Score & Statistics Platform. A real-time esports companion app that delivers live match updates, player statistics, and performance insights.",
    tags: [
      "Flutter",
      "Dart",
      "REST APIs",
      "Firebase",
      "Push Notifications",
      "Analytics",
      "App Deployment"
    ],
    features: [
      "Built a tournament management system with bracket rendering, points table calculations, and match scheduling.",
      "Implemented real-time live scores and match updates using WebSocket technology.",
      "Developed analytics dashboards with performance graphs and historical statistics for teams and players.",
      "Integrated a news section with RSS feed synchronization, deep-linking, and a smooth swipe-based user interface.",
      "Redesigned the application with a modern premium UI, custom animations, and improved typography.",
      "Optimized app performance and navigation using GetX state management with efficient local caching."
    ],
    playStoreLink: APPS.sixteenScore.playStore,
    appStoreLink: APPS.sixteenScore.appStore,
  },
  {
    title: "16Arena",
    summary: "Esports tournament platform with matches, leaderboards, chat and an in-app shop.",
    highlights: ["Brackets, scheduling and live leaderboards", "Real-time chat and online status", "In-app shop with Razorpay, wallet and offerwalls"],
    metric: "40K+ downloads",
    description: "Tournament Management System. A complete tournament platform for managing matches, leaderboards, and player participation.",
    tags: [
      "Flutter",
      "Dart",
      "REST APIs",
      "Firebase",
      "Push Notifications",
      "Analytics",
      "App Deployment"
    ],
    features: [
      "Built a tournament management system with bracket generation, match scheduling, and leaderboard updates.",
      "Implemented real-time online status and chat synchronization using WebSocket technology.",
      "Integrated HTML5 games inside the app using WebView with session handling and score submission.",
      "Built an in-app shop experience with product catalog, cart, and Razorpay payment integration for gift cards and vouchers.",
      "Redesigned the app UI with a modern and responsive layout for better user experience.",
      "Improved app performance and navigation using GetX state management.",
      "Integrated monetization features such as offerwalls and wallet balance management."
    ],
    playStoreLink: APPS.sixteenArena.playStore,
    appStoreLink: APPS.sixteenArena.appStore,
  },
  {
    title: "16Arena Shop",
    summary: "E-commerce storefront for gift cards and vouchers in the 16Arena ecosystem.",
    highlights: ["Razorpay checkout, cart and buy-now flows", "Orders, invoices and gift-card redemption", "OTP auth, CSRF protection and ISR caching"],
    metric: "138 Playwright E2E tests",
    description: "E-commerce platform for gift cards, vouchers, and product checkout within the 16Arena ecosystem.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Razorpay",
      "Zustand",
      "Tailwind CSS",
      "Playwright"
    ],
    features: [
      "Built a production e-commerce storefront with real-time product catalogs, category browsing, and live inventory updates.",
      "Implemented end-to-end checkout with Razorpay payments, quote preview, multi-item cart, and buy-now flows.",
      "Developed order, invoice, and transaction management with downloadable invoices and gift card redemption.",
      "Architected a feature-driven Next.js app with secure auth (OTP + session), CSRF protection, and HttpOnly token handling.",
      "Optimized performance with ISR caching, image optimization, and SEO improvements for high-traffic shop pages.",
      "Covered critical purchase flows with Vitest unit tests and 138 Playwright E2E tests for reliable releases."
    ],
    liveLink: "https://shop.16arena.com"
  }
];

/** Flagship work shown on the home page (client, personal, company). */
export const homePreviewProjects: Project[] = [
  featuredProjects[1],
  featuredProjects[0],
  companyProjects[1], // 16Arena — 40K+ downloads
];

const AUTO_SCROLL_MS = 5000;
const CAROUSEL_GAP = 24;

const ChevronIcon = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg
    className={styles.scrollIcon}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {direction === 'left' ? (
      <path d="M15 18l-6-6 6-6" />
    ) : (
      <path d="M9 18l6-6-6-6" />
    )}
  </svg>
);

function getCardsPerView(width: number) {
  if (width <= 768) return 1;
  if (width <= 1200) return 2;
  return 3;
}

const ProjectsSection = ({ eyebrow, title, subtitle, projects }: { eyebrow: string; title: string; subtitle: string; projects: Project[] }) => {
  const [rawIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  const maxIndex = Math.max(0, projects.length - cardsPerView);
  // Clamp at render time so a resize (fewer slides) never leaves us past the end.
  const currentIndex = Math.min(rawIndex, maxIndex);
  const canScroll = maxIndex > 0;

  useEffect(() => {
    const updateCardsPerView = () => setCardsPerView(getCardsPerView(window.innerWidth));
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => {
      const shown = Math.min(prev, maxIndex);
      return shown <= 0 ? maxIndex : shown - 1;
    });
  }, [maxIndex]);

  useEffect(() => {
    if (!canScroll || isPaused || cardsPerView === 1) return;

    const interval = setInterval(goNext, AUTO_SCROLL_MS);
    return () => clearInterval(interval);
  }, [canScroll, isPaused, cardsPerView, goNext]);

  const visibleCount = Math.min(cardsPerView, projects.length);
  const cardBasis = `calc((100% - ${(visibleCount - 1) * CAROUSEL_GAP}px) / ${visibleCount})`;
  const slideStep = `calc((100% - ${(cardsPerView - 1) * CAROUSEL_GAP}px) / ${cardsPerView} + ${CAROUSEL_GAP}px)`;
  const slideOffset = `calc(${currentIndex} * ${slideStep})`;

  return (
    <div className={styles.sectionWrapper}>
      <div className={styles.sectionHeader}>
        <p className={styles.sectionEyebrow}>{eyebrow}</p>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <p className={styles.sectionSubtitle}>{subtitle}</p>
      </div>

      <div
        className={styles.carousel}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {canScroll && cardsPerView > 1 && (
          <button
            type="button"
            className={`${styles.scrollBtn} ${styles.scrollBtnLeft}`}
            onClick={goPrev}
            aria-label="Previous projects"
          >
            <ChevronIcon direction="left" />
          </button>
        )}

        <div className={styles.viewport}>
          <div
            className={styles.track}
            style={{
              transform: cardsPerView === 1 ? 'none' : `translateX(calc(-1 * ${slideOffset}))`,
              ['--cards-per-view' as string]: String(cardsPerView),
            }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className={styles.cardSlide}
                style={{ flexBasis: cardBasis }}
              >
                <ProjectCard {...project} compact={cardsPerView > 1} />
              </div>
            ))}
          </div>
        </div>

        {canScroll && cardsPerView > 1 && (
          <button
            type="button"
            className={`${styles.scrollBtn} ${styles.scrollBtnRight}`}
            onClick={goNext}
            aria-label="Next projects"
          >
            <ChevronIcon direction="right" />
          </button>
        )}
      </div>

      {canScroll && cardsPerView > 1 && (
        <div className={styles.dots}>
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.dot} ${i === currentIndex ? styles.dotActive : ''}`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const FeaturedProjects = () => {
  return (
    <section id="projects" className={styles.projects}>
      <h1 className="sr-only">Projects by Priyanshu Chavda</h1>
      <ProjectsSection
        eyebrow="Client & independent work"
        title="Featured Projects"
        subtitle="Products I built end to end — from the first screen to production."
        projects={featuredProjects}
      />

      <ProjectsSection
        eyebrow="Shipped at 16Arena Labs"
        title="Company Projects"
        subtitle="Live esports apps and storefronts I build and maintain with the team."
        projects={companyProjects}
      />
    </section>
  );
};

export default FeaturedProjects;
