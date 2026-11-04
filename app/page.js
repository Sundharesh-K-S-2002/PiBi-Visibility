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
  ArrowDown
} from "lucide-react";

/* =========================================================================
   CLEAN & ESSENTIAL DATA (7 CATEGORIES MATCHING REFERENCE)
========================================================================= */

const CATEGORIES = [
  { id: "development", name: "Development", icon: Code2, count: "14,800+ firms" },
  { id: "it-services", name: "IT Services", icon: Cpu, count: "8,400+ firms" },
  { id: "marketing", name: "Marketing", icon: TrendingUp, count: "13,600+ firms" },
  { id: "design", name: "Design", icon: Palette, count: "9,100+ firms" },
  { id: "business-services", name: "Business Services", icon: Briefcase, count: "7,200+ firms" },
  { id: "pricing-packages", name: "Pricing & Packages", icon: BadgePercent, count: "2,800+ packages" },
  { id: "resources", name: "Resources", icon: BookOpen, count: "1,500+ guides" },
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
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [activeStoryStep, setActiveStoryStep] = useState(0);
  const storyGridRef = useRef(null);
  const [storyCardsInView, setStoryCardsInView] = useState(false);
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const [heroInView, setHeroInView] = useState(false);
  const badgeSectionRef = useRef(null);
  const [badgeInView, setBadgeInView] = useState(false);
  const cardsGridRef = useRef(null);
  const [cardsInView, setCardsInView] = useState(false);

  // Scroll & Mount observer: Hero content slides up from bottom, video zooms in from center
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
        if (entry.isIntersecting && videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().catch(() => {});
        }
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
    setCurrentYear(new Date().getFullYear());
  }, []);

  // Play video once on initial load / page refresh
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* =========================================================================
         1. CLEAN NAVBAR
      ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          {/* Logo: Pi Bi Visibility */}
          <a href="#" className="flex items-center gap-2.5 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/pibi_icon.png"
              alt="Pi Bi Logo"
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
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
              className="text-blue-600 font-bold hover:text-blue-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-blue-600" />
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
              className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer flex items-center justify-center"
              title="Search Directory"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setQuoteModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer shadow-xs ml-1"
            >
              Get Start
            </button>
          </div>

          {/* Mobile Right Controls: Search Icon + Hamburger */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={() => setSearchModalOpen(true)}
              className="p-2 text-slate-600 hover:text-blue-600 cursor-pointer"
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
              className="block w-full text-left font-bold text-blue-600 py-1"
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
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg text-sm mt-2 cursor-pointer"
            >
              Get Listed
            </button>
          </div>
        )}
      </header>

      {/* =========================================================================
         2. HERO SECTION: 100% FULL WIDTH (ANIMATION: CONTENT SLIDES UP FROM BOTTOM, VIDEO ZOOMS IN FROM CENTER)
      ========================================================================= */}
      <section ref={heroRef} className="relative overflow-hidden bg-white text-slate-900 min-h-[calc(100vh-4rem)] flex items-center py-14 sm:py-16 lg:py-20 border-b border-slate-200/80">
        
        {/* 100% Full Width Container */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center w-full">

            {/* Left Side: Text Column (Ultra-Smooth Slide-Up from Bottom into its place) */}
            <div className="lg:col-span-6 text-left -translate-y-4 sm:-translate-y-6 lg:-translate-y-10">
              <div
                style={{
                  transform: heroInView ? "translateY(0)" : "translateY(36px)",
                  opacity: heroInView ? 1 : 0,
                  filter: heroInView ? "blur(0px)" : "blur(6px)",
                  transition: "transform 1400ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1300ms cubic-bezier(0.22, 1, 0.36, 1), filter 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform, opacity, filter",
                  backfaceVisibility: "hidden",
                }}
                className="space-y-5 sm:space-y-6"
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

            {/* Right Side: Video Column (Ultra-Smooth Center Zoom-In from subtle scale-out) */}
            <div className="lg:col-span-6 w-full flex items-center justify-center pt-4 sm:pt-6 lg:pt-8 translate-y-2 sm:translate-y-4 lg:translate-y-6">
              <div
                style={{
                  transform: heroInView ? "scale(1)" : "scale(0.85)",
                  opacity: heroInView ? 1 : 0,
                  filter: heroInView ? "blur(0px)" : "blur(8px)",
                  transformOrigin: "center center",
                  transition: "transform 1500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1400ms cubic-bezier(0.22, 1, 0.36, 1), filter 1400ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform, opacity, filter",
                  backfaceVisibility: "hidden",
                }}
                className="w-full flex items-center justify-center"
              >
                <div
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.currentTime = 0;
                      videoRef.current.play().catch(() => {});
                    }
                  }}
                  className="w-full relative aspect-video bg-white overflow-hidden cursor-pointer"
                  title="Click to replay video"
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover scale-[1.02] pointer-events-none"
                  >
                    <source src="/part1.mp4" type="video/mp4" />
                  </video>

                  {/* Patch watermark */}
                  <div
                    className="absolute pointer-events-none bg-white z-10"
                    style={{
                      top: "79%",
                      left: "88%",
                      width: "6%",
                      height: "6%",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
         3. BROWSE BY CATEGORY (INFINITE MARQUEE - CLEAN WHITE BACKGROUND)
      ========================================================================= */}
      <section id="categories" className="py-14 sm:py-16 bg-white text-slate-900 border-b border-slate-200/80 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                List of Categorys
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Select an area of expertise to inspect most-viewed providers
              </p>
            </div>
            {selectedCategory !== "all" && (
              <button
                onClick={() => setSelectedCategory("all")}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Infinite Marquee Animation for Category Cards */}
          <div className="relative w-full overflow-hidden py-4 -my-2">
            {/* Subtle gradient fade edges on left & right matching white background */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-14 sm:w-28 bg-gradient-to-r from-white via-white/90 to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-14 sm:w-28 bg-gradient-to-l from-white via-white/90 to-transparent z-10" />

            <div className="animate-marquee flex gap-4 sm:gap-5 items-center">
              {/* Two Identical Sets for Seamless Infinite Loop */}
              {[1, 2].map((set) => (
                <div key={`track-set-${set}`} className="flex gap-4 sm:gap-5 items-center shrink-0">
                  {[...CATEGORIES, ...CATEGORIES].map((cat, idx) => {
                    const Icon = cat.icon;
                    const isSelected = selectedCategory === cat.id;

                    return (
                      <button
                        key={`card-${set}-${cat.id}-${idx}`}
                        onClick={() => {
                          setSelectedCategory(isSelected ? "all" : cat.id);
                          const el = document.getElementById("directory");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={`group relative shrink-0 text-left transition-all duration-300 cursor-pointer select-none
                          w-44 sm:w-50 p-4 sm:p-4.5 rounded-2xl border flex flex-col justify-between min-h-[110px] sm:min-h-[116px]
                          bg-white overflow-hidden
                          ${
                            isSelected
                              ? "border-transparent shadow-xl shadow-[#1f6fb2]/25 ring-4 ring-[#1f6fb2]/25 scale-[1.03] -translate-y-1"
                              : "border-slate-200/90 shadow-sm hover:border-transparent hover:shadow-xl hover:shadow-[#1f6fb2]/20 hover:-translate-y-1.5 hover:scale-[1.02]"
                          }`}
                      >
                        {/* Smooth PiBi Logo Gradient Background on Hover & Selected */}
                        <div
                          style={{
                            background: "linear-gradient(135deg, #1f6fb2, #2ec4b6)",
                          }}
                          className={`absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none ${
                            isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                          }`}
                        />

                        {/* Top subtle highlight shimmer */}
                        <div
                          className={`absolute inset-x-0 top-0 h-[1px] bg-white/30 rounded-t-2xl pointer-events-none transition-opacity duration-300 ${
                            isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                          }`}
                        />

                        {/* Top row: PiBi Icon Badge + Interactive Micro Arrow */}
                        <div className="flex items-center justify-between w-full relative z-10">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                              isSelected
                                ? "bg-white/20 backdrop-blur-xs text-white border border-white/25 shadow-xs"
                                : "bg-cyan-50/80 text-[#1f6fb2] border border-cyan-100 group-hover:bg-white/20 group-hover:backdrop-blur-xs group-hover:text-white group-hover:border-white/25 group-hover:scale-105"
                            }`}
                          >
                            <Icon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-3" />
                          </div>

                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                              isSelected
                                ? "bg-white/20 backdrop-blur-xs text-white border border-white/20"
                                : "text-slate-400 border border-transparent group-hover:bg-white/20 group-hover:backdrop-blur-xs group-hover:text-white group-hover:border-white/20 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            }`}
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        {/* Bottom row: Category Name */}
                        <div className="pt-3 relative z-10">
                          <div
                            className={`text-xs sm:text-sm font-extrabold tracking-tight leading-snug transition-colors duration-300 ${
                              isSelected
                                ? "text-white drop-shadow-xs"
                                : "text-slate-800 group-hover:text-white group-hover:drop-shadow-xs"
                            }`}
                          >
                            {cat.name}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
         OFFICIAL RECOGNITION BADGE SECTION (SCROLL ANIMATION: LEFT CONTENT FROM LEFT, BADGE FROM RIGHT)
      ========================================================================= */}
      <section
        ref={badgeSectionRef}
        id="recognition-badge"
        className="py-14 sm:py-20 bg-white border-y border-slate-200/80 relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Description & Explanation of How Companies Earn the Badge (Smooth Slide-in from Left) */}
            <div
              style={{
                transform: badgeInView ? "translateX(0)" : "translateX(-90px)",
                opacity: badgeInView ? 1 : 0,
                transition: "transform 1000ms cubic-bezier(0.16, 1, 0.3, 1), opacity 1000ms ease-out",
              }}
              className="lg:col-span-7 space-y-6 text-left will-change-transform"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.2]">
                Earn the Prestigious{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "linear-gradient(135deg, #1f6fb2, #2ec4b6)" }}
                >
                  Pi Bi Visibility
                </span>{" "}
                Leader Badge
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                When your company profile attracts the highest verified buyer views, customer profile shortlists, and 5-star verified client feedback on Pi Bi Visibility, you receive this official <strong>{currentYear} Recognition Badge</strong>. Display it proudly on your website, proposals, and marketing collateral to win instant buyer trust and accelerate deals.
              </p>

              {/* Qualification Criteria Cards (Subtle Staggered Slide-in) */}
              <div
                style={{
                  transform: badgeInView ? "translateX(0)" : "translateX(-50px)",
                  opacity: badgeInView ? 1 : 0,
                  transition: "transform 1100ms cubic-bezier(0.16, 1, 0.3, 1) 120ms, opacity 1100ms ease-out 120ms",
                }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1 will-change-transform"
              >
                <div className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/50 space-y-1 hover:border-[#1f6fb2]/40 hover:bg-white hover:shadow-md transition-all duration-300">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <Eye className="w-4 h-4 text-[#1f6fb2]" />
                    <span>Top Buyer Views</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">
                    Rank in the top 5% of monthly profile discovery in your category.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/50 space-y-1 hover:border-emerald-300 hover:bg-white hover:shadow-md transition-all duration-300">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>100% Verified</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">
                    Backed by phone-verified client reviews and real project delivery tracks.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/50 space-y-1 hover:border-amber-300 hover:bg-white hover:shadow-md transition-all duration-300">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Trust Emblem</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">
                    Embed the live vector badge on your website with 1-click verification.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Hexagonal Pi Bi Visibility Recognition Badge (Smooth Slide-in from Right) */}
            <div
              style={{
                transform: badgeInView ? "translateX(0)" : "translateX(90px)",
                opacity: badgeInView ? 1 : 0,
                transition: "transform 1000ms cubic-bezier(0.16, 1, 0.3, 1), opacity 1000ms ease-out",
              }}
              className="lg:col-span-5 flex items-center justify-center pt-6 lg:pt-0 will-change-transform"
            >
              <div className="relative flex items-center justify-center p-4 animate-float-slow">
                
                {/* Ambient Soft Glow Backdrop */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1f6fb2]/20 via-[#2ec4b6]/15 to-transparent rounded-full blur-3xl scale-110 pointer-events-none" />

                {/* The Hexagonal Badge (Modernized & Refined to match uploaded badge structure) */}
                <svg
                  viewBox="0 0 320 360"
                  className="w-68 sm:w-76 lg:w-84 h-auto relative z-10 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 drop-shadow-[0_20px_35px_rgba(31,111,178,0.20)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Hexagon Clip for Center Banner */}
                    <clipPath id="hex-badge-clip">
                      <polygon points="160,16 296,92 296,268 160,344 24,268 24,92" />
                    </clipPath>

                    {/* Outer Hexagon Border Gradient */}
                    <linearGradient id="hex-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2c4d6f" />
                      <stop offset="50%" stopColor="#456885" />
                      <stop offset="100%" stopColor="#1e364f" />
                    </linearGradient>

                    {/* Center Dark Ribbon Gradient */}
                    <linearGradient id="hex-ribbon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0c2033" />
                      <stop offset="50%" stopColor="#153654" />
                      <stop offset="100%" stopColor="#0c2033" />
                    </linearGradient>

                    {/* Gold Stars Gradient */}
                    <linearGradient id="hex-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="50%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                  </defs>

                  {/* Outer Hexagon Body (Clean White with Solid Slate-Teal Rim) */}
                  <polygon
                    points="160,16 296,92 296,268 160,344 24,268 24,92"
                    fill="#ffffff"
                    stroke="url(#hex-border-grad)"
                    strokeWidth="8"
                    strokeLinejoin="round"
                  />

                  {/* Inner Concentric Hexagon Double-Line (Just like reference badge) */}
                  <polygon
                    points="160,28 284,98 284,262 160,332 36,262 36,98"
                    fill="none"
                    stroke="#7690a2"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* Top Section Content */}
                  {/* 3 Gold Micro-Stars */}
                  <g filter="drop-shadow(0 1px 3px rgba(245,158,11,0.4))">
                    <polygon points="140,58 142,62 146,62 143,65 144,69 140,67 136,69 137,65 134,62 138,62" fill="url(#hex-gold-grad)" />
                    <polygon points="160,51 162.5,56.5 168,56.5 163.5,60 165,66 160,63 155,66 156.5,60 152,56.5 157.5,56.5" fill="url(#hex-gold-grad)" />
                    <polygon points="180,58 182,62 186,62 183,65 184,69 180,67 176,69 177,65 174,62 178,62" fill="url(#hex-gold-grad)" />
                  </g>

                  {/* "TOP" Label */}
                  <text
                    x="160"
                    y="80"
                    textAnchor="middle"
                    fill="#334155"
                    fontSize="11.5"
                    fontWeight="800"
                    letterSpacing="3.5"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    TOP
                  </text>

                  {/* "MOST VIEWED" Category Title */}
                  <text
                    x="160"
                    y="105"
                    textAnchor="middle"
                    fill="#176a9f"
                    fontSize="15"
                    fontWeight="900"
                    letterSpacing="1.2"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    MOST VIEWED
                  </text>

                  {/* "MARKET LEADER" Subtitle */}
                  <text
                    x="160"
                    y="125"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="10"
                    fontWeight="800"
                    letterSpacing="2.5"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    MARKET PLACE
                  </text>

                  {/* Top Divider Line with Center Diamond */}
                  <line x1="75" y1="135" x2="152" y2="135" stroke="#cbd5e1" strokeWidth="1.2" />
                  <polygon points="160,131 164,135 160,139 156,135" fill="#176a9f" />
                  <line x1="168" y1="135" x2="245" y2="135" stroke="#cbd5e1" strokeWidth="1.2" />

                  {/* Center Dark Horizontal Banner (Clipped to Hexagon) */}
                  <g clipPath="url(#hex-badge-clip)">
                    {/* Ribbon Background */}
                    <rect
                      x="0"
                      y="144"
                      width="320"
                      height="74"
                      fill="url(#hex-ribbon-grad)"
                    />

                    {/* Top & Bottom Accent Cyan Highlight Lines */}
                    <line x1="0" y1="144" x2="320" y2="144" stroke="#2ec4b6" strokeWidth="2.5" />
                    <line x1="0" y1="218" x2="320" y2="218" stroke="#2ec4b6" strokeWidth="2.5" />

                    {/* Brand Name: Pi Bi Visibility */}
                    <text
                      x="160"
                      y="190"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="22"
                      fontWeight="950"
                      letterSpacing="-0.5"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      Pi Bi Visibility
                    </text>

                    {/* Signature Turquoise Accent Dot */}
                    <circle cx="270" cy="174" r="3.5" fill="#2ec4b6" filter="drop-shadow(0 0 4px #2ec4b6)" />
                  </g>

                  {/* Bottom Divider Line with Center Diamond */}
                  <line x1="75" y1="228" x2="152" y2="228" stroke="#cbd5e1" strokeWidth="1.2" />
                  <polygon points="160,224 164,228 160,232 156,228" fill="#176a9f" />
                  <line x1="168" y1="228" x2="245" y2="228" stroke="#cbd5e1" strokeWidth="1.2" />

                  {/* Bottom Dynamic Year */}
                  <text
                    x="160"
                    y="266"
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="24"
                    fontWeight="950"
                    letterSpacing="3.5"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    {currentYear}
                  </text>

                  {/* Verification Capsule Pill */}
                  <rect
                    x="94"
                    y="282"
                    width="132"
                    height="22"
                    rx="11"
                    fill="#f0fdf4"
                    stroke="#86efac"
                    strokeWidth="1.2"
                  />
                  <text
                    x="160"
                    y="297"
                    textAnchor="middle"
                    fill="#15803d"
                    fontSize="9.5"
                    fontWeight="900"
                    letterSpacing="1.5"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    VERIFIED DIRECTORY
                  </text>
                </svg>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
         4. MAIN CONTENT: DIRECTORY LISTINGS (3-COLUMN GRID & HORIZONTAL HEADINGS - WHITE BACKGROUND)
      ========================================================================= */}
      <section id="directory" className="py-14 sm:py-20 bg-white text-slate-900 border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
          {/* Header (Title in 1 line, Description in 1 line, Category tabs below) */}
          <div className="space-y-3 pb-8 border-b border-slate-200/80 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#1f6fb2] border border-blue-200/80 shadow-2xs">
              <Building2 className="w-3.5 h-3.5" />
              <span>Verified Provider Directory</span>
            </div>

            {/* Title in one line */}
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-black text-slate-900 tracking-tight sm:whitespace-nowrap">
              Most-Viewed Top Companies & Tools
            </h2>

            {/* Description in one line below title */}
            <p className="text-xs sm:text-sm text-slate-600 sm:whitespace-nowrap">
              Ranked by verified buyer views, customer satisfaction, and real delivery track record
            </p>

            {/* Category Filter Tabs (Positioned Below Description) */}
            <div className="flex items-center gap-2 overflow-x-auto pt-3 pb-1 scrollbar-none text-xs">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-xl font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  selectedCategory === "all"
                    ? "bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] text-white shadow-md shadow-[#1f6fb2]/25 ring-2 ring-[#1f6fb2]/30"
                    : "bg-slate-100/90 text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-200/70"
                }`}
              >
                All Companies
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? "bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] text-white shadow-md shadow-[#1f6fb2]/25 ring-2 ring-[#1f6fb2]/30 font-bold"
                      : "bg-slate-100/90 text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-200/70"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Grid Cards (Smooth One-by-One Waterfall Stagger Animation) */}
          <div ref={cardsGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((item, index) => (
              <div
                key={`card-item-${selectedCategory}-${item.id}-${index}`}
                style={{
                  animationDelay: `${index * 110}ms`,
                  animationFillMode: 'both',
                }}
                className={`h-full will-change-transform ${cardsInView ? 'animate-card-reveal' : 'opacity-0'}`}
              >
                <div
                  className="group relative bg-white hover:bg-slate-50/50 rounded-2xl border border-slate-200/90 hover:border-[#1f6fb2]/40 p-5 sm:p-6 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#1f6fb2]/10 hover:-translate-y-1.5 flex flex-col justify-between h-full overflow-hidden"
                >
                  {/* Top Subtle Cyan Gradient Line on Hover */}
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="space-y-3">
                    {/* Category & Verified Badge Top Row */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Verified</span>
                      </span>
                    </div>

                    {/* Company Name */}
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1f6fb2] transition-colors tracking-tight line-clamp-1 pt-1">
                      {item.name}
                    </h3>

                    {/* Views & Rating Badges */}
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <span className="text-[11px] font-bold bg-cyan-50 text-[#1f6fb2] border border-cyan-200/80 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                        <Eye className="w-3 h-3 text-[#1f6fb2]" />
                        <span>{item.views}</span>
                      </span>

                      <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-slate-900 font-extrabold">{item.rating}</span>
                        <span className="text-slate-500 font-normal">({item.reviews})</span>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-[#1f6fb2] shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 pt-1">
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[10.5px] font-medium bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer: Pricing Specs & Contact Button */}
                  <div className="pt-4 mt-5 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Min. Project</span>
                      <span className="text-sm font-black text-slate-900 block">{item.minProject}</span>
                      <span className="text-[11px] font-semibold text-[#1f6fb2] block">{item.rate}</span>
                    </div>

                    <button
                      onClick={() => setQuoteModalOpen(true)}
                      className="bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] hover:from-[#195a90] hover:to-[#25a59a] text-white font-bold text-xs py-2 px-3.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-md shadow-[#1f6fb2]/25 active:scale-95 shrink-0"
                    >
                      <span>Contact</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            ))}

            {filteredCompanies.length === 0 && (
              <div className="col-span-full text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 p-8 space-y-4">
                <p className="text-slate-600 font-semibold text-base">No companies found matching your filter.</p>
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
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
         5. ANIMATED STORYTELLING: TOTALLY CONNECTED CARDS WITH ANIMATED ARROWS
      ========================================================================= */}
      <section id="why" className="bg-white text-slate-900 border-t border-slate-200/90 py-16 sm:py-24 relative overflow-hidden">
        
        {/* Soft Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-blue-100/50 via-teal-100/40 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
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
                  className={`bg-white rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between flex-1 relative overflow-hidden group cursor-pointer ${
                    activeStoryStep === 0
                      ? "border-[#1f6fb2] ring-4 ring-[#1f6fb2]/15 shadow-[#1f6fb2]/15"
                      : "border-slate-200/90 hover:border-[#2ec4b6]/60"
                  }`}
                >
                  {/* Top Gradient Shimmer on Hover & Active */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] transition-opacity duration-300 ${
                      activeStoryStep === 0 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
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
                          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-black text-xs flex items-center justify-center">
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
                  className={`bg-white rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between flex-1 relative overflow-hidden group cursor-pointer ${
                    activeStoryStep === 1
                      ? "border-[#2ec4b6] ring-4 ring-[#2ec4b6]/15 shadow-[#2ec4b6]/15"
                      : "border-slate-200/90 hover:border-[#2ec4b6]/60"
                  }`}
                >
                  {/* Top Gradient Shimmer on Hover & Active */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] transition-opacity duration-300 ${
                      activeStoryStep === 1 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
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
                          "Saw your profile on Pi Bi. We want to hire you for a $50k cloud project."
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
                  className={`bg-white rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between flex-1 relative overflow-hidden group cursor-pointer ${
                    activeStoryStep === 2
                      ? "border-amber-400 ring-4 ring-amber-400/15 shadow-amber-500/15"
                      : "border-slate-200/90 hover:border-[#2ec4b6]/60"
                  }`}
                >
                  {/* Top Gradient Shimmer on Hover & Active */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] transition-opacity duration-300 ${
                      activeStoryStep === 2 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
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
                  className={`bg-white rounded-2xl sm:rounded-3xl border transition-all duration-300 p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between flex-1 relative overflow-hidden group cursor-pointer ${
                    activeStoryStep === 3
                      ? "border-emerald-500 ring-4 ring-emerald-500/15 shadow-emerald-500/15"
                      : "border-slate-200/90 hover:border-[#2ec4b6]/60"
                  }`}
                >
                  {/* Top Gradient Shimmer on Hover & Active */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1f6fb2] to-[#2ec4b6] transition-opacity duration-300 ${
                      activeStoryStep === 3 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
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
                              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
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
                              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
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
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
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
                              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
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
                              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.789.814 2.791.814 3.179 0 5.767-2.587 5.768-5.766 0-3.18-2.588-5.766-5.768-5.766zm9.969 5.766c0 5.503-4.471 9.975-9.969 9.975-1.706 0-3.32-.437-4.735-1.205L2 22l1.32-5.074C2.51 15.485 2 13.805 2 11.938 2 6.435 6.471 1.963 12.031 1.963c5.498 0 9.969 4.472 9.969 9.975z"/>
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
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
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
      <footer className="bg-white border-t border-slate-200 py-10 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/pibi_icon.png"
              alt="Pi Bi Logo"
              className="h-5 w-auto object-contain"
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
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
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
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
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
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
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
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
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
              className="text-blue-600 hover:text-blue-700 transition-colors cursor-pointer font-bold"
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
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  placeholder="contact@company.com"
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Category</label>
                <select className="w-full text-xs px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 cursor-pointer">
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
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-2.5 rounded-lg transition-colors cursor-pointer"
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
                className="text-blue-600 font-semibold hover:underline cursor-pointer"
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
                  <span className="text-xs font-semibold text-blue-600 flex items-center gap-1">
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
