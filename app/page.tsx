"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Widia Rahmi Mulyanis, CSBA",
    role: "Manajer Bisnis PT. Kimia Farma",
    text: "Materinya sangat aplikatif dan langsung bisa saya terapkan di tempat kerja.",
  },
  {
    name: "Sarah Oktania Purnomo Budi Martono, CSBA",
    role: "Mahasiswa Universitas Ciputra",
    text: "Pengajarnya profesional dan komunikatif, jadi mudah dipahami.",
  },
  {
    name: "Agus Darsono Djuwarko, CSBA",
    role: "Direktur PT. United Waru Biscuit Manufactory",
    text: "Contoh kasus yang diberikan sangat relevan dengan kondisi industri saat ini.",
  },
  {
    name: "Widya Arif Sofyan Kurniawan, CSBA",
    role: "VPC H.M. Sampoerna TPO & Owner Protiegg Golden Farm",
    text: "Materinya up-to-date dan disampaikan secara runtut oleh para praktisi.",
  },
  {
    name: "Nisamuddin, CSBA",
    role: "Manajer Bisnis PT. Kimia Farma",
    text: "Metode pengajarannya membuat saya mudah memahami konsep yang kompleks.",
  },
  {
    name: "Lewi Supranata Kristianto, CSBA",
    role: "Director of PT. Visinaga Mitra Kreasindo",
    text: "Saya senang karena diajak berpikir strategis, bukan hanya teori.",
  },
  {
    name: "Hendri Susanto, CSBA",
    role: "Manajer Bisnis PT. Kimia Farma",
    text: "Diskusi kelompoknya seru dan membuka wawasan saya.",
  },
  {
    name: "Raymond Setiyawan, CSBA",
    role: "Mahasiswa Universitas Ciputra",
    text: "Topik-topiknya sangat relevan dengan kebutuhan industri saat ini.",
  },
  {
    name: "Alfaryan Enggar Pangestu, CSBA",
    role: "Customer Service Administrative PT Bank Mandiri Tbk.",
    text: "Materinya disampaikan secara sistematis dan mudah dicerna.",
  },
  {
    name: "Lala Setiany Wee, CSBA",
    role: "CEO MSS Group",
    text: "Topik-topiknya sangat relevan dengan kebutuhan industri saat ini.",
  },
  {
    name: "Komang Anandya Aryansyah Tangkas, CSBA",
    role: "Assistant logistic officer anlog of KRI Usman Harun",
    text: "Saya merasa lebih siap menghadapi tantangan di pekerjaan saya.",
  },
  {
    name: "Clivyne Eugenia Charles, CSBA",
    role: "Mahasiswa Universitas Ciputra",
    text: "Diskusi studi kasusnya membuat saya berpikir kritis dan analitis.",
  },
  {
    name: "Nanda Sani Mitra Imron, CSBA",
    role: "Manager of PT KAI Regional Division II",
    text: "Saya puas karena bisa belajar langsung dari pengajar yang memang praktisi lapangan.",
  },
  {
    name: "Annisa Aurelia Setiadi Suhendra, CDBT",
    role: "Mahasiswa Universitas Ciputra",
    text: "Waktu pelatihannya efektif, padat, dan tidak bertele-tele.",
  },
];

type HeroSlide = {
  image: string;
  subtitle?: string;
  title?: string;
  description?: string;
  button1?: string;
  link1?: string;
  button2?: string;
  link2?: string;

  showOverlay?: boolean;
  showGrid?: boolean;
};

const heroSlides: HeroSlide[] = [
  {
    image: "/home/hero/home.png",
    subtitle: "OPERATIONAL EXCELLENCE IS",
    title: "LEANCORE.",
    description:
      "Driving efficiency, precision, and transformation across modern industries.",
    button1: "EXPLORE SERVICES",
    link1: "/services",
    button2: "CONTACT US",
    link2: "/contact",

    showOverlay: true,
    showGrid: true,
  },
  {
    image: "/home/hero/home-2.png",

    showOverlay: false,
    showGrid: true,
  },
];

const events = [
  // {
  //   date: "05",
  //   month: "SEP",
  //   title:
  //     "The Resilient Enterprise: Mitigasi Risiko Bisnis di Tengah Krisis Ekonomi",
  //   type: "WEBINAR",
  //   link: "https://www.instagram.com/leancore_consultant/",
  // },
  // {
  //   date: "12-13",
  //   month: "SEP",
  //   title: "CIPM - Certified Integrated Production Manager",
  //   batch: "BATCH 2",
  //   type: "CERTIFICATION PROGRAM",
  //   link: "https://www.instagram.com/leancore_consultant/",
  // },
  // {
  //   date: "2-3",
  //   month: "OCT",
  //   title: "CFDM - Certified Factory & Digital Manufacturing",
  //   batch: "BATCH 2",
  //   type: "CERTIFICATION PROGRAM",
  //   link: "https://www.instagram.com/leancore_consultant/",
  // },
  // {
  //   date: "9",
  //   month: "OCT",
  //   title: "Strategic Business Reengineering: Designing Future-Ready Growth",
  //   type: "PUBLIC TRAINING",
  //   link: "https://www.instagram.com/leancore_consultant/",
  // },
  // {
  //   date: "24",
  //   month: "OCT",
  //   title:
  //     "Production Mastery: OEE & Lead Time Optimization dalam Industri Manufaktur",
  //   type: "WEBINAR",
  //   link: "https://www.instagram.com/leancore_consultant/",
  // },
  {
    date: "DEC",
    month: "Week 2",
    title: "CPLM - Certified Professional in Logistics Management",
    batch: "BATCH 1",
    type: "CERTIFICATION PROGRAM",
    link: "https://api.whatsapp.com/send/?phone=6281803540000&text=Halo%20LeanCore%20Consulting%2C%20saya%20tertarik%20untuk%20mengetahui%20informasi%20lebih%20lanjut%20mengenai%20program%20CPLM%20%28Certified%20Professional%20in%20Logistics%20Management%29%20Batch%201.&type=phone_number&app_absent=0",
  },
  {
    date: "DEC",
    month: "Week 3",
    title: "CSCM - Certified Supply Chain Manager",
    batch: "BATCH 3",
    type: "CERTIFICATION PROGRAM",
    link: "https://api.whatsapp.com/send/?phone=6281803540000&text=Halo%20LeanCore%20Consulting%2C%20saya%20tertarik%20untuk%20mengetahui%20informasi%20lebih%20lanjut%20mengenai%20program%20CSCM%20%28Certified%20Supply%20Chain%20Manager%29%20Batch%203.&type=phone_number&app_absent=0",
  },
  {
    date: "19–20",
    month: "DEC",
    title: "Lean Operations & Cost Reduction",
    type: "WORKSHOP",
    link: "https://api.whatsapp.com/send/?phone=6281803540000&text=Halo%20LeanCore%20Consulting%2C%20saya%20tertarik%20untuk%20mengetahui%20informasi%20lebih%20lanjut%20mengenai%20Workshop%20Lean%20Operations%20%26%20Cost%20Reduction%20tanggal%2019%E2%80%9320%20Desember.&type=phone_number&app_absent=0",
  },
  {
    date: "DEC",
    month: "Week 4",
    title: "CSBA - Certified Strategic Business Analyst",
    batch: "BATCH 7",
    type: "CERTIFICATION PROGRAM",
    link: "https://api.whatsapp.com/send/?phone=6281803540000&text=Halo%20LeanCore%20Consulting%2C%20saya%20tertarik%20untuk%20mengetahui%20informasi%20lebih%20lanjut%20mengenai%20program%20CSBA%20%28Certified%20Strategic%20Business%20Analyst%29%20Batch%207.&type=phone_number&app_absent=0",
  },
];

