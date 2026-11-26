"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import {
  Building2,
  Search,
  Star,
  ExternalLink,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Code2,
  Cpu,
  Palette,
  Cloud,
  TrendingUp,
  Wrench,
  CheckCircle2,
  Menu,
  X,
  Eye,
  Briefcase,
  BadgePercent,
  BookOpen,
  ArrowUpRight,
  Award,
  Share2,
  Heart,
  Sparkles,
  MessageSquare,
  Check,
  ArrowLeft,
  ArrowDown,
  RotateCw,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  UserPlus,
  FileText
} from "lucide-react";

/* =========================================================================
   CLEAN & ESSENTIAL DATA (7-STAGE CONNECTED GROWTH LIFECYCLE)
========================================================================= */

const CATEGORIES = [
  {
    id: "resources",
    name: "Resources",
    stage: "01",
    phase: "Research & Benchmarks",
    icon: BookOpen,
    count: "1,500+ guides",
    shortCount: "1.5k guides",
    rating: "4.9",
    tags: ["Procurement Whitepapers", "Vendor Scoring", "Market Data"],
    tagline: "Intelligence & Vendor Scoring",
    summary: "Industry benchmarks, vendor scoring methodologies, procurement whitepapers, and verified market research.",
  },
  {
    id: "design",
    name: "Design",
    stage: "02",
    phase: "Ideation & UX/UI",
    icon: Palette,
    count: "9,100+ firms",
    shortCount: "9.1k firms",
    rating: "4.9",
    tags: ["UI/UX Systems", "Product Prototyping", "Brand Identity"],
    tagline: "Brand Identity & Product Design",
    summary: "User research, wireframing, UX/UI design systems, rapid interactive prototyping, and brand systems.",
  },
  {
    id: "development",
    name: "Development",
    stage: "03",
    phase: "Engineering & Build",
    icon: Code2,
    count: "14,800+ firms",
    shortCount: "14.8k firms",
    rating: "4.9",
    tags: ["Full-Stack Web", "Mobile Apps", "Custom Software"],
    tagline: "Full-Stack Web & Software",
    summary: "Full-stack web applications, mobile platforms, enterprise APIs, architecture, and custom software.",
  },
  {
    id: "it-services",
    name: "IT Services",
    stage: "04",
    phase: "Cloud & Infrastructure",
    icon: Cpu,
    count: "8,400+ firms",
    shortCount: "8.4k firms",
    rating: "4.8",
    tags: ["DevOps Automation", "Cybersecurity", "Cloud Hosting"],
    tagline: "DevOps & Cloud Security",
    summary: "Cloud architecture, DevOps automation, cybersecurity audits, managed hosting, and database reliability.",
  },
  {
    id: "marketing",
    name: "Marketing",
    stage: "05",
    phase: "Growth & Visibility",
    icon: TrendingUp,
    count: "13,600+ firms",
    shortCount: "13.6k firms",
    rating: "4.9",
    tags: ["Technical SEO", "B2B Demand Gen", "Performance PPC"],
    tagline: "SEO & Lead Acquisition",
    summary: "Search engine optimization (SEO), performance marketing, B2B lead generation, and viral campaigns.",
  },
  {
    id: "business-services",
    name: "Business Services",
    stage: "06",
    phase: "Operations & Scale",
    icon: Briefcase,
    count: "7,200+ firms",
    shortCount: "7.2k firms",
    rating: "4.9",
    tags: ["Management Advisory", "Corporate Legal", "Analytics"],
    tagline: "Management & Legal Advisory",
    summary: "Management consulting, business analytics, legal advisory, financial structuring, and executive staffing.",
  },
  {
    id: "pricing-packages",
    name: "Pricing & Packages",
    stage: "07",
    phase: "Fixed Scope & Retainers",
    icon: BadgePercent,
    count: "2,800+ packages",
    shortCount: "2.8k packages",
    rating: "5.0",
    tags: ["Fixed-Price Sprints", "Monthly Retainers", "Turnkey MVPs"],
    tagline: "Turnkey Fixed Deliverables",
    summary: "Pre-scoped deliverables, transparent monthly retainers, turnkey packages, and verified milestone pricing.",
  },
];

/* Pre-computed, fixed-precision SVG & layout geometry (Triangle-based 7-node layout) */
const LIFECYCLE_GEOMETRY = [
  { x2: 300, y2: 75, pctX: 50, pctY: 12.5 },
  { x2: 412.5, y2: 280, pctX: 68.75, pctY: 46.67 },
  { x2: 525, y2: 485, pctX: 87.5, pctY: 80.83 },
  { x2: 375, y2: 485, pctX: 62.5, pctY: 80.83 },
  { x2: 225, y2: 485, pctX: 37.5, pctY: 80.83 },
  { x2: 75, y2: 485, pctX: 12.5, pctY: 80.83 },
  { x2: 187.5, y2: 280, pctX: 31.25, pctY: 46.67 },
];

const LIFECYCLE_CHEVRONS = [
  { ax: 393.29, ay: 106.29, rot: 25.71 },
  { ax: 509.61, ay: 252.16, rot: 77.14 },
  { ax: 468.09, ay: 434.05, rot: 128.57 },
  { ax: 300, ay: 515, rot: 180 },
  { ax: 131.91, ay: 434.05, rot: 231.43 },
  { ax: 90.39, ay: 252.16, rot: 282.86 },
  { ax: 206.71, ay: 106.29, rot: 334.29 },
];

const COMPANIES = [
  {
    id: "nexus-digital",
    name: "Nexus Digital Systems",
    category: "Development",
    catKey: "development",
    rating: 4.9,
    reviews: 142,
    views: "18.4k views this mo",
    location: "San Francisco, CA",
    minProject: "$25,000+",
    rate: "$75 - $125 / hr",
    description: "Enterprise custom software development, cloud architecture, and end-to-end web applications.",
    tags: ["Custom Software", "Next.js", "Full-Stack Development"],
    verified: true,
  },
  {
    id: "vanguard-cloud",
    name: "Vanguard IT & Cloud Systems",
    category: "IT Services",
    catKey: "it-services",
    rating: 4.8,
    reviews: 114,
    views: "12.8k views this mo",
    location: "New York, NY",
    minProject: "$20,000+",
    rate: "$85 - $130 / hr",
    description: "Managed IT services, AWS & Azure cloud migrations, enterprise cybersecurity audits, and 24/7 reliability.",
    tags: ["Managed IT", "Cloud Infrastructure", "Cybersecurity"],
    verified: true,
  },
  {
    id: "kinetix-growth",
    name: "Kinetix Growth Agency",
    category: "Marketing",
    catKey: "marketing",
    rating: 4.9,
    reviews: 92,
    views: "14.5k views this mo",
    location: "Berlin, Germany",
    minProject: "$10,000+",
    rate: "$60 - $100 / hr",
    description: "Technical SEO, B2B paid search campaigns, conversion rate optimization, and high-growth lead generation.",
    tags: ["Technical SEO", "B2B PPC", "Demand Gen"],
    verified: true,
  },
  {
    id: "apex-studio",
    name: "Apex Studio Global",
    category: "Design",
    catKey: "design",
    rating: 4.9,
    reviews: 98,
    views: "16.2k views this mo",
    location: "London, UK",
    minProject: "$15,000+",
    rate: "$90 - $140 / hr",
    description: "Conversion-driven digital product design, user interface systems, UX research, and interactive prototyping.",
    tags: ["UI/UX Design", "Design Systems", "Product Strategy"],
    verified: true,
  },
  {
    id: "omnitrack-advisory",
    name: "OmniTrack Business Advisory",
    category: "Business Services",
    catKey: "business-services",
    rating: 4.9,
    reviews: 312,
    views: "31.2k views this mo",
    location: "Austin, TX / Remote",
    minProject: "$15,000+",
    rate: "$110 - $160 / hr",
    description: "B2B management consulting, workflow automation, operational scaling, and SaaS funnel intelligence.",
    tags: ["Business Operations", "Consulting", "Process Automation"],
    verified: true,
  },
  {
    id: "velocity-packages",
    name: "Velocity Sprint Packages",
    category: "Pricing & Packages",
    catKey: "pricing-packages",
    rating: 5.0,
    reviews: 86,
    views: "24.6k views this mo",
    location: "Global / Remote",
    minProject: "$4,900 / sprint",
    rate: "Fixed Price Guaranteed",
    description: "Guaranteed fixed-price delivery packages, 4-week rapid MVP development sprints, and transparent monthly retainers.",
    tags: ["Fixed-Scope", "MVP Sprints", "Transparent Retainers"],
    verified: true,
  },
  {
    id: "procurement-hub",
    name: "Visibility Benchmark & Resources",
    category: "Resources",
    catKey: "resources",
    rating: 4.9,
    reviews: 178,
    views: "21.9k views this mo",
    location: "San Francisco, CA",
    minProject: "Open Access",
    rate: "Free Industry Reports",
    description: "Curated 2026 tech hourly rate benchmarks, buyer evaluation checklists, RFQ templates, and market intelligence guides.",
    tags: ["Rate Guides", "Buyer Case Studies", "Market Intelligence"],
    verified: true,
  },
];

/* =========================================================================
   INTERACTIVE GROWTH STORY DATA (BEGINNER TO LEADER BADGE & SOCIAL SHARE)
========================================================================= */
const GROWTH_STORY_STEPS = [
  {
    step: "01",
    tag: "Register & List",
    shortTitle: "1. Register & List",
    title: "Beginner Company Registers & Gets Listed",
    desc: "A beginner company joins Pi Bi Visibility, creates their verified profile, and gets listed instantly across our high-traffic B2B Marketplace and Visibility directory.",
    bullets: [
      "Instant indexing in Category Marketplace",
      "Showcase verified services & portfolio",
      "Live profile discovery from Day 1"
    ],
    highlight: "Listed on Marketplace & Visibility Directory",
    color: "#1f6fb2",
    accentBg: "bg-blue-50 text-[#1f6fb2] border-blue-200/80",
  },
  {
    step: "02",
    tag: "Buyer Discovery",
    shortTitle: "2. Views & Inquiries",
    title: "Buyers View, Shortlist & Approach You",
    desc: "Active buyers and founders searching for top providers view the company profile, track real delivery capabilities, like & shortlist their services, and directly initiate project inquiries.",
    bullets: [
      "Real-time buyer view tracking",
      "Shortlists & direct client messages",
      "High-intent inbound project deals"
    ],
    highlight: "18.4k+ Monthly Views & Direct Client Inquiries",
    color: "#2ec4b6",
    accentBg: "bg-teal-50 text-teal-700 border-teal-200/80",
  },
  {
    step: "03",
    tag: "Recognition Award",
    shortTitle: "3. Earn Leader Badge",
    title: "Surging Views Unlock the Official Leader Badge",
    desc: "When profile discovery crosses high view thresholds with phone-verified 5-star client ratings, Pi Bi Visibility officially confers the exclusive Recognition Badge certifying the company as a proven industry leader.",
    bullets: [
      "Rank in the Top 5% most-viewed companies",
      "100% Phone-verified trust validation",
      "Official dynamic vector badge awarded"
    ],
    highlight: "Awarded Official Pi Bi Visibility Leader Badge",
    color: "#f59e0b",
    accentBg: "bg-amber-50 text-amber-700 border-amber-200/80",
  },
  {
    step: "04",
    tag: "Global Authority",
    shortTitle: "4. Share on Social Media",
    title: "Share Badge on Social Media as Most Trusted Company",
    desc: "The company proudly shares their verified badge across LinkedIn, Twitter/X, proposals, and their website footer — standing out as the most trusted and popular company in their industry to win enterprise deals effortlessly.",
    bullets: [
      "Share verified trust on LinkedIn & Twitter",
      "Embed live vector trust badge on website",
      "Win instant buyer confidence & close deals"
    ],
    highlight: "Broadcasted Globally as Most Trusted & Popular Leader",
    color: "#10b981",
    accentBg: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  },
];