const typeConfig: Record<
  string,
  { dot: string; badge: string; dateBg: string }
> = {
  "CERTIFICATION PROGRAM": {
    dot: "#004276",
    badge: "#004276",
    dateBg: "#004276",
  },
  WEBINAR: { dot: "#0E7490", badge: "#0E7490", dateBg: "#0E7490" },
  "PUBLIC TRAINING": { dot: "#FACC15", badge: "#FACC15", dateBg: "#FACC15" },
  WORKSHOP: { dot: "#D69B78", badge: "#D69B78", dateBg: "#D69B78" },
};

const services = [
  {
    title: "Business Advisor",
    image: "/business-advisor.png",
    slug: "businessAdvisor",
  },
  {
    title: "International Certification",
    image: "/international-certification.png",
    slug: "internationalCertification",
  },
  {
    title: "Workshop & Training",
    image: "/workshop-training.png",
    slug: "workshopTraining",
  },
  { title: "Mini MBA", image: "/mini-mba.png", slug: "miniMBA" },
  {
    title: "Research & Publications",
    image: "/research-publications.png",
    slug: "researchPublication",
  },
  // { title: "Data Solution", image: "/data-solution.jpg", slug: "dataSolution" },
];

// ── FEATURED BOOK POPUP CONFIGURATION ──
// Tampilan 1
// const featuredBookPopup = {
//   enabled: true,
//   title: "NEW PUBLICATION",
//   subtitle: "Expand Your Knowledge",
//   book: {
//     slug: "/digital-business-law",
//     image: "/publication/book/LawDig.png",
//     title:
//       "Digital Business Law: Strategi Hukum, Risiko, dan Tata Kelola untuk Bisnis Digital",
//     subtitle: "",
//     description: "",
//   },
//   buttonText: "EXPLORE THE BOOK",
// };

// Tampilan 2
// ── LCC BOOK COLLECTION POPUP ──
const featuredBookPopup = {
  enabled: true,
  title: "LCC BOOK COLLECTION",
  subtitle: "Structured Thinking & Applied References",
  description:
    "Alongside our consulting work, LCC maintains a collection of references that reflect how we approach business, management, and evidence-based decision-making. Drawn from research and advisory practice, these titles offer structured perspectives on the challenges organizations face today. Browse the collection at your own pace and revisit the ideas most relevant to your work.",
  image: "/home/popup/lcc-book-collection.png",
  buttonText: "EXPLORE COLLECTION",
  link: "/publications",
};