export default function Home() {
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeLifecycleIndex, setActiveLifecycleIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  // Sync selectedCategory with activeLifecycleIndex
  useEffect(() => {
    if (selectedCategory !== "all") {
      const idx = CATEGORIES.findIndex((c) => c.id === selectedCategory);
      if (idx !== -1) setActiveLifecycleIndex(idx);
    }
  }, [selectedCategory]);

  // Auto-tour rotation through lifecycle stages
  useEffect(() => {
    if (!autoCycle) return;
    const interval = setInterval(() => {
      setActiveLifecycleIndex((prev) => (prev + 1) % CATEGORIES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [autoCycle]);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [activeStoryStep, setActiveStoryStep] = useState(0);
  const storyGridRef = useRef(null);
  const [storyCardsInView, setStoryCardsInView] = useState(false);
  const heroRef = useRef(null);
  const [heroInView, setHeroInView] = useState(false);
  const categoriesSectionRef = useRef(null);
  const [categoriesInView, setCategoriesInView] = useState(false);
  const badgeSectionRef = useRef(null);
  const [badgeInView, setBadgeInView] = useState(false);
  const cardsGridRef = useRef(null);
  const providerScrollRef = useRef(null);
  const [cardsInView, setCardsInView] = useState(false);
  const [activeProviderIndex, setActiveProviderIndex] = useState(0);
  const [providerHoverPaused, setProviderHoverPaused] = useState(false);
  const [activeBadgeStep, setActiveBadgeStep] = useState(0);
  const [badgeHoverPaused, setBadgeHoverPaused] = useState(false);
  const [revealedBadgeCount, setRevealedBadgeCount] = useState(0);

  // Reveal 5-Step Verification Medallions strictly ONE BY ONE when in view
  useEffect(() => {
    if (!badgeInView) {
      setRevealedBadgeCount(0);
      setActiveBadgeStep(0);
      return;
    }

    const timers = [0, 1, 2, 3, 4].map((idx) =>
      setTimeout(() => {
        setRevealedBadgeCount(idx + 1);
        setActiveBadgeStep(idx);
      }, 150 + idx * 480)
    );

    return () => timers.forEach(clearTimeout);
  }, [badgeInView]);

  // Continuous highlight loop after all 5 medallions have appeared one by one
  useEffect(() => {
    if (!badgeInView || revealedBadgeCount < 5 || badgeHoverPaused) return;
    const timer = setInterval(() => {
      setActiveBadgeStep((prev) => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(timer);
  }, [badgeInView, revealedBadgeCount, badgeHoverPaused]);

  // Scroll & Mount observer: Hero content slides up from bottom
  useEffect(() => {
    // requestAnimationFrame ensures smooth transition start synced with browser display refresh
    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setHeroInView(true);
      });
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      {
        threshold: 0.15,
      }
    );

    const el = heroRef.current;
    if (el) observer.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      if (el) observer.unobserve(el);
    };
  }, []);

  // Typewriter sequence: "Get Badge", then "Get Visible". When text completed => animate tick image!
  const [typedLine1, setTypedLine1] = useState("");
  const [typedLine2, setTypedLine2] = useState("");
  const [textCompleted, setTextCompleted] = useState(false);
  const [tickAnim, setTickAnim] = useState(false);

  useEffect(() => {
    if (!heroInView) {
      const tReset = setTimeout(() => {
        setTypedLine1("");
        setTypedLine2("");
        setTextCompleted(false);
        setTickAnim(false);
      }, 0);
      return () => clearTimeout(tReset);
    }

    const line1 = "Get Badge";
    const line2 = "Get Visible";
    let isMounted = true;
    const timeouts = [];

    // Start typing after initial hero entry
    const startDelay = 450;

    // Type Line 1: "Get Badge" letter by letter
    for (let i = 1; i <= line1.length; i++) {
      const t = setTimeout(() => {
        if (isMounted) setTypedLine1(line1.slice(0, i));
      }, startDelay + i * 65);
      timeouts.push(t);
    }

    const line1End = startDelay + line1.length * 65 + 140;

    // Type Line 2: "Get Visible" letter by letter
    for (let j = 1; j <= line2.length; j++) {
      const t = setTimeout(() => {
        if (isMounted) setTypedLine2(line2.slice(0, j));
      }, line1End + j * 65);
      timeouts.push(t);
    }

    const textEnd = line1End + line2.length * 65;

    // 1. Text is now fully completed!
    const tComp = setTimeout(() => {
      if (isMounted) setTextCompleted(true);
    }, textEnd);
    timeouts.push(tComp);

    // 2. AFTER the text is completed, the animated tick badge comes in!
    const tTick = setTimeout(() => {
      if (isMounted) setTickAnim(true);
    }, textEnd + 250);
    timeouts.push(tTick);

    return () => {
      isMounted = false;
      timeouts.forEach(clearTimeout);
    };
  }, [heroInView]);

  // Scroll observer: staggered reveal animation for Categories section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setCategoriesInView(true);
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const el = categoriesSectionRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  // Scroll observer: smooth reveal animation for Recognition Badge (content from left, badge from right)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setBadgeInView(entry.isIntersecting);
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const el = badgeSectionRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  // Scroll observer: smooth one-by-one waterfall entrance for company directory cards
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setCardsInView(entry.isIntersecting);
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const el = cardsGridRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  // Scroll observer: Card 1 shows first, then Cards 2, 3, 4 slide up smoothly from the bottom
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStoryCardsInView(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const el = storyGridRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  // Set dynamic year safely on client mount (avoids Next.js prerender evaluation error)
  useEffect(() => {
    const t = setTimeout(() => {
      setCurrentYear(new Date().getFullYear());
    }, 0);
    return () => clearTimeout(t);
  }, []);

  // Filtered companies based on search & category
  const filteredCompanies = useMemo(() => {
    return COMPANIES.filter((item) => {
      const matchCat = selectedCategory === "all" || item.catKey === selectedCategory;
      const matchSearch =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Auto-scroll Featured Providers cards one by one & sync with 3D globe
  useEffect(() => {
    if (providerHoverPaused || filteredCompanies.length <= 1) return;
    const timer = setInterval(() => {
      setActiveProviderIndex((prev) => {
        const next = (prev + 1) % filteredCompanies.length;
        if (providerScrollRef.current) {
          providerScrollRef.current.scrollTo({
            left: next * 281,
            behavior: "smooth",
          });
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [providerHoverPaused, filteredCompanies.length]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">

      {/* =========================================================================
         1. CLEAN NAVBAR
      ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 h-18 sm:h-20 flex items-center justify-between">

          {/* Logo: Pi Bi Visibility 3D Star & Verified Tick (56x56) */}
          <a href="#" className="flex items-center gap-3 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/pibi_icon.png"
              alt="Pi Bi Visibility Star & Verified Tick Logo"
              width={56}
              height={56}
              className="w-[56px] h-[56px] shrink-0 object-contain transition-transform group-hover:scale-110 drop-shadow-lg"
            />
            <span
              className="text-xl font-black tracking-tight bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #1f6fb2, #2ec4b6)" }}
            >
              Pi Bi Visibility
            </span>
          </a>

          {/* Clean Menu Bar with "Companies" prominent */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <button
              onClick={() => {
                setSelectedCategory("all");
                const el = document.getElementById("directory");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-[#1f6fb2] font-bold hover:text-[#15538a] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-[#1f6fb2]" />
              <span>Companies</span>
            </button>

            <a
              href="#categories"
              className="hover:text-slate-900 transition-colors"
            >
              Categories
            </a>

            <button
              onClick={() => {
                setSelectedCategory("business-services");
                const el = document.getElementById("directory");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Services
            </button>

            <a
              href="#why"
              className="hover:text-slate-900 transition-colors"
            >
              Why Us
            </a>
          </nav>

          {/* Action & Search Buttons in Menu Bar */}
          <div className="hidden md:flex items-center gap-2">
            {/* Search Icon in Menu Bar */}
            <button
              onClick={() => setSearchModalOpen(true)}
              className="p-2 text-slate-600 hover:text-[#1f6fb2] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer flex items-center justify-center"
              title="Search Directory"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setQuoteModalOpen(true)}
              className="bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] hover:brightness-105 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer shadow-xs ml-1"
            >
              Get Start
            </button>
          </div>

          {/* Mobile Right Controls: Search Icon + Hamburger */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={() => setSearchModalOpen(true)}
              className="p-2 text-slate-600 hover:text-[#1f6fb2] cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setSelectedCategory("all");
                const el = document.getElementById("directory");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="block w-full text-left font-bold text-[#1f6fb2] py-1"
            >
              Companies Directory
            </button>
            <a
              href="#categories"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-medium text-slate-700 py-1"
            >
              Categories
            </a>
            <a
              href="#why"
              onClick={() => setMobileMenuOpen(false)}
              className="block font-medium text-slate-700 py-1"
            >
              Why Visibility
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setQuoteModalOpen(true);
              }}
              className="w-full bg-[#1f6fb2] text-white font-semibold py-2 rounded-lg text-sm mt-2 cursor-pointer"
            >
              Get Listed
            </button>
          </div>
        )}
      </header>

      {/* =========================================================================
         2. HERO SECTION: FULL WIDTH & BALANCED PADDING
      ========================================================================= */}
      <section ref={heroRef} className="relative overflow-hidden bg-white text-slate-900 flex items-end pt-10 sm:pt-12 lg:pt-14 pb-0">

        {/* Full-width Container */}
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end w-full">

            {/* Left Column: Text & CTAs */}
            <div className="lg:col-span-6 text-left pb-10 sm:pb-12 lg:pb-14 self-start">
              <div
                style={{
                  transform: heroInView ? "translateY(0)" : "translateY(36px)",
                  opacity: heroInView ? 1 : 0,
                  filter: heroInView ? "blur(0px)" : "blur(6px)",
                  transition: "transform 1400ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1300ms cubic-bezier(0.22, 1, 0.36, 1), filter 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform, opacity, filter",
                  backfaceVisibility: "hidden",
                }}
                className="space-y-5 sm:space-y-6 max-w-xl"
              >
                <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-[3.25rem] font-black text-black tracking-tight leading-[1.16]">
                  <span className="block">See Who’s Viewing &</span>
                  <span className="block mt-1 sm:mt-1.5">
                    Discover{" "}
                    <span
                      className="bg-clip-text text-transparent"
                      style={{ backgroundImage: "linear-gradient(135deg, #1f6fb2, #2ec4b6)" }}
                    >
                      Top Companies
                    </span>
                  </span>
                </h1>

                <p className="text-slate-600 text-sm sm:text-base max-w-lg leading-relaxed">
                  Companies list their services to earn visibility. Buyers and founders track real profile views and verified reviews to identify and hire the best-performing market leaders.
                </p>

                <div className="pt-1 flex flex-wrap items-center justify-start gap-3">
                  <button
                    onClick={() => {
                      const el = document.getElementById("directory");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-[#176a9f] hover:bg-[#155d8b] text-white font-bold text-sm px-6 py-3 rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-lg shadow-[#176a9f]/20 active:scale-98"
                  >
                    <span>Explore Companies</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setQuoteModalOpen(true)}
                    className="bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm px-5 py-3 rounded-xl border border-slate-300 transition-colors shadow-xs"
                  >
                    Get Listed Free
                  </button>
                </div>
              </div>
            </div>

            {/* Visual Column: Podium Showcase with Sequenced Animation */}
            <div className="lg:col-span-6 w-full flex items-end justify-center self-end pt-2 lg:pt-0">
              <div
                style={{
                  transform: heroInView ? "scale(1)" : "scale(0.92)",
                  opacity: heroInView ? 1 : 0,
                  filter: heroInView ? "blur(0px)" : "blur(6px)",
                  transition: "transform 1400ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1300ms cubic-bezier(0.22, 1, 0.36, 1), filter 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform, opacity, filter",
                  backfaceVisibility: "hidden",
                }}
                className="relative w-full max-w-xl lg:max-w-[700px] flex items-end justify-center"
              >
                {/* Base Podium with 3 Buildings */}
                <img
                  src="/podium_base.png"
                  alt="Top Companies on Recognition Podium"
                  className="block w-full h-auto object-contain select-none pointer-events-none"
                />

                {/* 1. Center Podium Animated Typewriter Text: "Get Badge", then "Get Visible" */}
                <div
                  style={{
                    left: "50.2%",
                    top: "78.1%",
                    opacity: heroInView ? 1 : 0,
                    transform: heroInView
                      ? "translate(-50%, -50%) scale(1)"
                      : "translate(-50%, -42%) scale(0.85)",
                    transition:
                      "opacity 500ms ease-out 300ms, transform 500ms cubic-bezier(0.34, 1.4, 0.64, 1) 300ms",
                  }}
                  className="absolute text-center select-none pointer-events-none flex flex-col items-center justify-center w-[28%] max-w-[220px]"
                >
                  <div className="text-slate-950 font-black text-xs sm:text-sm md:text-base lg:text-xl leading-tight tracking-tight whitespace-nowrap min-h-[1.25em] flex items-center justify-center">
                    <span>{typedLine1}</span>
                    {!typedLine2 && typedLine1.length < 9 && (
                      <span className="inline-block w-0.5 sm:w-1 h-3 sm:h-4 md:h-5 bg-[#1f6fb2] ml-1 animate-pulse" />
                    )}
                  </div>
                  <div className="text-slate-950 font-black text-xs sm:text-sm md:text-base lg:text-xl leading-tight tracking-tight mt-0.5 sm:mt-1 whitespace-nowrap min-h-[1.25em] flex items-center justify-center">
                    <span>{typedLine2}</span>
                    {typedLine1.length >= 9 && !textCompleted && (
                      <span className="inline-block w-0.5 sm:w-1 h-3 sm:h-4 md:h-5 bg-[#1f6fb2] ml-1 animate-pulse" />
                    )}
                  </div>
                </div>

                {/* 2. Top-Right Green Tick Badge: Animates in ONLY AFTER text is completed */}
                <div
                  style={{
                    left: "80.5%",
                    top: "14%",
                    opacity: tickAnim ? 1 : 0,
                    transform: tickAnim
                      ? "translate(-50%, -50%) scale(1) rotate(0deg)"
                      : "translate(-50%, -50%) scale(0) rotate(-45deg)",
                    transition:
                      "opacity 400ms ease-out, transform 650ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                  className="absolute w-[14.5%] aspect-square select-none pointer-events-none"
                >
                  <img
                    src="/green_tick.png"
                    alt="Verified Leader Badge"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
         3. BROWSE BY CATEGORY: FULL WIDTH & COMPACT PADDING
      ========================================================================= */}
      <section
        id="categories"
        ref={categoriesSectionRef}
        style={{ backgroundImage: "linear-gradient(135deg, #134b7d 0%, #1f6fb2 52%, #1d86b8 100%)" }}
        className="py-12 sm:py-16 text-white border-b border-blue-900/20 relative overflow-hidden"
      >
        {/* Subtle Architectural Dot-Grid & Ambient Teal Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-25"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full pointer-events-none blur-3xl opacity-25"
          style={{ background: "radial-gradient(circle, #2ec4b6 0%, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-24 w-96 h-96 rounded-full pointer-events-none blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, #38bdf8 0%, transparent 70%)" }}
        />

        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">

          {/* Section Heading: Structured & Animated */}
          <div
            style={{
              opacity: categoriesInView ? 1 : 0,
              transform: categoriesInView ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 700ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="mb-9 sm:mb-11 text-center max-w-2xl mx-auto space-y-2.5"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Browse by <span className="text-teal-200">Categories</span>
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
              Explore verified providers structured across every stage of your business lifecycle.
            </p>
          </div>

          {/* 7 Structured Animated Cards: Row 1 (01–04), Row 2 (05–07) */}
          {(() => {
            const renderCategoryCard = (cat, idx) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveLifecycleIndex(idx);
                    setSelectedCategory(cat.id);
                    setAutoCycle(false);
                    const el = document.getElementById("directory");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    opacity: categoriesInView ? 1 : 0,
                    transform: categoriesInView ? "translateY(0) scale(1)" : "translateY(28px) scale(0.95)",
                    transition: `opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 85}ms, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 85}ms, box-shadow 300ms ease, border-color 300ms ease`,
                  }}
                  className={`relative w-full sm:w-[235px] md:w-[250px] text-left bg-white/98 rounded-xl rounded-br-2xl p-4 pt-5 min-h-[212px] flex flex-col justify-between text-slate-900 border border-white/80 shadow-[0_14px_30px_-8px_rgba(9,30,66,0.35)] hover:shadow-[0_24px_42px_-10px_rgba(9,30,66,0.52)] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 cursor-pointer group overflow-hidden will-change-transform ${
                    isSelected ? "ring-3 ring-[#2ec4b6] -translate-y-1.5 scale-[1.02]" : ""
                  }`}
                >
                  {/* Top Animated Accent Bar (Sweeps Full Width on Hover / Selected) */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 transition-all duration-500 origin-left ${
                      isSelected ? "scale-x-100" : "scale-x-[0.28] group-hover:scale-x-100"
                    }`}
                    style={{ backgroundImage: "linear-gradient(90deg, #1f6fb2, #2ec4b6)" }}
                  />

                  {/* Main Card Body */}
                  <div className="flex-1 flex flex-col">
                    {/* Stage Number & Icon Row */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-black px-2.5 py-0.5 rounded-md bg-blue-50/90 text-[#1f6fb2] border border-blue-200/80 tracking-wider group-hover:bg-[#1f6fb2] group-hover:text-white group-hover:border-[#1f6fb2] transition-colors duration-300">
                        <span>{cat.stage}</span>
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-50 to-teal-50/80 border border-blue-200/70 flex items-center justify-center text-[#1f6fb2] shadow-2xs transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:text-white group-hover:border-transparent group-hover:shadow-md group-hover:bg-gradient-to-br group-hover:from-[#1f6fb2] group-hover:to-[#2ec4b6]">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                    </div>

                    {/* Category Name */}
                    <h3 className="text-[15.5px] font-black text-slate-900 tracking-tight leading-snug mb-1.5 group-hover:text-[#15538a] transition-colors duration-200">
                      {cat.name}
                    </h3>

                    {/* Concise Description */}
                    <p className="text-[11.5px] text-slate-600 leading-relaxed line-clamp-3">
                      {cat.summary}
                    </p>
                  </div>

                  {/* Bottom Footer */}
                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#1f6fb2] pr-3">
                    <span className="opacity-75 group-hover:opacity-100 transition-opacity duration-200">
                      {isSelected ? "Selected" : "Explore"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5 text-[#2ec4b6]" />
                  </div>

                  {/* Subtle Corner Notch */}
                  <div
                    className="absolute bottom-0 right-0 w-5 h-5 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "linear-gradient(135deg, rgba(46,196,182,0.18) 0%, rgba(46,196,182,0.06) 50%, #15538a 50%, #2ec4b6 100%)",
                    }}
                  />
                </button>
              );
            };

            return (
              <div className="space-y-6 sm:space-y-7">
                {/* First Row: 1 to 4 */}
                <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
                  {CATEGORIES.slice(0, 4).map((cat, idx) => renderCategoryCard(cat, idx))}
                </div>

                {/* Second Row: 5 to 7 */}
                <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
                  {CATEGORIES.slice(4, 7).map((cat, idx) => renderCategoryCard(cat, idx + 4))}
                </div>
              </div>
            );
          })()}

        </div>
      </section>

      {/* =========================================================================
         OFFICIAL RECOGNITION BADGE SECTION (SCROLL ANIMATION: LEFT CONTENT FROM LEFT, BADGE FROM RIGHT)
      ========================================================================= */}
      <section
        ref={badgeSectionRef}
        id="recognition-badge"
        className="py-12 sm:py-16 bg-white border-y border-slate-200/80 relative overflow-hidden"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8 sm:space-y-10">

          {/* 1. Top Centered Summarized Heading */}
          <div
            style={{
              transform: badgeInView ? "translateY(0)" : "translateY(-24px)",
              opacity: badgeInView ? 1 : 0,
              transition: "transform 800ms cubic-bezier(0.16, 1, 0.3, 1), opacity 800ms ease-out",
            }}
            className="text-center max-w-3xl mx-auto will-change-transform"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Earn the{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #1f6fb2, #2ec4b6)" }}
              >
                Pi Bi Visibility
              </span>{" "}
              Leader Badge
            </h2>
          </div>

          {/* 2. Middle: Full-Width Centered Animated 5-Step Verification Medallions */}
          <div
            onMouseEnter={() => setBadgeHoverPaused(true)}
            onMouseLeave={() => setBadgeHoverPaused(false)}
            className="w-full max-w-6xl mx-auto relative py-6 sm:py-8"
          >
            {/* Animated Flowing Connecting Curve (Desktop) */}
            <svg
              viewBox="0 0 800 220"
              fill="none"
              style={{
                opacity: revealedBadgeCount > 0 ? 1 : 0,
                transition: "opacity 700ms ease-out",
              }}
              className="hidden md:block absolute inset-x-4 top-1/2 -translate-y-1/2 w-[calc(100%-2rem)] h-44 pointer-events-none z-0"
              preserveAspectRatio="none"
            >
                <defs>
                  <linearGradient id="badge-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1f6fb2" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#2ec4b6" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.65" />
                  </linearGradient>
                </defs>
                <path
                  d="M 75,65 Q 160,185 240,155 T 400,65 T 560,155 T 725,65"
                  stroke="url(#badge-flow-grad)"
                  strokeWidth="2.5"
                  strokeDasharray="8 8"
                  strokeLinecap="round"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="32"
                    to="0"
                    dur="1.6s"
                    repeatCount="indefinite"
                  />
                </path>
              </svg>

              {/* 5 Structured Professional Seals with Sequential Highlight & Float Animation */}
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-3 items-center justify-items-center">
                {[
                  {
                    step: "01",
                    title: "Registration",
                    stars: 1,
                    icon: UserPlus,
                    stagger: "md:-translate-y-5",
                    ribbon: "linear-gradient(135deg, #1f6fb2, #2ec4b6)",
                    iconBg: "from-[#1f6fb2] to-[#2ec4b6]",
                  },
                  {
                    step: "02",
                    title: "Profile Details",
                    stars: 2,
                    icon: FileText,
                    stagger: "md:translate-y-7",
                    ribbon: "linear-gradient(135deg, #15538a, #1f6fb2)",
                    iconBg: "from-[#15538a] to-[#1f6fb2]",
                  },
                  {
                    step: "03",
                    title: "Document View",
                    stars: 3,
                    icon: Eye,
                    stagger: "md:-translate-y-5",
                    ribbon: "linear-gradient(135deg, #1f6fb2, #2ec4b6)",
                    iconBg: "from-[#1f6fb2] to-[#2ec4b6]",
                  },
                  {
                    step: "04",
                    title: "Other Companies View",
                    stars: 4,
                    icon: Building2,
                    stagger: "md:translate-y-7",
                    ribbon: "linear-gradient(135deg, #15538a, #1f6fb2)",
                    iconBg: "from-[#15538a] to-[#1f6fb2]",
                  },
                  {
                    step: "05",
                    title: "Verified Badge",
                    stars: 5,
                    icon: ShieldCheck,
                    stagger: "md:-translate-y-5 col-span-2 sm:col-span-1",
                    ribbon: "linear-gradient(135deg, #1f6fb2, #10b981)",
                    iconBg: "from-[#1f6fb2] to-[#10b981]",
                  },
                ].map((item, idx) => {
                  const StepIcon = item.icon;
                  const isVisible = idx < revealedBadgeCount;
                  const isActive = isVisible && activeBadgeStep === idx;

                  return (
                    <div
                      key={item.step}
                      onMouseEnter={() => setActiveBadgeStep(idx)}
                      className={`relative flex flex-col items-center group cursor-pointer pb-5 ${item.stagger} transition-all duration-500 ease-out ${
                        isVisible
                          ? "opacity-100 scale-100 translate-y-0"
                          : "opacity-0 scale-50 translate-y-8 pointer-events-none"
                      }`}
                    >
                      {/* Gentle Continuous Floating Wrapper */}
                      <div
                        style={{ animationDelay: `${idx * 320}ms` }}
                        className="relative flex flex-col items-center animate-float-slow"
                      >
                        {/* Active Pulsing Halo Ring */}
                        {isActive && (
                          <span className="absolute top-0 w-[144px] h-[144px] sm:w-[152px] sm:h-[152px] rounded-full bg-[#2ec4b6]/20 animate-ping pointer-events-none" />
                        )}

                        {/* Ribbon Tail Behind Medallion */}
                        <div
                          className={`absolute -bottom-4 w-14 h-9 rounded-b-md shadow-md pointer-events-none transition-transform duration-300 ${
                            isActive ? "scale-110 brightness-110" : ""
                          }`}
                          style={{
                            backgroundImage: item.ribbon,
                            clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)",
                          }}
                        />

                        {/* Circular Professional Medallion (Compact Icon & Stars + Bigger Readable Title) */}
                        <div
                          className={`relative z-10 w-[144px] h-[144px] sm:w-[152px] sm:h-[152px] rounded-full bg-white border-2 transition-all duration-500 flex flex-col items-center justify-center px-3 text-center ${
                            isActive
                              ? "border-[#2ec4b6] ring-4 ring-[#2ec4b6]/30 shadow-[0_22px_40px_-8px_rgba(46,196,182,0.42)] -translate-y-2 scale-[1.07]"
                              : "border-[#1f6fb2]/25 ring-4 ring-blue-50/90 shadow-[0_14px_28px_-8px_rgba(31,111,178,0.22)] group-hover:shadow-[0_20px_36px_-8px_rgba(31,111,178,0.34)] group-hover:border-[#2ec4b6]/60 group-hover:-translate-y-2 group-hover:scale-[1.04]"
                          }`}
                        >
                          {/* Top Rating Stars (Compact) */}
                          <div className="flex items-center justify-center gap-0.5 mb-1.5">
                            {Array.from({ length: item.stars }).map((_, sIdx) => (
                              <Star
                                key={sIdx}
                                className={`w-3 h-3 text-amber-400 fill-amber-400 transition-transform duration-300 ${
                                  isActive ? "scale-115" : ""
                                }`}
                              />
                            ))}
                          </div>

                          {/* Crisp Vector Icon Emblem (Compact - Not Enlarged) */}
                          <div
                            className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${item.iconBg} text-white flex items-center justify-center shadow-sm mb-2 transition-transform duration-300 ${
                              isActive ? "scale-110 rotate-6" : "group-hover:scale-110 group-hover:rotate-3"
                            }`}
                          >
                            <StepIcon className="w-4.5 h-4.5" />
                          </div>

                          {/* Bigger, Bold, Clearly Visible Title */}
                          <span className="text-[13px] sm:text-sm font-black text-slate-900 leading-snug tracking-tight">
                            {item.title}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          {/* 3. Bottom Centered Description & Highlight Badges */}
          <div
            style={{
              transform: badgeInView ? "translateY(0)" : "translateY(20px)",
              opacity: badgeInView ? 1 : 0,
              transition: "transform 900ms cubic-bezier(0.16, 1, 0.3, 1) 160ms, opacity 900ms ease-out 160ms",
            }}
            className="text-center max-w-3xl mx-auto space-y-5 pt-2 will-change-transform"
          >
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Attract top verified buyer views and 5-star client feedback on Pi Bi Visibility to earn your official <strong>{currentYear} Recognition Badge</strong> and win instant buyer trust.
            </p>

            {/* Centered Qualification Highlights */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200/90 bg-slate-50/70 text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                <Eye className="w-4 h-4 text-[#1f6fb2]" />
                <span>Top Buyer Views</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200/90 bg-slate-50/70 text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Verified</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200/90 bg-slate-50/70 text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Trust Emblem</span>
              </div>
            </div>

            {/* Primary Blue CTA Button: Get Badge */}
            <div className="pt-2 flex justify-center">
              <button
                onClick={() => setQuoteModalOpen(true)}
                className="bg-[#176a9f] hover:bg-[#155d8b] text-white font-bold text-sm sm:text-base px-7 py-3 rounded-xl transition-all cursor-pointer inline-flex items-center gap-2 shadow-lg shadow-[#176a9f]/25 active:scale-98"
              >
                <span>Get Badge</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
         4. MAIN CONTENT: DIRECTORY LISTINGS (FULL WIDTH MULTI-COLUMN GRID)
      ========================================================================= */}
      <section id="directory" className="py-10 sm:py-14 bg-white text-slate-900 border-t border-slate-200/80">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">

          {/* Clean Executive Header */}
          <div className="space-y-2 mb-6">
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#1f6fb2]">
              GLOBAL PROVIDER DIRECTORY
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-black text-slate-900 tracking-tight">
              Most-Viewed Top Companies &amp; Tools
            </h2>

            <p className="text-xs sm:text-sm text-slate-600">
              Discover trusted expertise across global markets.
            </p>
          </div>

          {/* 3D Accordion-Folded Step Navigation Bar (01–08 Zigzag Ribbon) */}
          {(() => {
            const navTabs = [
              { id: "all", name: "All Companies" },
              ...CATEGORIES.map((c) => ({ id: c.id, name: c.name })),
            ];

            const panelShades = [
              "linear-gradient(135deg, #1b5e99 0%, #154d7f 100%)",
              "linear-gradient(135deg, #0d3b66 0%, #12487a 100%)",
              "linear-gradient(135deg, #1a66a3 0%, #15538a 100%)",
              "linear-gradient(135deg, #0d426e 0%, #114e80 100%)",
              "linear-gradient(135deg, #186b94 0%, #13577a 100%)",
              "linear-gradient(135deg, #0b485b 0%, #0e596e 100%)",
              "linear-gradient(135deg, #106f78 0%, #0d5c63 100%)",
              "linear-gradient(135deg, #084a49 0%, #0b5957 100%)",
            ];

            return (
              <div className="overflow-x-auto scrollbar-none py-2">
                <div
                  className="min-w-[880px] grid select-none"
                  style={{
                    gridTemplateColumns: `repeat(${navTabs.length}, minmax(0, 1fr))`,
                  }}
                >
                  {navTabs.map((tab, idx) => {
                    const isActive = tab.id === selectedCategory;
                    const isEven = idx % 2 === 0;

                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setSelectedCategory(tab.id);
                          setActiveProviderIndex(0);
                        }}
                        style={{
                          clipPath: isEven
                            ? "polygon(0 0, 100% 11%, 100% 100%, 0 89%)"
                            : "polygon(0 11%, 100% 0, 100% 89%, 0 100%)",
                          backgroundImage: isActive
                            ? "linear-gradient(135deg, #b8fff1 0%, #7ff5e3 100%)"
                            : panelShades[idx % panelShades.length],
                        }}
                        className={`relative h-[68px] px-2 flex items-center justify-center text-center cursor-pointer transition-all duration-300 group focus:outline-none ${
                          isActive
                            ? "text-slate-900 z-10"
                            : "text-white hover:brightness-115"
                        }`}
                      >
                        <span
                          className={`text-xs sm:text-[13px] tracking-tight whitespace-nowrap transition-transform duration-200 group-hover:-translate-y-0.5 ${
                            isActive ? "text-slate-900 font-extrabold" : "text-white font-semibold"
                          }`}
                        >
                          {tab.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Two-Column Global Network Globe (Left) + Featured Providers List (Right) */}
          <div
            ref={cardsGridRef}
            className={`pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start transition-all duration-700 ${
              cardsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Left Column: Interactive 3D Global Network Globe (No Box) */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 sm:py-4">
              {(() => {
                const activeCompany = filteredCompanies[activeProviderIndex] || filteredCompanies[0];
                const loc = (activeCompany?.location || "").toLowerCase();

                // Map real provider locations & categories to globe coordinates (x%, y%) + subtle globe tilt
                const getGeoTarget = () => {
                  if (loc.includes("san francisco") || loc.includes("seattle") || loc.includes("austin")) {
                    return { x: 24, y: 37, tilt: -5, region: "North America West" };
                  }
                  if (loc.includes("new york") || loc.includes("toronto") || loc.includes("boston")) {
                    return { x: 32, y: 35, tilt: -3, region: "North America East" };
                  }
                  if (loc.includes("london") || loc.includes("dublin")) {
                    return { x: 52, y: 26, tilt: 2, region: "United Kingdom" };
                  }
                  if (loc.includes("berlin") || loc.includes("amsterdam") || loc.includes("zurich") || loc.includes("paris")) {
                    return { x: 59, y: 29, tilt: 4, region: "Central Europe" };
                  }
                  if (loc.includes("singapore") || loc.includes("tokyo") || loc.includes("bangalore") || loc.includes("india") || loc.includes("dubai")) {
                    return { x: 76, y: 45, tilt: 7, region: "Asia-Pacific" };
                  }
                  if (loc.includes("sydney") || loc.includes("melbourne")) {
                    return { x: 79, y: 74, tilt: 8, region: "Oceania" };
                  }
                  if (loc.includes("brazil") || loc.includes("sao paulo")) {
                    return { x: 31, y: 65, tilt: -6, region: "South America" };
                  }
                  // Category-based fallback spread so clicking each category tab moves across countries
                  const catIndex = Math.max(0, CATEGORIES.findIndex((c) => c.id === selectedCategory));
                  const fallbackHubs = [
                    { x: 25, y: 36, tilt: -4, region: "United States" },
                    { x: 52, y: 26, tilt: 2, region: "United Kingdom" },
                    { x: 59, y: 29, tilt: 4, region: "Germany" },
                    { x: 76, y: 45, tilt: 6, region: "Singapore" },
                    { x: 31, y: 65, tilt: -5, region: "Brazil" },
                    { x: 55, y: 68, tilt: 3, region: "South Africa" },
                    { x: 79, y: 74, tilt: 7, region: "Australia" },
                  ];
                  return fallbackHubs[(catIndex + activeProviderIndex) % fallbackHubs.length];
                };

                const target = getGeoTarget();

                return (
                  <>
                    <div className="flex-1 flex flex-col items-center justify-center py-2">
                      {/* 3D Earth Globe Container with Smooth Category/Provider Rotation */}
                      <div className="relative w-full max-w-[290px] aspect-square flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/global_network_globe.png"
                          alt="Global Provider Network"
                          style={{
                            transform: `rotate(${target.tilt}deg) scale(1.02)`,
                            transition: "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                          className="w-full h-full object-contain rounded-full drop-shadow-[0_18px_28px_rgba(31,111,178,0.22)] select-none pointer-events-none will-change-transform"
                        />

                        {/* Animated Flight Arc & Active Country Beacon Overlay */}
                        <svg
                          viewBox="0 0 100 100"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          preserveAspectRatio="none"
                        >
                          <path
                            d={`M 59 29 Q ${(59 + target.x) / 2} ${Math.min(29, target.y) - 12} ${target.x} ${target.y}`}
                            fill="none"
                            stroke="#2ec4b6"
                            strokeWidth="0.9"
                            strokeDasharray="2.2 2.2"
                            style={{ transition: "all 700ms cubic-bezier(0.22, 1, 0.36, 1)" }}
                          />
                        </svg>

                        {/* Moving Glowing Active Country Pin */}
                        <div
                          style={{
                            left: `${target.x}%`,
                            top: `${target.y}%`,
                            transition: "left 700ms cubic-bezier(0.22, 1, 0.36, 1), top 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                        >
                          <span className="absolute -inset-3 rounded-full bg-[#2ec4b6]/45 animate-ping" />
                          <span className="relative flex w-4 h-4 rounded-full bg-[#1f6fb2] border-2 border-white shadow-[0_0_12px_rgba(46,196,182,0.9)] items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2ec4b6]" />
                          </span>
                        </div>
                      </div>

                      {/* Dynamic Location Pill Matching Reference Style */}
                      {activeCompany && (
                        <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#2ec4b6]/70 shadow-sm text-xs sm:text-sm font-bold text-[#15538a] transition-all duration-300">
                          <MapPin className="w-3.5 h-3.5 text-[#1f6fb2] shrink-0" />
                          <span>{activeCompany.location}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 flex items-center justify-between gap-2">
                      <span className="text-base sm:text-lg font-bold text-slate-800 tracking-tight">
                        Explore the global network
                      </span>
                      <span className="text-xs font-semibold text-[#1f6fb2]">
                        {filteredCompanies.length} {filteredCompanies.length === 1 ? "provider" : "providers"}
                      </span>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Right Column: Auto-Scrolling Featured Providers Cards (Single Unified Color) */}
            <div
              className="lg:col-span-6"
              onMouseEnter={() => setProviderHoverPaused(true)}
              onMouseLeave={() => setProviderHoverPaused(false)}
            >
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500 pb-3 border-b border-slate-200 flex items-center justify-between gap-3">
                <span>FEATURED PROVIDERS</span>
                <div className="flex items-center gap-2 normal-case tracking-normal">
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx = Math.max(0, activeProviderIndex - 1);
                      setActiveProviderIndex(prevIdx);
                      if (providerScrollRef.current) {
                        providerScrollRef.current.scrollTo({ left: prevIdx * 281, behavior: "smooth" });
                      }
                    }}
                    aria-label="Scroll previous provider"
                    className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-blue-50 hover:border-[#1f6fb2]/40 text-slate-700 hover:text-[#1f6fb2] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (activeProviderIndex + 1) % Math.max(1, filteredCompanies.length);
                      setActiveProviderIndex(nextIdx);
                      if (providerScrollRef.current) {
                        providerScrollRef.current.scrollTo({ left: nextIdx * 281, behavior: "smooth" });
                      }
                    }}
                    aria-label="Scroll next provider"
                    className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-blue-50 hover:border-[#1f6fb2]/40 text-slate-700 hover:text-[#1f6fb2] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {filteredCompanies.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <p className="text-slate-600 font-semibold text-sm">No companies found matching your filter.</p>
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchQuery("");
                    }}
                    className="text-xs font-bold text-[#1f6fb2] hover:underline cursor-pointer"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <>
                  <div
                    ref={providerScrollRef}
                    className="flex items-stretch gap-4 pt-5 pb-3 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none"
                  >
                    {filteredCompanies.map((item, index) => {
                      const num = String(index + 1).padStart(2, "0");
                      const isActive = activeProviderIndex === index;

                      return (
                        <button
                          key={`provider-card-${selectedCategory}-${item.id}-${index}`}
                          onMouseEnter={() => setActiveProviderIndex(index)}
                          onClick={() => setQuoteModalOpen(true)}
                          className={`relative overflow-hidden w-[250px] sm:w-[265px] shrink-0 snap-start text-left p-5 pt-6 rounded-xl border flex flex-col justify-between min-h-[225px] transition-all duration-200 cursor-pointer group bg-white ${
                            isActive
                              ? "ring-2 ring-[#1f6fb2]/35 border-[#1f6fb2]/65 shadow-lg shadow-[#1f6fb2]/15 -translate-y-0.5"
                              : "border-slate-200/90 shadow-xs hover:border-[#1f6fb2]/50 hover:shadow-md hover:-translate-y-0.5"
                          }`}
                        >
                          {/* Unified Sapphire Blue Top Bar */}
                          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#1f6fb2]" />

                          <div className="space-y-2.5 w-full">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border bg-blue-50 text-[#15538a] border-blue-200/80">
                                {num}
                              </span>
                              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                                Verified
                              </span>
                            </div>

                            <div>
                              <div className="text-base font-bold text-slate-900 group-hover:text-[#1f6fb2] transition-colors line-clamp-1">
                                {item.name}
                              </div>
                              <div className="text-xs text-slate-500 truncate mt-0.5">
                                {item.category} &middot; {item.location}
                              </div>
                              <p className="text-[11.5px] text-slate-600 line-clamp-2 mt-2 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="pt-3 mt-3 border-t border-slate-200/70 flex items-center justify-between gap-2 w-full">
                            <div className="text-xs font-bold flex items-center gap-1.5">
                              <span className="text-amber-500 font-bold">★ {item.rating}</span>
                              <span className="text-[11px] font-medium text-slate-400">({item.reviews})</span>
                            </div>
                            <ChevronRight className="w-4 h-4 shrink-0 text-[#1f6fb2] transition-transform duration-200 group-hover:translate-x-1" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step Indicator Dots */}
                  <div className="flex items-center justify-center gap-1.5 pt-2">
                    {filteredCompanies.map((item, idx) => (
                      <button
                        key={`dot-${item.id}-${idx}`}
                        type="button"
                        aria-label={`Select ${item.name}`}
                        onClick={() => {
                          setActiveProviderIndex(idx);
                          if (providerScrollRef.current) {
                            providerScrollRef.current.scrollTo({
                              left: idx * 281,
                              behavior: "smooth",
                            });
                          }
                        }}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          activeProviderIndex === idx
                            ? "w-6 bg-[#1f6fb2]"
                            : "w-1.5 bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
         5. ANIMATED STORYTELLING: TOTALLY CONNECTED CARDS WITH ANIMATED ARROWS
      ========================================================================= */}
      <section id="why" className="bg-white text-slate-900 border-t border-slate-200/90 py-10 sm:py-14 relative overflow-hidden">

        {/* Soft Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-blue-100/50 via-teal-100/40 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-[#1f6fb2] border border-blue-200/80 mb-3 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#1f6fb2]" />
              <span>Interactive Growth Journey</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.2]">
              How a Beginner Company Becomes a{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #1f6fb2, #2ec4b6)" }}
              >
                Market Leader
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Experience the full lifecycle: register your company, get discovered by enterprise buyers, earn the official recognition badge, and broadcast verified authority.
            </p>
          </div>

          {/* Connected Flow Cards Grid with Animated Arrows */}
          <div className="relative">

            {/* Desktop Horizontal Connecting Flow Line behind the cards */}
            <div className="hidden lg:block absolute top-[44%] left-[6%] right-[6%] h-[2px] bg-gradient-to-r from-[#1f6fb2]/25 via-[#2ec4b6]/70 to-[#1f6fb2]/25 z-0 pointer-events-none animate-beam-shimmer" />

            <div ref={storyGridRef} className="grid grid-cols-1 lg:grid-cols-4 gap-6 xl:gap-8 relative z-10">

              {/* ==================== CARD 1: REGISTER & LIST ==================== */}
              <div className="relative flex flex-col">
                <div
                  onClick={() => setActiveStoryStep(0)}
                  className={`bg-white rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between flex-1 relative overflow-hidden group cursor-pointer ${activeStoryStep === 0
                    ? "border-[#1f6fb2] ring-4 ring-[#1f6fb2]/15 shadow-[#1f6fb2]/15"
                    : "border-slate-200/90 hover:border-[#2ec4b6]/60"
                    }`}
                >
                  {/* Top Gradient Shimmer on Hover & Active */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] transition-opacity duration-300 ${activeStoryStep === 0 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                  />

                  <div className="space-y-4">
                    {/* Top Row: Step Badge & Category Tag */}
                    <div className="flex items-center justify-between">
                      {/* <span className="bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-xs">
                        Step 01
                      </span> */}
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1f6fb2] border border-blue-200/80">
                        Register & List
                      </span>
                    </div>

                    {/* Title & Narrative */}
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug group-hover:text-[#1f6fb2] transition-colors">
                        Beginner Company Registers & Gets Listed
                      </h3>
                      {/* <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                        A beginner company joins Pi Bi Visibility, creates their verified profile, and gets indexed instantly across high-traffic marketplace directories.
                      </p> */}
                    </div>

                    {/* Visual Simulation Preview Inside Card */}
                    <div className="bg-slate-50/90 rounded-xl border border-slate-200/90 p-3.5 space-y-2.5 text-left shadow-2xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-[#1f6fb2] text-white font-black text-xs flex items-center justify-center">
                            PI
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900">Acme Systems</div>
                            <div className="text-[9.5px] text-slate-500">Registered Agency</div>
                          </div>
                        </div>
                        <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                          <span>Live</span>
                        </span>
                      </div>

                      <div className="bg-white p-2 rounded-lg border border-slate-200 space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-slate-500">Directory Indexing:</span>
                          <span className="text-[#1f6fb2] font-bold">100% Active</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] h-full w-full animate-pulse" />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 text-[9.5px]">
                        <span className="px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-700 font-medium">Custom Software</span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-700 font-medium">Next.js</span>
                      </div>
                    </div>

                    {/* Milestones with Checkmarks */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Instant Category Indexing</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Showcase Verified Portfolio</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Day 1 Profile Discovery</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Highlight Pill */}
                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <span className="text-[11px] font-bold text-[#1f6fb2] flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#1f6fb2]" />
                      <span>Listed on Marketplace</span>
                    </span>
                  </div>
                </div>

                {/* Animated Arrow Connector 1 -> 2 (Desktop: points Right, Mobile: points Down) */}
                <div
                  className="hidden lg:flex absolute -right-4 xl:-right-5 top-[44%] -translate-y-1/2 z-20 items-center justify-center pointer-events-none transition-all duration-500 ease-out"
                  style={{
                    opacity: storyCardsInView ? 1 : 0,
                    transform: storyCardsInView ? "scale(1)" : "scale(0.5)",
                    transitionDelay: "180ms",
                  }}
                >
                  <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-white border-2 border-[#2ec4b6] shadow-lg shadow-[#1f6fb2]/20 flex items-center justify-center text-[#1f6fb2] animate-pulse-glow">
                    <ArrowRight className="w-4 h-4 text-[#1f6fb2] animate-arrow-right" />
                  </div>
                </div>
                <div
                  className="flex lg:hidden justify-center my-3 relative z-10 transition-all duration-500 ease-out"
                  style={{
                    opacity: storyCardsInView ? 1 : 0,
                    transform: storyCardsInView ? "scale(1)" : "scale(0.5)",
                    transitionDelay: "180ms",
                  }}
                >
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-[#2ec4b6] shadow-md shadow-[#1f6fb2]/20 flex items-center justify-center text-[#1f6fb2] animate-pulse-glow">
                    <ArrowDown className="w-4 h-4 text-[#1f6fb2] animate-arrow-down" />
                  </div>
                </div>
              </div>


              {/* ==================== CARD 2: BUYERS VIEW & APPROACH (Slides in from bottom) ==================== */}
              <div
                className="relative flex flex-col transition-all duration-700 ease-out"
                style={{
                  opacity: storyCardsInView ? 1 : 0,
                  transform: storyCardsInView ? "translateY(0)" : "translateY(60px)",
                  transitionDelay: "220ms",
                }}
              >
                <div
                  onClick={() => setActiveStoryStep(1)}
                  className={`bg-white rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between flex-1 relative overflow-hidden group cursor-pointer ${activeStoryStep === 1
                    ? "border-[#2ec4b6] ring-4 ring-[#2ec4b6]/15 shadow-[#2ec4b6]/15"
                    : "border-slate-200/90 hover:border-[#2ec4b6]/60"
                    }`}
                >
                  {/* Top Gradient Shimmer on Hover & Active */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] transition-opacity duration-300 ${activeStoryStep === 1 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                  />

                  <div className="space-y-4">
                    {/* Top Row: Step Badge & Category Tag */}
                    <div className="flex items-center justify-between">
                      {/* <span className="bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-xs">
                        Step 02
                      </span> */}
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/80">
                        Buyer Discovery
                      </span>
                    </div>

                    {/* Title & Narrative */}
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug group-hover:text-[#2ec4b6] transition-colors">
                        Buyers View, Like & Approach You
                      </h3>
                      {/* <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                        Active enterprise buyers view your profile, evaluate verified capabilities, like your offerings, and initiate direct project inquiries.
                      </p> */}
                    </div>

                    {/* Visual Simulation Preview Inside Card */}
                    <div className="bg-blue-50/50 rounded-xl border border-blue-200/70 p-3.5 space-y-2.5 text-left shadow-2xs">
                      {/* Metric Counter */}
                      <div className="text-center pb-1 border-b border-blue-100">
                        <div className="text-[10px] text-slate-500 font-semibold">Monthly Profile Views</div>
                        <div className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6]">
                          18,420+ Views
                        </div>
                        <div className="text-[9.5px] text-emerald-600 font-bold flex items-center justify-center gap-1">
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>+42% buyer surge</span>
                        </div>
                      </div>

                      {/* Direct Deal Message */}
                      <div className="bg-white p-2 rounded-lg border border-blue-100 space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-bold text-slate-800">
                          <span className="flex items-center gap-1 text-[#1f6fb2]">
                            <MessageSquare className="w-3 h-3" />
                            <span>Client Inquiry</span>
                          </span>
                          <span className="text-slate-400 font-normal">2m ago</span>
                        </div>
                        <p className="text-[10px] text-slate-600 leading-tight">
                          &ldquo;Saw your profile on Pi Bi. We want to hire you for a $50k cloud project.&rdquo;
                        </p>
                        <div className="flex items-center gap-2 pt-0.5 text-[9.5px]">
                          <span className="text-rose-600 font-bold flex items-center gap-0.5">
                            <Heart className="w-2.5 h-2.5 fill-rose-500" /> 142 Likes
                          </span>
                          <span className="text-amber-600 font-bold flex items-center gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-amber-400" /> 4.9 Rating
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Milestones with Checkmarks */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Real-Time Buyer View Tracking</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Shortlists & Direct Messages</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>High-Intent Inbound Deals</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Highlight Pill */}
                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <span className="text-[11px] font-bold text-teal-700 flex items-center gap-1">
                      <Eye className="w-3 h-3 text-[#2ec4b6]" />
                      <span>18.4k+ Monthly Views & Deals</span>
                    </span>
                  </div>
                </div>

                {/* Animated Arrow Connector 2 -> 3 (Desktop: points Right, Mobile: points Down) */}
                <div
                  className="hidden lg:flex absolute -right-4 xl:-right-5 top-[44%] -translate-y-1/2 z-20 items-center justify-center pointer-events-none transition-all duration-500 ease-out"
                  style={{
                    opacity: storyCardsInView ? 1 : 0,
                    transform: storyCardsInView ? "scale(1)" : "scale(0.5)",
                    transitionDelay: "400ms",
                  }}
                >
                  <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-white border-2 border-[#2ec4b6] shadow-lg shadow-[#1f6fb2]/20 flex items-center justify-center text-[#1f6fb2] animate-pulse-glow">
                    <ArrowRight className="w-4 h-4 text-[#1f6fb2] animate-arrow-right" />
                  </div>
                </div>
                <div
                  className="flex lg:hidden justify-center my-3 relative z-10 transition-all duration-500 ease-out"
                  style={{
                    opacity: storyCardsInView ? 1 : 0,
                    transform: storyCardsInView ? "scale(1)" : "scale(0.5)",
                    transitionDelay: "400ms",
                  }}
                >
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-[#2ec4b6] shadow-md shadow-[#1f6fb2]/20 flex items-center justify-center text-[#1f6fb2] animate-pulse-glow">
                    <ArrowDown className="w-4 h-4 text-[#1f6fb2] animate-arrow-down" />
                  </div>
                </div>
              </div>


              {/* ==================== CARD 3: EARN RECOGNITION BADGE (Slides in from bottom) ==================== */}
              <div
                className="relative flex flex-col transition-all duration-700 ease-out"
                style={{
                  opacity: storyCardsInView ? 1 : 0,
                  transform: storyCardsInView ? "translateY(0)" : "translateY(60px)",
                  transitionDelay: "440ms",
                }}
              >
                <div
                  onClick={() => setActiveStoryStep(2)}
                  className={`bg-white rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between flex-1 relative overflow-hidden group cursor-pointer ${activeStoryStep === 2
                    ? "border-amber-400 ring-4 ring-amber-400/15 shadow-amber-500/15"
                    : "border-slate-200/90 hover:border-[#2ec4b6]/60"
                    }`}
                >
                  {/* Top Gradient Shimmer on Hover & Active */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] transition-opacity duration-300 ${activeStoryStep === 2 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                  />

                  <div className="space-y-4">
                    {/* Top Row: Step Badge & Category Tag */}
                    <div className="flex items-center justify-between">
                      {/* <span className="bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-xs">
                        Step 03
                      </span> */}
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80">
                        Recognition Award
                      </span>
                    </div>

                    {/* Title & Narrative */}
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug group-hover:text-amber-600 transition-colors">
                        Surging Views Unlock Official Badge
                      </h3>
                      {/* <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                        Crossing high profile view thresholds with phone-verified reviews unlocks the official {currentYear} Recognition Badge certifying you as an industry leader.
                      </p> */}
                    </div>

                    {/* Visual Simulation Preview Inside Card */}
                    <div className="bg-amber-50/40 rounded-xl border border-amber-200/70 p-3 space-y-1.5 text-center shadow-2xs relative">
                      {/* Mini Hexagon Badge Vector */}
                      <div className="flex justify-center py-1">
                        <svg viewBox="0 0 160 176" className="w-24 h-auto drop-shadow-md" fill="none">
                          <polygon points="80,8 148,46 148,130 80,168 12,130 12,46" fill="#ffffff" stroke="#2c4d6f" strokeWidth="5" strokeLinejoin="round" />
                          <polygon points="80,14 142,50 142,126 80,162 18,126 18,50" fill="none" stroke="#7690a2" strokeWidth="1.5" strokeLinejoin="round" />

                          {/* Stars */}
                          <polygon points="80,24 82,28 86,28 83,31 84,35 80,33 76,35 77,31 74,28 78,28" fill="#f59e0b" />

                          {/* Labels */}
                          <text x="80" y="44" textAnchor="middle" fill="#334155" fontSize="6.5" fontWeight="800" letterSpacing="1.5">TOP</text>
                          <text x="80" y="56" textAnchor="middle" fill="#176a9f" fontSize="8" fontWeight="900" letterSpacing="0.8">MOST VIEWED</text>

                          {/* Ribbon */}
                          <rect x="12" y="72" width="136" height="36" fill="#0c2033" />
                          <line x1="12" y1="72" x2="148" y2="72" stroke="#2ec4b6" strokeWidth="1.5" />
                          <line x1="12" y1="108" x2="148" y2="108" stroke="#2ec4b6" strokeWidth="1.5" />
                          <text x="80" y="95" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="950">Pi Bi Visibility</text>
                          <circle cx="130" cy="88" r="2" fill="#2ec4b6" />

                          {/* Year */}
                          <text x="80" y="130" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="950" letterSpacing="1.5">{currentYear}</text>

                          {/* Pill */}
                          <rect x="46" y="137" width="68" height="11" rx="5.5" fill="#f0fdf4" stroke="#86efac" strokeWidth="0.8" />
                          <text x="80" y="145" textAnchor="middle" fill="#15803d" fontSize="5.5" fontWeight="900" letterSpacing="0.8">VERIFIED DIRECTORY</text>
                        </svg>
                      </div>

                      <div className="text-[10px] font-bold text-amber-700 flex items-center justify-center gap-1">
                        <Award className="w-3 h-3 text-amber-500" />
                        <span>Official Recognition Conferred</span>
                      </div>
                    </div>

                    {/* Milestones with Checkmarks */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Top 5% Category Discovery</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>100% Verified Reviews</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Dynamic Vector Trust Badge</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Highlight Pill */}
                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <span className="text-[11px] font-bold text-amber-700 flex items-center gap-1">
                      <Award className="w-3 h-3 text-amber-500" />
                      <span>Official Leader Badge Awarded</span>
                    </span>
                  </div>
                </div>

                {/* Animated Arrow Connector 3 -> 4 (Desktop: points Right, Mobile: points Down) */}
                <div
                  className="hidden lg:flex absolute -right-4 xl:-right-5 top-[44%] -translate-y-1/2 z-20 items-center justify-center pointer-events-none transition-all duration-500 ease-out"
                  style={{
                    opacity: storyCardsInView ? 1 : 0,
                    transform: storyCardsInView ? "scale(1)" : "scale(0.5)",
                    transitionDelay: "620ms",
                  }}
                >
                  <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-white border-2 border-[#2ec4b6] shadow-lg shadow-[#1f6fb2]/20 flex items-center justify-center text-[#1f6fb2] animate-pulse-glow">
                    <ArrowRight className="w-4 h-4 text-[#1f6fb2] animate-arrow-right" />
                  </div>
                </div>
                <div
                  className="flex lg:hidden justify-center my-3 relative z-10 transition-all duration-500 ease-out"
                  style={{
                    opacity: storyCardsInView ? 1 : 0,
                    transform: storyCardsInView ? "scale(1)" : "scale(0.5)",
                    transitionDelay: "620ms",
                  }}
                >
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-[#2ec4b6] shadow-md shadow-[#1f6fb2]/20 flex items-center justify-center text-[#1f6fb2] animate-pulse-glow">
                    <ArrowDown className="w-4 h-4 text-[#1f6fb2] animate-arrow-down" />
                  </div>
                </div>
              </div>


              {/* ==================== CARD 4: SHARE ON SOCIAL MEDIA (Slides in from bottom) ==================== */}
              <div
                className="relative flex flex-col transition-all duration-700 ease-out"
                style={{
                  opacity: storyCardsInView ? 1 : 0,
                  transform: storyCardsInView ? "translateY(0)" : "translateY(60px)",
                  transitionDelay: "660ms",
                }}
              >
                <div
                  onClick={() => setActiveStoryStep(3)}
                  className={`bg-white rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between flex-1 relative overflow-hidden group cursor-pointer ${activeStoryStep === 3
                    ? "border-emerald-500 ring-4 ring-emerald-500/15 shadow-emerald-500/15"
                    : "border-slate-200/90 hover:border-[#2ec4b6]/60"
                    }`}
                >
                  {/* Top Gradient Shimmer on Hover & Active */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] transition-opacity duration-300 ${activeStoryStep === 3 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                  />

                  <div className="space-y-4">
                    {/* Top Row: Step Badge & Category Tag */}
                    <div className="flex items-center justify-between">
                      {/* <span className="bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-xs">
                        Step 04
                      </span> */}
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                        Global Authority
                      </span>
                    </div>

                    {/* Title & Narrative */}
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug group-hover:text-emerald-600 transition-colors">
                        Share on Social Media as Most Trusted
                      </h3>
                      {/* <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                        Share your verified badge on LinkedIn, Twitter, and website — proving yourself as the most trusted and popular leader to close enterprise deals.
                      </p> */}
                    </div>

                    {/* Visual Simulation Preview Inside Card: Pure Social Media Logos Only */}
                    <div className="bg-slate-50/90 rounded-xl border border-slate-200/90 p-3.5 space-y-2.5 text-left shadow-2xs">
                      <div className="flex items-center justify-between pb-1.5 border-b border-slate-200 text-[10px] font-bold text-slate-700">
                        <span className="flex items-center gap-1.5 text-[#1f6fb2]">
                          <Share2 className="w-3.5 h-3.5 text-[#1f6fb2]" />
                          <span>Share Verified Badge</span>
                        </span>
                        <span className="text-[9px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-bold">
                          1-Click
                        </span>
                      </div>

                      {/* Pure Social Media Logos Only - No Names */}
                      <div className="grid grid-cols-3 gap-2 pt-0.5">
                        {/* LinkedIn */}
                        <div
                          title="LinkedIn"
                          className="h-12 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-[#0a66c2] hover:shadow-md hover:shadow-[#0a66c2]/20 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer group/logo"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#0a66c2]/10 flex items-center justify-center group-hover/logo:bg-[#0a66c2] transition-colors">
                            <svg className="w-4.5 h-4.5 fill-[#0a66c2] group-hover/logo:fill-white transition-colors" viewBox="0 0 24 24">
                              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                            </svg>
                          </div>
                        </div>

                        {/* X (Twitter) */}
                        <div
                          title="X (Twitter)"
                          className="h-12 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-black hover:shadow-md hover:shadow-black/20 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer group/logo"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover/logo:bg-black transition-colors">
                            <svg className="w-4 h-4 fill-black group-hover/logo:fill-white transition-colors" viewBox="0 0 24 24">
                              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                          </div>
                        </div>

                        {/* Facebook */}
                        <div
                          title="Facebook"
                          className="h-12 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-[#1877f2] hover:shadow-md hover:shadow-[#1877f2]/20 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer group/logo"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#1877f2]/10 flex items-center justify-center group-hover/logo:bg-[#1877f2] transition-colors">
                            <svg className="w-4.5 h-4.5 fill-[#1877f2] group-hover/logo:fill-white transition-colors" viewBox="0 0 24 24">
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                          </div>
                        </div>

                        {/* Instagram */}
                        <div
                          title="Instagram"
                          className="h-12 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-[#e1306c] hover:shadow-md hover:shadow-[#e1306c]/20 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer group/logo"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#e1306c]/10 flex items-center justify-center group-hover/logo:bg-gradient-to-tr group-hover/logo:from-[#f58529] group-hover/logo:via-[#dd2a7b] group-hover/logo:to-[#8134af] transition-all">
                            <svg className="w-4.5 h-4.5 fill-[#e1306c] group-hover/logo:fill-white transition-colors" viewBox="0 0 24 24">
                              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                          </div>
                        </div>

                        {/* WhatsApp */}
                        <div
                          title="WhatsApp"
                          className="h-12 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-[#25d366] hover:shadow-md hover:shadow-[#25d366]/20 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer group/logo"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#25d366]/10 flex items-center justify-center group-hover/logo:bg-[#25d366] transition-colors">
                            <svg className="w-4.5 h-4.5 fill-[#25d366] group-hover/logo:fill-white transition-colors" viewBox="0 0 24 24">
                              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.789.814 2.791.814 3.179 0 5.767-2.587 5.768-5.766 0-3.18-2.588-5.766-5.768-5.766zm9.969 5.766c0 5.503-4.471 9.975-9.969 9.975-1.706 0-3.32-.437-4.735-1.205L2 22l1.32-5.074C2.51 15.485 2 13.805 2 11.938 2 6.435 6.471 1.963 12.031 1.963c5.498 0 9.969 4.472 9.969 9.975z" />
                            </svg>
                          </div>
                        </div>

                        {/* YouTube */}
                        <div
                          title="YouTube"
                          className="h-12 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-[#ff0000] hover:shadow-md hover:shadow-[#ff0000]/20 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer group/logo"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#ff0000]/10 flex items-center justify-center group-hover/logo:bg-[#ff0000] transition-colors">
                            <svg className="w-4.5 h-4.5 fill-[#ff0000] group-hover/logo:fill-white transition-colors" viewBox="0 0 24 24">
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Milestones with Checkmarks */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Share on LinkedIn, Twitter, FB & IG</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Embed Live Badge on Website</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>3x Higher Contract Wins</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Highlight Pill */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <Share2 className="w-3 h-3 text-emerald-600" />
                      <span>Most Trusted & Popular Company</span>
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
         6. CLEAN MINIMAL FOOTER
      ========================================================================= */}
      <footer className="bg-white border-t border-slate-200 py-6 sm:py-8 text-xs text-slate-500">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/pibi_icon.png"
              alt="Pi Bi Logo"
              width={56}
              height={56}
              className="w-[42px] h-[42px] sm:w-[56px] sm:h-[56px] shrink-0 object-contain drop-shadow-md"
            />
            <span
              className="font-bold bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #1f6fb2, #2ec4b6)" }}
            >
              Pi Bi Visibility
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">© {currentYear} Pi Bi Visibility Inc. All Rights Reserved.</span>
          </div>

          {/* Social Media Links in Footer */}
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-[#0a66c2] text-slate-600 hover:text-white flex items-center justify-center transition-colors shadow-2xs"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              title="X (Twitter)"
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-black text-slate-600 hover:text-white flex items-center justify-center transition-colors shadow-2xs"
            >
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-[#1877f2] text-slate-600 hover:text-white flex items-center justify-center transition-colors shadow-2xs"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-gradient-to-tr hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] text-slate-600 hover:text-white flex items-center justify-center transition-colors shadow-2xs"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          <div className="flex items-center gap-6 font-medium">
            <button
              onClick={() => {
                setSelectedCategory("all");
                const el = document.getElementById("directory");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Companies
            </button>
            <a href="#categories" className="hover:text-slate-900 transition-colors">Categories</a>
            <a href="#why" className="hover:text-slate-900 transition-colors">Growth Story</a>
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="text-[#1f6fb2] hover:text-[#15538a] transition-colors cursor-pointer font-bold"
            >
              Get Listed
            </button>
          </div>
        </div>
      </footer>

      {/* =========================================================================
         7. CLEAN GET LISTED / CONTACT MODAL
      ========================================================================= */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-4 relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">
                Get Listed on Pi Bi Visibility
              </h3>
              <button
                onClick={() => setQuoteModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Submit your company or tool details to get listed in the {currentYear} verified directory and start tracking buyer views on Pi Bi Visibility.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your company submission has been received.");
                setQuoteModalOpen(false);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Studio"
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1f6fb2]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  placeholder="contact@company.com"
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1f6fb2]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Category</label>
                <select className="w-full text-xs px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1f6fb2] cursor-pointer">
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] hover:brightness-105 text-white font-semibold text-xs py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Submit Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
         8. SEARCH MODAL (TRIGGERED BY MENU BAR SEARCH ICON)
      ========================================================================= */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full p-4 space-y-3 relative">
            <div className="flex items-center gap-3 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search companies, tools, or skills (e.g. Next.js, AI, SEO)..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
              />
              <button
                onClick={() => setSearchModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span>{filteredCompanies.length} matching companies found</span>
              <button
                onClick={() => {
                  setSearchModalOpen(false);
                  const el = document.getElementById("directory");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-[#1f6fb2] font-semibold hover:underline cursor-pointer"
              >
                View all in directory →
              </button>
            </div>

            {/* Live Results list */}
            <div className="max-h-60 overflow-y-auto space-y-1 pt-1 divide-y divide-slate-100">
              {filteredCompanies.slice(0, 4).map((c) => (
                <div
                  key={c.id}
                  onClick={() => {
                    setSearchModalOpen(false);
                    const el = document.getElementById("directory");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="p-2.5 hover:bg-slate-50 rounded-lg cursor-pointer flex items-center justify-between transition-colors"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{c.name}</div>
                    <div className="text-xs text-slate-500">{c.category} • {c.location}</div>
                  </div>
                  <span className="text-xs font-semibold text-[#1f6fb2] flex items-center gap-1">
                    <Eye className="w-3 h-3" /> {c.views}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