export default function About() {
  // State untuk testimonial
  const [tIndex, setTIndex] = useState(0);

  // State untuk Hero Carousel
  const [heroIndex, setHeroIndex] = useState(1);
  const [isHeroResetting, setIsHeroResetting] = useState(false);

  // State untuk Pop up
  const [showBookPopup, setShowBookPopup] = useState(featuredBookPopup.enabled);

  const activeHeroIndex =
    (heroIndex - 1 + heroSlides.length) % heroSlides.length;

  const nextHero = () => {
    if (isHeroResetting) return;
    setHeroIndex((prev) => prev + 1);
  };

  const prevHero = () => {
    if (isHeroResetting) return;
    setHeroIndex((prev) => prev - 1);
  };

  const handleHeroTransitionEnd = (
    event: React.TransitionEvent<HTMLDivElement>,
  ) => {
    if (event.propertyName !== "transform") return;

    if (heroIndex === heroSlides.length + 1) {
      setIsHeroResetting(true);
      setHeroIndex(1);
    } else if (heroIndex === 0) {
      setIsHeroResetting(true);
      setHeroIndex(heroSlides.length);
    }
  };

  useEffect(() => {
    if (!isHeroResetting) return;

    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsHeroResetting(false);
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [isHeroResetting]);

  useEffect(() => {
    const iv = setInterval(
      () => setTIndex((p) => (p + 1) % testimonials.length),
      5000,
    );
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      if (!isHeroResetting) {
        setHeroIndex((prev) => prev + 1);
      }
    }, 7000);

    return () => clearInterval(iv);
  }, [isHeroResetting]);

  useEffect(() => {
    const els = document.querySelectorAll("[data-animate]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.animationPlayState = "running";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const prev = () =>
    setTIndex((p) => (p === 0 ? testimonials.length - 1 : p - 1));
  const next = () => setTIndex((p) => (p + 1) % testimonials.length);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        .home-page {
          font-family: 'DM Sans', sans-serif;
          background: #F8FAFC;
        }

        /* ── HERO ANIMATIONS ── */
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(0.8); }
          50%       { opacity: 1;   transform: scaleY(1); }
        }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.5); opacity: 0; }
        }

        .hero-anim-1 { animation: heroFadeUp 0.65s ease both; animation-delay: 0.05s; }
        .hero-anim-2 { animation: heroFadeUp 0.7s  ease both; animation-delay: 0.18s; }
        .hero-anim-3 { animation: heroFadeUp 0.7s  ease both; animation-delay: 0.3s; }
        .hero-anim-4 { animation: heroFadeUp 0.7s  ease both; animation-delay: 0.42s; }
        .hero-anim-5 { animation: heroFadeUp 0.7s  ease both; animation-delay: 0.54s; }

        /* ── SCROLL ANIMATIONS ── */
        @keyframes fadeUpIn {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-28px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(28px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        [data-animate] {
          animation-fill-mode: both;
          animation-play-state: paused;
          animation-duration: 0.65s;
          animation-timing-function: ease;
        }
        [data-anim="up"]    { animation-name: fadeUpIn; }
        [data-anim="left"]  { animation-name: fadeInLeft; }
        [data-anim="right"] { animation-name: fadeInRight; }
        [data-anim="fade"]  { animation-name: fadeIn; animation-duration: 0.9s; }

        [data-delay="0"] { animation-delay: 0s; }
        [data-delay="1"] { animation-delay: 0.08s; }
        [data-delay="2"] { animation-delay: 0.16s; }
        [data-delay="3"] { animation-delay: 0.24s; }
        [data-delay="4"] { animation-delay: 0.32s; }
        [data-delay="5"] { animation-delay: 0.40s; }
        [data-delay="6"] { animation-delay: 0.48s; }

        /* ── HERO ── */
        .hero-section {
          position: relative;
          height: 680px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background-image: url('/home/hero/home.png');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-color: #004276;
        }

        .hero-bg-track {
          display: flex;
          width: 100%;
          height: 100%;
          transition: transform 1.1s cubic-bezier(0.65, 0, 0.35, 1);
          will-change: transform;
        }

        .hero-bg-slide {
          flex: 0 0 100%;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        @keyframes heroImageSlide {
          from {
            opacity: 0.7;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 42, 78, 0.55) 0%,
            rgba(0, 66, 118, 0.45) 30%,
            rgba(0, 20, 40, 0.60) 80%
          );
          transition: opacity 0.8s ease;
        }
        .hero-grid-tex {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: 0 24px;
          max-width: 860px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .hero-title {
          font-family: 'Roboto', sans-serif;
          font-weight: 800;
          color: #fff;
          line-height: 1.05;
          letter-spacing: -0.02em;
          margin-bottom: 20px;
        }
        .hero-title-sub {
          display: block;
          font-size: clamp(18px, 2.8vw, 36px);
          font-weight: 500;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,);
          margin-bottom: 6px;
        }
        .hero-title-main {
          display: block;
          font-size: clamp(56px, 10vw, 108px);
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #FACC15;
          line-height: 1;
        }
        .hero-tagline {
          font-size: 18px;
          font-weight: 300;
          color: rgba(255,255,255,0.75);
          margin-bottom: 12px;
          letter-spacing: 0.01em;
        }
        .hero-desc {
          font-size: 14px;
          font-weight: 300;
          color: rgba(255,255,255,0.5);
          max-width: 520px;
          margin: 0 auto 40px;
          line-height: 1.8;
        }
        .hero-btns {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .hero-btn-primary {
          background: #FACC15;
          color: #004276;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 12px 28px;
          border: none;
          border-radius: 2px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s, transform 0.2s;
        }
        .hero-btn-primary:hover { background: #FEF08A; transform: translateY(-2px); }
        .hero-btn-secondary {
          background: transparent;
          color: rgba(255,255,255,0.8);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          padding: 12px 28px;
          border: 1px solid rgba(255,255,255,0.25);
          border-radius: 2px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
        }
        .hero-btn-secondary:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.5);
          color: #fff;
        }
        .hero-scroll {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          margin-top: 48px;
        }
        .hero-scroll-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.3);
        }
        .hero-scroll-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, rgba(250,204,21,0.6), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }
        .hero-bottom-fade {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 80px;
          background: linear-gradient(to bottom, transparent, #F8FAFC);
        }

        .hero-arrow {
          position: absolute;
          z-index: 5;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          border: 1px solid rgba(255,255,255,0.4);
          border-radius: 50%;
          background: rgba(0,42,78,0.35);
          color: #fff;
          font-size: 26px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .hero-arrow:hover {
          background: #FACC15;
          color: #004276;
        }

        .hero-arrow-left {
          left: 32px;
        }

        .hero-arrow-right {
          right: 32px;
        }

        .hero-indicators {
          position: absolute;
          z-index: 5;
          bottom: 35px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 9px;
        }

        .hero-dot {
          width: 8px;
          height: 8px;
          border: none;
          border-radius: 20px;
          background: rgba(255,255,255,0.45);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .hero-dot.active {
          width: 26px;
          background: #FACC15;
        }

        @media (max-width: 640px) {
          .hero-arrow-left {
            left: 12px;
          }

          .hero-arrow-right {
            right: 12px;
          }
        }

        /* ── SHARED SECTION STYLES ── */
        .sec-wrap {
          max-width: 1100px;
          margin: 0 auto;
          padding: 80px 48px;
        }
        .sec-eyebrow {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #004276;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        .sec-eyebrow::after {
          content: '';
          display: block;
          width: 36px;
          height: 2px;
          background: #FACC15;
        }
        .sec-title {
          font-family: 'Roboto',;
          font-size: clamp(28px, 3.5vw, 40px);
          font-weight: 700;
          color: #004276;
          margin-bottom: 10px;
        }
        .sec-desc {
          font-size: 14px;
          font-weight: 300;
          color: #64748B;
          max-width: 500px;
          line-height: 1.75;
          margin-bottom: 48px;
        }
        .sec-divider {
          height: 1px;
          background: linear-gradient(to right, #FACC15, #E2E8F0, transparent);
          margin-bottom: 48px;
        }

        /* ── SERVICES GRID ── */
        .services-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: center;
        }
        .service-card {
          position: relative;
          width: calc(33.333% - 11px);
          height: 240px;
          overflow: hidden;
          border-top: 3px solid transparent;
          transition: border-color 0.3s;
          cursor: pointer;
          flex-shrink: 0;
        }
        .service-card:hover { border-top-color: #FACC15; }
        .service-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0,42,78,0.5) 0%, rgba(0,66,118,0.85) 100%);
          transition: opacity 0.3s;
        }
        .service-card:hover .service-card-overlay { opacity: 0.95; }
        .service-card-content {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .service-card-title {
          font-family: 'Roboto',;
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          line-height: 1.3;
        }
        .service-card-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FACC15;
          color: #004276;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          padding: 6px 14px;
          border-radius: 2px;
          text-decoration: none;
          width: fit-content;
          transition: background 0.2s;
        }
        .service-card-btn:hover { background: #FEF08A; }

        /* ── REACH + COMMUNITY WRAPPER ── */
        .reach-community-wrap {
          background: #F8FAFC;
          padding: 0 48px 80px;
        }
        .reach-community-inner {
          max-width: 1000px;
          margin: auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* ── REACH SECTION ── */
        .reach-section {
          background: #004276;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          border: 2px solid #FACC15;
          box-shadow:
            0 0 0 1px rgba(250,204,21,0.15),
            0 12px 50px rgba(0,0,0,0.4),
            0 0 60px rgba(250,204,21,0.08);
        }
        .reach-grid-tex {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
          border-radius: 16px;
        }
        .reach-orb {
          position: absolute;
          width: 500px; height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(250,204,21,0.18) 0%, transparent 70%);
          top: -200px; left: -100px;
          pointer-events: none;
        }

        /* ── ROW 1: header strip ── */
        .reach-row-top {
          position: relative;
         
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 48px 2px 0px;
          
        }

        /* ── ROW 2: 2 kolom kiri konten | kanan gambar ── */
        .reach-body {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: stretch;
          min-height: 100px;
          left: 2% !important;
        }

        
        /* Left column */
        .reach-inner {
          position: relative;
          padding: 15px 100px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          text-align: left;
        }

        /* ── PERKS LIST ── */
        .reach-perks-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 110%;
          margin-bottom: 5px;
          border-bottom: 1px solid rgba(250,204,21,0.2);
        }
       
        .reach-perks-list {
          list-style: none;
          padding: 0;
          margin: 0 0 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }
        .reach-perks-list li {
          font-size: 13px;
          color: rgba(255,255,255,0.8);
          display: flex;
          align-items: center;
          gap: 10px;
          line-height: 1.5;
        }
        .reach-perks-list li .perk-icon {
          color: #4ADE80;
          font-weight: 800;
          font-size: 15px;
          flex-shrink: 0;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(74,222,128,0.15);
          border-radius: 50%;
        }

        /* ── EYEBROW (row 1) ── */
        .reach-eyebrow {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #FACC15;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .reach-eyebrow::before,
        .reach-eyebrow::after {
          content: '';
          display: block;
          width: 20px;
          height: 1px;
          background: #FACC15;
          opacity: 0.5;
        }
        .reach-title {
          font-family: 'Roboto bold',;
          font-size: clamp(30px, 4vw, 45px);
          font-weight: 800;
          color: #fff;
          margin-bottom: 0;
          line-height: 1.2;
        }

       /* ── FREE BADGE ── */
.reach-free-badge {
  display: inline-flex;
  justify-content: center;   /* ✅ center horizontal */
  align-items: center;       /* ✅ center vertical */
  text-align: center;        /* ✅ text di tengah */

  gap: 10px;
  background: linear-gradient(135deg, #FACC15 0%, #F59E0B 100%);
  color: #004276;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.04em;
  padding: 12px 22px;
  border-radius: 8px;
  margin-bottom: 0;
  box-shadow: 0 4px 20px rgba(250,204,21,0.5);
  position: relative;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  line-height: 1; /* ✅ cegah teks turun */
}

.reach-free-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(250,204,21,0.6);
}

.reach-free-badge::before {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: 10px;
  background: linear-gradient(135deg, #FACC15, #F59E0B);
  opacity: 0.3;
  animation: pulse-ring 2s ease-out infinite;
  pointer-events: none;
}

.reach-free-badge-icon {
  font-size: 16px;
  line-height: 1;
  display: flex;
  align-items: center; /* ✅ icon sejajar teks */
}

.reach-sub {
  font-size: 11px;
  color: rgba(255,255,255,0.35);
  margin-top: 12px;
  letter-spacing: 0.02em;
}

        /* ── PHOTO WRAP (right col of row 2) ── */
        .reach-photo-wrap {
          position: relative;
          align-self: stretch;
          overflow: hidden;
          min-height: 280px;
        }
        .reach-photo-wrap img {
          position: absolute !important;
          bottom: 0 !important;
          top: auto !important;
          left: 45% !important;
          transform: translateX(-50%) !important;
          width: auto !important;
          max-width: none !important;
          height: 110% !important;
          object-fit: contain !important;
          object-position: bottom center !important;
        }

        /* ── COMMUNITY ── */
        .community-section {
          position: relative;
          overflow: hidden;
          min-height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          border: 2px solid rgba(250,204,21,0.4);
          box-shadow: 0 12px 50px rgba(0,0,0,0.3);
        }
        .community-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0,42,78,0.88) 0%, rgba(0,66,118,0.78) 50%, rgba(0,94,168,0.88) 100%);
          border-radius: 16px;
        }
        .community-content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: 64px 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .community-eyebrow {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: #FACC15;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .community-eyebrow::before,
        .community-eyebrow::after {
          content: '';
          display: block;
          width: 20px;
          height: 1px;
          background: #FACC15;
          opacity: 0.5;
        }
        .community-title {
          font-family: 'Roboto',;
          font-size: clamp(24px, 3vw, 36px);
          font-weight: 700;
          color: #fff;
          margin-bottom: 14px;
          line-height: 1.2;
        }
        .community-desc {
          font-size: 14px;
          font-weight: 300;
          color: rgba(255,255,255,0.65);
          line-height: 1.75;
          margin-bottom: 28px;
          max-width: 480px;
        }
        .community-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FACC15;
          color: #004276;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 14px 28px;
          border-radius: 8px;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s;
        }
        .community-btn:hover { background: #FEF08A; transform: translateY(-2px); }

        /* ── PROGRAMS ── */
        .programs-section { background: #fff; }
        .programs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          align-items: start;
        }
        .programs-list {
          max-height: 620px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-right: 8px;
          scrollbar-width: thin;
          scrollbar-color: rgba(0,66,118,0.3) transparent;
        }
        .programs-list::-webkit-scrollbar { width: 3px; }
        .programs-list::-webkit-scrollbar-track { background: transparent; }
        .programs-list::-webkit-scrollbar-thumb { background: rgba(0,66,118,0.3); border-radius: 2px; }
        .event-card {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          padding: 16px;
          display: flex;
          gap: 14px;
          align-items: flex-start;
          transition: box-shadow 0.2s, border-color 0.2s;
        }
        .event-card:hover {
          box-shadow: 0 4px 20px rgba(0,66,118,0.08);
          border-color: #FACC15;
        }
        .event-date-box {
          flex-shrink: 0;
          width: 56px; height: 60px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 2px;
          color: #fff;
        }
        .event-date-num {
          font-family: 'Roboto', ;
          font-size: 18px;
          font-weight: 700;
          line-height: 1;
        }
        .event-date-month {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.12em;
          margin-top: 2px;
        }
        .event-body { flex: 1; }
        .event-title {
          font-size: 13px;
          font-weight: 500;
          color: #1E293B;
          line-height: 1.45;
          margin-bottom: 8px;
        }
        .event-badges {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          margin-bottom: 8px;
        }
        .event-badge {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 3px 8px;
          border-radius: 2px;
          color: #fff;
        }
        .event-batch-badge {
          background: #1dc8f3;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 3px 8px;
          border-radius: 2px;
          color: #ffff;
        }
        .event-link {
          font-size: 11px;
          font-weight: 600;
          color: #004276;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          letter-spacing: 0.04em;
          transition: color 0.2s;
        }
        .event-link:hover { color: #FACC15; }
        .programs-right {
          position: relative;
          height: 580px;
          overflow: hidden;
          border-top: 3px solid #FACC15;
        }
        .programs-right-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0,42,78,0.5) 0%, rgba(0,42,78,0.92) 100%);
        }
        .programs-right-content {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 40px 36px;
          color: #fff;
        }
        .programs-right-title {
          font-family: 'Roboto',;
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.25;
        }
        .programs-right-desc {
          font-size: 13px;
          font-weight: 300;
          color: rgba(255,255,255,0.65);
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .programs-right-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #FACC15;
          color: #004276;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 12px 24px;
          border-radius: 2px;
          text-decoration: none;
          transition: background 0.2s;
        }
        .programs-right-btn:hover { background: #FEF08A; }

        /* ── TESTIMONIALS ── */
        .testimonials-section { background: #F8FAFC; }
        .testimonial-card {
          background: #fff;
          border: 1px solid #E2E8F0;
          border-top: 3px solid #004276;
          padding: 52px 48px 40px;
          position: relative;
          max-width: 700px;
          margin: 0 auto;
        }
        .testimonial-quote-mark {
          position: absolute;
          top: 20px; left: 44px;
          font-family: 'Roboto', serif;
          font-size: 80px;
          font-weight: 800;
          color: rgba(0,66,118,0.07);
          line-height: 1;
          user-select: none;
        }
        .testimonial-text {
          font-size: 17px;
          font-weight: 300;
          color: #334155;
          line-height: 1.8;
          font-style: italic;
          margin-bottom: 28px;
          position: relative;
        }
        .testimonial-rule { width: 40px; height: 2px; background: #FACC15; margin-bottom: 20px; }
        .testimonial-name {
          font-family: 'Roboto',;
          font-size: 16px;
          font-weight: 700;
          color: #004276;
        }
        .testimonial-role {
          font-size: 12px;
          font-weight: 400;
          color: #94A3B8;
          margin-top: 4px;
          letter-spacing: 0.02em;
        }
        .testimonial-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 32px;
        }
        .testimonial-arrow {
          width: 40px; height: 40px;
          background: #fff;
          border: 1px solid #E2E8F0;
          border-radius: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          cursor: pointer;
          color: #004276;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
        }
        .testimonial-arrow:hover {
          background: #004276;
          border-color: #004276;
          color: #FACC15;
        }
        .testimonial-dots { display: flex; gap: 6px; }
        .testimonial-dot {
          height: 6px;
          border-radius: 3px;
          background: #E2E8F0;
          transition: width 0.3s, background 0.3s;
          width: 6px;
          cursor: pointer;
        }
        .testimonial-dot.active { width: 24px; background: #004276; }


        /* ── INDUSTRY RECOGNITION ── */

        .recognition-section {
          background: #F8FAFC;
          padding: 55px 48px 65px;
        }

        .recognition-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .recognition-header {
          margin-bottom: 22px;
        }

        .recognition-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #004276;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          margin-bottom: 9px;
        }

        .recognition-eyebrow::after {
          content: "";
          width: 30px;
          height: 2px;
          background: #D6AE42;
        }

        .recognition-title {
          font-size: clamp(24px, 3vw, 32px);
          font-weight: 700;
          color: #004276;
          margin-bottom: 7px;
        }

        .recognition-subtitle {
          font-size: 13px;
          color: #64748B;
          line-height: 1.7;
        }

        .recognition-card {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 10px;
          padding: 24px 26px;
          transition: box-shadow 0.25s ease,
                      transform 0.25s ease;
        }

        .recognition-card:hover {
          box-shadow: 0 8px 25px rgba(0, 66, 118, 0.07);
          transform: translateY(-2px);
        }

        .recognition-top {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .recognition-icon {
          width: 64px;
          height: 64px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #EDF3F8;
          border-radius: 12px;
          color: #004276;
          font-size: 28px;
        }

        .recognition-person {
          flex: 1;
          min-width: 0;
        }

        .recognition-person-name {
          font-size: 17px;
          font-weight: 700;
          color: #1E293B;
          line-height: 1.5;
        }

        .recognition-person-company {
          font-size: 12px;
          color: #64748B;
          margin-top: 4px;
        }

        .recognition-status {
          flex-shrink: 0;
          background: #F8F3E5;
          color: #987323;
          padding: 9px 13px;
          border-radius: 6px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .recognition-divider {
          height: 1px;
          background: #E2E8F0;
          margin: 22px 0;
        }

        .recognition-category {
          font-size: 15px;
          font-weight: 600;
          color: #004276;
          margin-bottom: 12px;
        }

        .recognition-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .recognition-event {
          font-size: 12px;
          color: #64748B;
        }

        .recognition-link {
          color: #004276;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s;
        }

        .recognition-link:hover {
          color: #B58B27;
        }

        @media (max-width: 640px) {
          .recognition-section {
            padding: 42px 24px 50px;
          }

          .recognition-card {
            padding: 20px;
          }

          .recognition-top {
            gap: 12px;
            flex-wrap: wrap;
          }

          .recognition-icon {
            width: 48px;
            height: 48px;
            font-size: 23px;
          }

          .recognition-person-name {
            font-size: 14px;
          }

          .recognition-status {
            padding: 7px 9px;
            font-size: 9px;
          }

          .recognition-bottom {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        // TAMPILAN POP UP 1
        /* ── FEATURED BOOK POPUP ── */
        // @keyframes bookPopupFade {
        //   from { opacity: 0; }
        //   to { opacity: 1; }
        // }

        // @keyframes bookPopupEnter {
        //   from { opacity: 0; transform: translateY(18px) scale(0.97); }
        //   to { opacity: 1; transform: translateY(0) scale(1); }
        // }

        // .book-popup-overlay {
        //   position: fixed;
        //   inset: 0;
        //   z-index: 9999;
        //   background: rgba(0, 0, 0, 0.65);
        //   backdrop-filter: blur(3px);
        //   display: flex;
        //   align-items: center;
        //   justify-content: center;
        //   padding: 20px;
        //   animation: bookPopupFade 0.3s ease;
        // }

        // .book-popup {
        //   position: relative;
        //   width: 100%;
        //   max-width: 650px;
        //   max-height: 85vh;
        //   background: #fff;
        //   display: grid;
        //   grid-template-columns: 0.85fr 1.15fr;
        //   overflow: hidden;
        //   border-radius: 6px;
        //   box-shadow: 0 20px 60px rgba(0,0,0,.3);
        //   animation: bookPopupEnter 0.4s ease;
        // }

        // .book-popup-close {
        //   position: absolute;
        //   top: 12px;
        //   right: 14px;
        //   z-index: 2;
        //   border: none;
        //   background: transparent;
        //   color: #334155;
        //   font-size: 26px;
        //   cursor: pointer;
        // }

        // .book-popup-image {
        //   min-height: 340px;
        //   padding: 28px;
        //   display: flex;
        //   align-items: center;
        //   justify-content: center;
        //   background: linear-gradient(145deg, #002D52, #005A91);
        // }

        // .book-popup-image img {
        //   max-width: 100%;
        //   max-height: 290px;
        //   width: auto;
        //   object-fit: contain;
        //   filter: drop-shadow(0 12px 18px rgba(0,0,0,.3));
        // }

        // .book-popup-content {
        //   padding: 38px 30px;
        //   display: flex;
        //   flex-direction: column;
        //   justify-content: center;
        // }

        // .book-popup-eyebrow {
        //   color: #B58B27;
        //   font-size: 10px;
        //   font-weight: 800;
        //   letter-spacing: .18em;
        //   margin-bottom: 12px;
        // }

        // .book-popup-subtitle {
        //   color: #64748B;
        //   font-size: 12px;
        // }

        // .book-popup-title {
        //   color: #004276;
        //   font-size: 30px;
        //   font-weight: 800;
        //   line-height: 1.15;
        //   margin: 0 0 8px;
        // }

        // .book-popup-book-subtitle {
        //   color: #B58B27;
        //   font-size: 13px;
        //   font-weight: 600;
        // }

        // .book-popup-description {
        //   color: #64748B;
        //   font-size: 13px;
        //   line-height: 1.75;
        //   margin-bottom: 24px;
        // }

        // .book-popup-button {
        //   display: inline-flex;
        //   align-items: center;
        //   justify-content: space-between;
        //   gap: 18px;
        //   width: fit-content;
        //   background: #FACC15;
        //   color: #004276;
        //   padding: 12px 18px;
        //   text-decoration: none;
        //   font-size: 10px;
        //   font-weight: 800;
        //   letter-spacing: .08em;
        // }

        // .book-popup-bottom {
        //   color: #94A3B8;
        //   font-size: 8px;
        //   font-weight: 700;
        //   letter-spacing: .16em;
        //   margin-top: 24px;
        // }

        // @media (max-width: 600px) {
        //   .book-popup {
        //     max-width: 380px;
        //     max-height: 85vh;
        //     grid-template-columns: 1fr;
        //     overflow-y: auto;
        //   }

        //   .book-popup-image {
        //     min-height: 190px;
        //     padding: 20px;
        //   }

        //   .book-popup-image img {
        //     max-height: 160px;
        //     max-width: 120px;
        //   }

        //   .book-popup-content {
        //     padding: 25px;
        //   }
        // }

/* ── LCC BOOK COLLECTION POPUP ── */
.collection-popup-overlay {
  position: fixed; inset: 0; z-index: 9999;
  display: flex; padding: 20px; overflow-y: auto;
  background: rgba(0,20,40,0.72);
  backdrop-filter: blur(6px);
  animation: collectionFade .25s ease;
}
.collection-popup {
  position: relative;
  width: 100%; max-width: 620px; margin: auto;
  padding: 0 32px 28px;
  border-radius: 16px;
  border-top: 6px solid #FACC15;
  overflow: hidden;
  text-align: center;
  background:
    linear-gradient(rgba(0,66,118,.08) 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(90deg, rgba(0,66,118,.08) 1px, transparent 1px) 0 0 / 28px 28px,
    #fff;
  box-shadow: 0 30px 80px rgba(0,10,25,.5);
  animation: collectionEnter .45s cubic-bezier(.22,1,.36,1);
}

/* bagian biru */
.collection-popup-heading,
.collection-popup-subtitle,
.collection-popup-description { margin: 0 -32px; background: #004276; }
.collection-popup-heading {
  padding: 34px 48px 8px; color: #fff;
  font-size: 29px; font-weight: 800; line-height: 1.15;
}
.collection-popup-subtitle { padding: 0 24px 12px; color: #FACC15; font-size: 14px; font-weight: 600; }
.collection-popup-description { padding: 0 52px 26px; color: rgba(255,255,255,.88); font-size: 12.5px; line-height: 1.7; }

/* bagian putih kotak-kotak */
.collection-popup-image { margin: 6px -20px 10px; mix-blend-mode: multiply; }
.collection-popup-image img { display: block; width: 100%; height: auto; max-height: 36vh; object-fit: contain; }

.collection-popup-button {
  position: relative; overflow: hidden;
  display: inline-flex; align-items: center; gap: 12px;
  padding: 10px 10px 10px 26px; border-radius: 999px;
  background: #004276; color: #fff;
  font-size: 12px; font-weight: 700; letter-spacing: .1em; text-decoration: none;
  animation: collectionGlow 2.2s ease-in-out infinite;
  transition: transform .2s;
}
.collection-popup-button:hover { transform: translateY(-3px); }
.collection-popup-button::before {
  content: ""; position: absolute; top: 0; left: -70%;
  width: 45%; height: 100%;
  background: linear-gradient(110deg, transparent, rgba(255,255,255,.35), transparent);
  animation: collectionShine 2.8s ease-in-out infinite;
}
.collection-popup-arrow {
  display: inline-flex; align-items: center; justify-content: center;
  width: 30px; height: 30px; border-radius: 50%;
  background: #FACC15; color: #004276; font-size: 16px;
  animation: collectionArrow 1.2s ease-in-out infinite;
}
.collection-popup-close {
  position: absolute; top: 12px; right: 12px;
  width: 32px; height: 32px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,.4); background: transparent; color: #fff;
  font-size: 20px; line-height: 1; cursor: pointer;
}
.collection-popup-close:hover { background: #FACC15; color: #004276; }

@keyframes collectionFade { from { opacity: 0; } }
@keyframes collectionEnter { from { opacity: 0; transform: translateY(20px) scale(.96); } }
@keyframes collectionGlow {
  0% { box-shadow: 0 0 0 0 rgba(250,204,21,.7); }
  70%, 100% { box-shadow: 0 0 0 12px rgba(250,204,21,0); }
}
@keyframes collectionShine { 0%, 40% { left: -70%; } 100% { left: 140%; } }
@keyframes collectionArrow { 50% { transform: translateX(4px); } }

@media (max-width: 600px) {
  .collection-popup-heading { padding: 52px 40px 8px; font-size: 21px; }
  .collection-popup-description { padding: 0 24px 20px; font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .collection-popup-button, .collection-popup-button::before, .collection-popup-arrow { animation: none; }
}

/* ── FLOATING CONTACT BUTTONS ── */
.floating-actions {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}

.wa-float,
.community-float {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 20px;
  border-radius: 30px;
  color: #fff;
  text-decoration: none;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  box-shadow: 0 5px 20px rgba(0,0,0,0.2);
  transition: transform 0.2s, box-shadow 0.2s;
}

.wa-float {
  background: #25D366;
}

.community-float {
  background: #004276;
  border: 1px solid rgba(214, 174, 66, 0.65);
}

.wa-float:hover,
.community-float:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.25);
}

.wa-float-label,
.community-float-label {
  display: none;
}

/* ── COMMUNITY FLOAT PREMIUM GLOW ── */
.community-float {
  position: relative;
  background: #004276;
  border: 1px solid rgba(214, 174, 66, 0.9);
  animation: communityFloatPulse 2.5s ease-in-out infinite;
  box-shadow:
    0 4px 16px rgba(0,66,118,0.2),
    0 0 12px rgba(214,174,66,0.3);
}

.community-float span:first-child {
  filter: grayscale(1) brightness(0) invert(1);
}

.community-float::before {
  content: "";
  position: absolute;
  inset: -4px;
  border: 1.5px solid rgba(214,174,66,0.8);
  border-radius: 35px;
  box-shadow: 0 0 14px rgba(214,174,66,0.25);
  animation: communitySoftGlow 2.5s ease-out infinite;
  pointer-events: none;
}

@keyframes communityFloatPulse {
  0%, 100% {
    box-shadow:
      0 4px 16px rgba(0,66,118,0.2),
      0 0 8px rgba(214,174,66,0.2);
  }
  50% {
    box-shadow:
      0 5px 22px rgba(0,66,118,0.25),
      0 0 20px rgba(214,174,66,0.5);
  }
}

@keyframes communitySoftGlow {
  0%, 100% {
    opacity: 0.45;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.045);
  }
}

@media (min-width: 768px) {
  .wa-float-label,
  .community-float-label {
    display: inline;
  }
}

@media (max-width: 767px) {
  .floating-actions {
    right: 15px;
    bottom: 18px;
    gap: 10px;
  }

  .wa-float,
  .community-float {
    padding: 12px;
  }
}

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
          .service-card { width: calc(50% - 8px); }
          .programs-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 768px) {
          .reach-community-wrap { padding: 0 24px 56px; }
          .reach-body { grid-template-columns: 1fr; }
          .reach-photo-wrap { display: none; }
          .reach-inner { padding: 28px 24px; }
          .reach-row-top { padding: 36px 24px 24px; }
          .community-content { padding: 48px 32px; }
        }

        @media (max-width: 640px) {
          .sec-wrap { padding: 56px 24px; }
          .service-card { width: 100%; }
        }
      `}</style>

      <div className="home-page">
        {/* ── FEATURED BOOK POPUP ── */}
        {/* ──
        {showBookPopup && featuredBookPopup.enabled && (
          <div
            className="book-popup-overlay"
            onClick={() => setShowBookPopup(false)}
          >
            <div className="book-popup" onClick={(e) => e.stopPropagation()}>
              <button
                className="book-popup-close"
                onClick={() => setShowBookPopup(false)}
                aria-label="Close popup"
              >
                ×
              </button>

              <div className="book-popup-image">
                <img
                  src={featuredBookPopup.book.image}
                  alt={featuredBookPopup.book.title}
                />
              </div>
              <div className="book-popup-content">
                <span className="book-popup-eyebrow">
                  {featuredBookPopup.title}
                </span>
                <p className="book-popup-subtitle">
                  {featuredBookPopup.subtitle}
                </p>
                <h2 className="book-popup-title">
                  {featuredBookPopup.book.title}
                </h2>
                <p className="book-popup-book-subtitle">
                  {featuredBookPopup.book.subtitle}
                </p>
                <p className="book-popup-description">
                  {featuredBookPopup.book.description}
                </p>
                <Link
                  href={`/publications/${featuredBookPopup.book.slug}`}
                  className="book-popup-button"
                  onClick={() => setShowBookPopup(false)}
                >
                  {featuredBookPopup.buttonText}
                  <span>→</span>
                </Link>
                <span className="book-popup-bottom">
                  LEARN MORE. GROW FURTHER.
                </span>
              </div>
            </div>
          </div>
        )}
        ── */}
        {/* ── LCC BOOK COLLECTION POPUP ── */}
        {showBookPopup && featuredBookPopup.enabled && (
          <div
            className="collection-popup-overlay"
            onClick={() => setShowBookPopup(false)}
          >
            <div
              className="collection-popup"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="collection-popup-title"
            >
              <button
                type="button"
                className="collection-popup-close"
                onClick={() => setShowBookPopup(false)}
                aria-label="Close popup"
              >
                ×
              </button>

              <h2
                className="collection-popup-heading"
                id="collection-popup-title"
              >
                {featuredBookPopup.title}
              </h2>
              <p className="collection-popup-subtitle">
                {featuredBookPopup.subtitle}
              </p>
              <p className="collection-popup-description">
                {featuredBookPopup.description}
              </p>

              <div className="collection-popup-image">
                <img src={featuredBookPopup.image} alt="LCC Book Collection" />
              </div>

              <Link
                href={featuredBookPopup.link}
                className="collection-popup-button"
                onClick={() => setShowBookPopup(false)}
              >
                {featuredBookPopup.buttonText}
                <span className="collection-popup-arrow">→</span>
              </Link>
            </div>
          </div>
        )}

        {/* ── HERO ── */}
        <section className="hero-section">
          {/* Background Carousel Track */}
          <div className="hero-bg">
            <div
              className="hero-bg-track"
              onTransitionEnd={handleHeroTransitionEnd}
              style={{
                transform: `translateX(-${heroIndex * 100}%)`,
                transition: isHeroResetting
                  ? "none"
                  : "transform 1.2s cubic-bezier(0.65, 0, 0.35, 1)",
              }}
            >
              {[
                heroSlides[heroSlides.length - 1],
                ...heroSlides,
                heroSlides[0],
              ].map((slide, index) => (
                <div
                  key={index}
                  className="hero-bg-slide"
                  style={{
                    backgroundImage: `url('${slide.image}')`,
                  }}
                />
              ))}
            </div>
          </div>

          {heroSlides[activeHeroIndex].showOverlay && (
            <div className="hero-overlay" />
          )}

          {heroSlides[activeHeroIndex].showGrid && (
            <div className="hero-grid-tex" />
          )}

          {/* Hero Content */}
          {(heroSlides[activeHeroIndex].subtitle ||
            heroSlides[activeHeroIndex].title ||
            heroSlides[activeHeroIndex].description ||
            heroSlides[activeHeroIndex].button1 ||
            heroSlides[activeHeroIndex].button2) && (
            <div className="hero-content" key={activeHeroIndex}>
              {(heroSlides[activeHeroIndex].subtitle ||
                heroSlides[activeHeroIndex].title) && (
                <h1 className="hero-title hero-anim-2">
                  {heroSlides[activeHeroIndex].subtitle && (
                    <span className="hero-title-sub">
                      {heroSlides[activeHeroIndex].subtitle}
                    </span>
                  )}

                  {heroSlides[activeHeroIndex].title && (
                    <span className="hero-title-main">
                      {heroSlides[activeHeroIndex].title}
                    </span>
                  )}
                </h1>
              )}

              {heroSlides[activeHeroIndex].description && (
                <p className="hero-tagline hero-anim-3">
                  {heroSlides[activeHeroIndex].description}
                </p>
              )}

              {(heroSlides[activeHeroIndex].button1 ||
                heroSlides[activeHeroIndex].button2) && (
                <div className="hero-btns hero-anim-5">
                  {heroSlides[activeHeroIndex].button1 &&
                    heroSlides[activeHeroIndex].link1 && (
                      <Link
                        href={heroSlides[activeHeroIndex].link1}
                        className="hero-btn-primary"
                      >
                        {heroSlides[activeHeroIndex].button1} →
                      </Link>
                    )}

                  {heroSlides[activeHeroIndex].button2 &&
                    heroSlides[activeHeroIndex].link2 && (
                      <Link
                        href={heroSlides[activeHeroIndex].link2}
                        className="hero-btn-secondary"
                      >
                        {heroSlides[activeHeroIndex].button2}
                      </Link>
                    )}
                </div>
              )}

              <div className="hero-scroll hero-anim-5">
                <span className="hero-scroll-label">SCROLL TO EXPLORE</span>
                <div className="hero-scroll-line" />
              </div>
            </div>
          )}

          {/* Previous */}
          <button
            className="hero-arrow hero-arrow-left"
            onClick={prevHero}
            aria-label="Previous slide"
          >
            &#8249;
          </button>

          {/* Next */}
          <button
            className="hero-arrow hero-arrow-right"
            onClick={nextHero}
            aria-label="Next slide"
          >
            &#8250;
          </button>

          {/* Indicators */}
          <div className="hero-indicators">
            {heroSlides.map((slide, index) => (
              <button
                key={index}
                className={`hero-dot ${activeHeroIndex === index ? "active" : ""}`}
                onClick={() => {
                  if (isHeroResetting) return;
                  setHeroIndex(index + 1);
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="hero-bottom-fade" />
        </section>

        {/* ── INDUSTRY RECOGNITION ── */}

        <section className="recognition-section">
          <div className="recognition-container">
            {/* Section Header */}
            <div
              className="recognition-header"
              data-animate
              data-anim="up"
              data-delay="0"
            >
              <p className="recognition-eyebrow">RECOGNITION</p>

              <h2 className="recognition-title">Industry Recognition</h2>

              <p className="recognition-subtitle">
                Recognizing professional contributions and industry
                achievements.
              </p>
            </div>

            {/* Recognition Card */}
            <div
              className="recognition-card"
              data-animate
              data-anim="up"
              data-delay="1"
            >
              <div className="recognition-top">
                <div className="recognition-icon">
                  <span>♙</span>
                </div>

                <div className="recognition-person">
                  <p className="recognition-person-name">
                    Prof. Dr. Timotius Febry Christian
                  </p>

                  <p className="recognition-person-company">
                    LeanCore Consulting
                  </p>
                </div>

                <span className="recognition-status">NOMINEE</span>
              </div>

              <div className="recognition-divider" />

              <p className="recognition-category">
                Innovation Leader of the Year
              </p>

              <div className="recognition-bottom">
                <p className="recognition-event">
                  LogiSYM Indonesia Awards 2026
                </p>

                <a
                  href="https://logisym.org/events/logisym-awards-indonesia-2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="recognition-link"
                >
                  Learn more ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section style={{ background: "#F8FAFC" }}>
          <div className="sec-wrap">
            <p
              className="sec-eyebrow"
              data-animate
              data-anim="up"
              data-delay="0"
            >
              WHAT WE OFFER
            </p>
            <h2
              className="sec-title"
              data-animate
              data-anim="up"
              data-delay="1"
            >
              Our Services
            </h2>
            <p className="sec-desc" data-animate data-anim="up" data-delay="2">
              Business consulting, industry certifications, training workshops,
              mini MBA programs, research publications, and data solutions.
            </p>
            <div
              className="sec-divider"
              data-animate
              data-anim="fade"
              data-delay="3"
            />
            <div className="services-grid">
              {services.map((s, i) => (
                <div
                  key={s.slug}
                  className="service-card"
                  data-animate
                  data-anim="up"
                  data-delay={String((i % 3) + 1)}
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover"
                    style={{ transition: "transform 0.5s" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                  <div className="service-card-overlay" />
                  <div className="service-card-content">
                    <h3 className="service-card-title">{s.title}</h3>
                    <Link
                      href={`/services/${s.slug}`}
                      className="service-card-btn"
                    >
                      LEARN MORE →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── REACH OUT + COMMUNITY ── */}
        <div className="reach-community-wrap">
          <div className="reach-community-inner">
            {/* REACH OUT */}
            <section
              className="reach-section"
              data-animate
              data-anim="up"
              data-delay="0"
            >
              <div className="reach-grid-tex" />
              <div className="reach-orb" />

              {/* ── ROW 1: Header centered ── */}
              <div className="reach-row-top">
                <p className="reach-eyebrow">FREE CONSULTATION</p>
                <h2 className="reach-title">Reach Out to Us</h2>
              </div>

              {/* ── ROW 2: Kiri konten | Kanan gambar ── */}
              <div className="reach-body">
                {/* Kolom Kiri */}
                <div className="reach-inner">
                  <div className="reach-perks-header"></div>

                  <ul className="reach-perks-list">
                    <li>
                      <span className="perk-icon">✓</span>
                      1-hour session with an experienced consultant
                    </li>
                    <li>
                      <span className="perk-icon">✓</span>
                      Strategies tailored to your organization
                    </li>
                    <li>
                      <span className="perk-icon">✓</span>
                      No commitment, no hidden fees
                    </li>
                  </ul>

                  <a
                    href="https://wa.me/6281803540000?text=Halo%20LeanCore,%20saya%20ingin%20konsultasi%20gratis."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="reach-free-badge"
                  >
                    <span className="reach-free-badge-icon">🎁</span>
                    FREE 1-Hour Online Consultation
                  </a>
                  <p className="reach-sub">
                    No credit card required &nbsp;·&nbsp; Response within 24
                    hours
                  </p>
                </div>

                {/* Kolom Kanan — Gambar */}
                <div className="reach-photo-wrap">
                  <Image
                    src="/reach.png"
                    alt="Reach Out"
                    fill
                    sizes="420px"
                    className="object-contain object-bottom"
                    priority
                  />
                </div>
              </div>
            </section>

            {/* COMMUNITY */}
            <section
              className="community-section"
              data-animate
              data-anim="up"
              data-delay="1"
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <Image
                  src="/team.jpg"
                  alt="Team"
                  fill
                  className="object-cover"
                  style={{ transform: "scale(1.05)" }}
                  priority
                />
              </div>
              <div className="community-overlay" />
              <div className="community-content">
                <p className="community-eyebrow">JOIN US</p>
                <h2 className="community-title">Join Our Community</h2>
                <p className="community-desc">
                  Stay updated with program launches, exclusive insights, and
                  professional networking opportunities.
                </p>
                <a
                  href="https://chat.whatsapp.com/JFCQDPXTYnz6X6t1WImwQG?mode=gi_t"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="community-btn"
                >
                  JOIN WHATSAPP COMMUNITY →
                </a>
              </div>
            </section>
          </div>
        </div>

        {/* ── PROGRAMS ── */}
        <section className="programs-section">
          <div className="sec-wrap">
            <p
              className="sec-eyebrow"
              data-animate
              data-anim="up"
              data-delay="0"
            >
              SCHEDULE
            </p>
            <h2
              className="sec-title"
              data-animate
              data-anim="up"
              data-delay="1"
            >
              Upcoming Programs 2026
            </h2>
            <p className="sec-desc" data-animate data-anim="up" data-delay="2">
              Browse our upcoming certifications, webinars, and public training
              events.
            </p>
            <div
              className="sec-divider"
              data-animate
              data-anim="fade"
              data-delay="3"
            />

            <div className="programs-grid">
              <div
                className="programs-list"
                data-animate
                data-anim="left"
                data-delay="2"
              >
                {events.map((ev, i) => {
                  const cfg = typeConfig[ev.type] ?? {
                    dot: "#004276",
                    badge: "#004276",
                    dateBg: "#004276",
                  };
                  return (
                    <div key={i} className="event-card">
                      <div
                        className="event-date-box"
                        style={{ background: cfg.dateBg }}
                      >
                        <span className="event-date-num">{ev.date}</span>
                        <span className="event-date-month">{ev.month}</span>
                      </div>
                      <div className="event-body">
                        <p className="event-title">{ev.title}</p>
                        <div className="event-badges">
                          {ev.batch && (
                            <span className="event-batch-badge">
                              {ev.batch}
                            </span>
                          )}
                          <span
                            className="event-badge"
                            style={{ background: cfg.badge }}
                          >
                            {ev.type}
                          </span>
                        </div>
                        <a
                          href={ev.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="event-link"
                        >
                          VIEW DETAIL →
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className="programs-right"
                data-animate
                data-anim="right"
                data-delay="3"
              >
                <Image
                  src="/upcomingClass.png"
                  alt="Upcoming Class"
                  fill
                  className="object-cover"
                />
                <div className="programs-right-overlay" />
                <div className="programs-right-content">
                  <h3 className="programs-right-title">
                    Check & Download the 2026 Schedule
                  </h3>
                  <p className="programs-right-desc">
                    Dont miss your opportunity to join our upcoming programs.
                    Review the complete 2026 schedule and download the full
                    calendar today.
                  </p>
                  <a
                    href="https://drive.google.com/file/d/1gpBMe6_-kKxUOnoK_cISSwGq9MvImEDC/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="programs-right-btn"
                  >
                    CHECK SCHEDULE →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="testimonials-section">
          <div className="sec-wrap">
            <p
              className="sec-eyebrow"
              data-animate
              data-anim="up"
              data-delay="0"
            >
              TESTIMONIALS
            </p>
            <h2
              className="sec-title"
              data-animate
              data-anim="up"
              data-delay="1"
            >
              Client Testimonials
            </h2>
            <p className="sec-desc" data-animate data-anim="up" data-delay="2">
              Hear from professionals who transformed their career and
              organizations.
            </p>
            <div
              className="sec-divider"
              data-animate
              data-anim="fade"
              data-delay="3"
            />

            <div data-animate data-anim="up" data-delay="3">
              <div className="testimonial-card">
                <span className="testimonial-quote-mark">"</span>
                <p className="testimonial-text">{testimonials[tIndex].text}</p>
                <div className="testimonial-rule" />
                <p className="testimonial-name">{testimonials[tIndex].name}</p>
                <p className="testimonial-role">{testimonials[tIndex].role}</p>
              </div>
              <div className="testimonial-controls">
                <button className="testimonial-arrow" onClick={prev}>
                  ←
                </button>
                <div className="testimonial-dots">
                  {testimonials.map((_, i) => (
                    <div
                      key={i}
                      className={`testimonial-dot${i === tIndex ? " active" : ""}`}
                      onClick={() => setTIndex(i)}
                    />
                  ))}
                </div>
                <button className="testimonial-arrow" onClick={next}>
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── FLOATING CONTACT BUTTONS ── */}
        <div className="floating-actions">
          {/* WHATSAPP CHAT */}
          <a
            href="https://wa.me/6281803540000?text=Halo%20LeanCore%20Consulting,%20saya%20ingin%20informasi%20lebih%20lanjut."
            target="_blank"
            rel="noopener noreferrer"
            className="wa-float"
          >
            <img
              src="/wa.svg"
              alt="WhatsApp"
              width={18}
              height={18}
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <span className="wa-float-label">CHAT VIA WHATSAPP</span>
          </a>

          {/* JOIN COMMUNITY */}
          <a
            href="https://chat.whatsapp.com/JFCQDPXTYnz6X6t1WImwQG?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
            className="community-float"
          >
            <span>👥</span>
            <span className="community-float-label">JOIN OUR COMMUNITY</span>
          </a>
        </div>
      </div>
    </>
  );
}
