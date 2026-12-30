"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { publicationsContent } from "@/lib/publications-content";

const typeLabels: Record<string, string> = {
  BOOK: "Books",
  JOURNAL: "Journals",
  RESEARCH: "Research",
  ARTICLE: "Articles",
  REPORT: "Reports",
};

export default function PublicationPage() {
  const [activeType, setActiveType] = useState("ALL");
  const [search, setSearch] = useState("");

  // Get available publication types
  const availableTypes = Array.from(
    new Set(publicationsContent.map((item) => item.type)),
  );

  const filters = ["ALL", ...availableTypes];

  // Search and filter publications
  const filteredPublications = useMemo(() => {
    return publicationsContent.filter((item) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(keyword) ||
        item.authors.join(" ").toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword);

      const matchesType = activeType === "ALL" || item.type === activeType;

      return matchesSearch && matchesType;
    });
  }, [search, activeType]);

  const bookCount = publicationsContent.filter(
    (item) => item.type === "BOOK",
  ).length;

  const typeCount = availableTypes.length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');

        :root {
          --pub-navy: #004276;
          --pub-navy-dark: #002d52;
          --pub-navy-light: #005a9e;
          --pub-gold: #FACC15;
          --pub-white: #FFFFFF;
          --pub-off-white: #F8FAFC;
          --pub-gray-100: #F1F5F9;
          --pub-gray-200: #E2E8F0;
          --pub-gray-500: #64748B;
          --pub-gray-700: #334155;
        }

        .publication-page {
          font-family: 'DM Sans', sans-serif;
          background: var(--pub-off-white);
          color: var(--pub-gray-700);
          min-height: 100vh;
        }

        .publication-page * {
          box-sizing: border-box;
        }

        /* HERO */

        .publication-hero {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 85% 20%,
              rgba(250,204,21,.14),
              transparent 30%
            ),
            linear-gradient(
              135deg,
              #001d38 0%,
              #004276 55%,
              #002d52 100%
            );
          padding: 115px 24px 105px;
          text-align: center;
          color: white;
        }

        .publication-hero-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .publication-hero-accent {
          position: absolute;
          width: 550px;
          height: 550px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.08);
          top: -280px;
          right: -100px;
          pointer-events: none;
        }

        .publication-hero-accent::after {
          content: '';
          position: absolute;
          inset: 40px;
          border: 1px solid rgba(250,204,21,.15);
          border-radius: 50%;
        }

        .publication-hero-content {
          position: relative;
          max-width: 850px;
          margin: 0 auto;
        }

        .publication-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: var(--pub-gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .22em;
          margin-bottom: 27px;
        }

        .publication-eyebrow::before,
        .publication-eyebrow::after {
          content: '';
          display: block;
          width: 30px;
          height: 1px;
          background: var(--pub-gold);
          opacity: .6;
        }

        .publication-hero-title {
          font-size: clamp(45px, 7vw, 78px);
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -.035em;
          color: white;
          margin: 0 0 22px;
        }

        .publication-hero-title span {
          color: var(--pub-gold);
        }

        .publication-hero-description {
          max-width: 580px;
          margin: 0 auto;
          font-size: 15px;
          line-height: 1.8;
          font-weight: 300;
          color: rgba(255,255,255,.7);
        }

        .publication-stats {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 42px;
          margin-top: 48px;
        }

        .publication-stat {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .publication-stat strong {
          font-size: 27px;
          color: var(--pub-gold);
          font-weight: 800;
        }

        .publication-stat span {
          font-size: 9px;
          letter-spacing: .15em;
          color: rgba(255,255,255,.55);
        }

        .publication-stat-divider {
          width: 1px;
          height: 38px;
          background: rgba(255,255,255,.2);
        }

        .publication-hero-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 45px;
          background: linear-gradient(
            to bottom,
            transparent,
            var(--pub-off-white)
          );
        }

        /* MAIN CONTENT */

        .publication-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 35px;
        }

        .publication-section-header {
          padding: 70px 0 35px;
        }

        .publication-section-eyebrow {
          color: var(--pub-navy-light);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .2em;
          margin-bottom: 12px;
        }

        .publication-section-title {
          color: var(--pub-navy);
          font-size: clamp(30px, 4vw, 45px);
          font-weight: 800;
          line-height: 1.2;
          margin: 0 0 13px;
        }

        .publication-section-description {
          color: var(--pub-gray-500);
          font-size: 14px;
          line-height: 1.75;
          max-width: 530px;
        }

        .publication-section-rule {
          height: 1px;
          margin-top: 35px;
          background: linear-gradient(
            to right,
            var(--pub-gold),
            var(--pub-gray-200),
            transparent
          );
        }

        /* TOOLBAR */

        .publication-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
          padding: 5px 0 35px;
        }

        .publication-search {
          display: flex;
          align-items: center;
          gap: 11px;
          width: 290px;
          padding: 12px 15px;
          background: white;
          border: 1px solid var(--pub-gray-200);
          border-radius: 3px;
          transition: border .2s;
        }

        .publication-search:focus-within {
          border-color: var(--pub-navy);
        }

        .publication-search-icon {
          color: var(--pub-gray-500);
          font-size: 19px;
        }

        .publication-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-family: inherit;
          font-size: 12px;
          color: var(--pub-navy);
        }

        .publication-search input::placeholder {
          color: #94A3B8;
        }

        .publication-filters {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .publication-filter {
          background: white;
          border: 1px solid var(--pub-gray-200);
          padding: 10px 15px;
          font-family: inherit;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .07em;
          color: var(--pub-gray-500);
          cursor: pointer;
          transition: all .2s;
        }

        .publication-filter:hover,
        .publication-filter.active {
          background: var(--pub-navy);
          color: white;
          border-color: var(--pub-navy);
        }

        .publication-results {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 20px;
          color: var(--pub-gray-500);
          font-size: 11px;
        }

        .publication-results strong {
          color: var(--pub-navy);
        }

        /* PUBLICATION GRID */

        .publication-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 30px 24px;
          padding-bottom: 90px;
        }

        .publication-card {
          background: white;
          border: 1px solid var(--pub-gray-200);
          border-radius: 3px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          text-decoration: none;
          transition:
            transform .3s ease,
            box-shadow .3s ease;
        }

        .publication-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 38px rgba(0,66,118,.13);
        }

        .publication-cover {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          background: var(--pub-gray-100);
          overflow: hidden;
          padding: 20px;
        }

        .publication-cover img {
          object-fit: contain;
          transition: transform .4s ease;
        }

        .publication-card:hover .publication-cover img {
          transform: scale(1.045);
        }

        .publication-type {
          position: absolute;
          top: 13px;
          left: 13px;
          z-index: 2;
          background: var(--pub-gold);
          color: var(--pub-navy);
          padding: 5px 10px;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: .1em;
          border-radius: 2px;
        }

        .publication-info {
          padding: 19px 18px 21px;
          display: flex;
          flex-direction: column;
          flex: 1;
          border-top: 3px solid var(--pub-gold);
        }

        .publication-category {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .1em;
          color: var(--pub-navy-light);
          margin-bottom: 10px;
          text-transform: uppercase;
        }

        .publication-card-title {
          font-size: 16px;
          font-weight: 800;
          color: var(--pub-navy);
          line-height: 1.4;
          margin: 0 0 7px;
        }

        .publication-card-subtitle {
          font-size: 11px;
          color: var(--pub-gray-500);
          line-height: 1.5;
          margin-bottom: 10px;
        }

        .publication-author {
          font-size: 10px;
          line-height: 1.6;
          color: var(--pub-gray-500);
          margin-top: auto;
          padding-top: 10px;
        }

        .publication-card-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 18px;
          padding-top: 13px;
          border-top: 1px solid var(--pub-gray-200);
          color: var(--pub-navy);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .1em;
        }

        .publication-card-arrow {
          font-size: 16px;
          transition: transform .2s;
        }

        .publication-card:hover .publication-card-arrow {
          transform: translateX(5px);
          color: #CA8A04;
        }

        /* EMPTY STATE */

        .publication-empty {
          grid-column: 1 / -1;
          text-align: center;
          padding: 75px 20px;
          background: white;
          border: 1px solid var(--pub-gray-200);
        }

        .publication-empty h3 {
          color: var(--pub-navy);
          font-size: 20px;
          margin-bottom: 10px;
        }

        .publication-empty p {
          color: var(--pub-gray-500);
          font-size: 13px;
        }

        .publication-reset {
          margin-top: 20px;
          padding: 10px 20px;
          background: var(--pub-navy);
          color: white;
          border: none;
          cursor: pointer;
          font-family: inherit;
          font-size: 10px;
          font-weight: 700;
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {
          .publication-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .publication-hero {
            padding: 85px 22px 85px;
          }

          .publication-hero-title {
            font-size: 45px;
          }

          .publication-stats {
            gap: 20px;
          }

          .publication-stat strong {
            font-size: 22px;
          }

          .publication-stat span {
            font-size: 8px;
          }

          .publication-container {
            padding: 0 22px;
          }

          .publication-section-header {
            padding-top: 50px;
          }

          .publication-toolbar {
            align-items: stretch;
          }

          .publication-search {
            width: 100%;
          }

          .publication-filters {
            width: 100%;
          }

          .publication-filter {
            flex: 1;
            text-align: center;
          }

          .publication-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px 13px;
          }

          .publication-info {
            padding: 14px 12px;
          }

          .publication-card-title {
            font-size: 14px;
          }

          .publication-card-subtitle {
            font-size: 10px;
          }
        }

        @media (max-width: 380px) {
          .publication-grid {
            grid-template-columns: 1fr;
          }

          .publication-cover {
            aspect-ratio: 4 / 4.5;
          }
        }
      `}</style>

      <main className="publication-page">
        {/* HERO SECTION */}

        <section className="publication-hero">
          <div className="publication-hero-overlay" />
          <div className="publication-hero-accent" />

          <div className="publication-hero-content">
            <p className="publication-eyebrow">
              KNOWLEDGE • RESEARCH • PUBLICATION
            </p>

            <h1 className="publication-hero-title">
              Knowledge &amp;
              <br />
              <span>Publications</span>
            </h1>

            <p className="publication-hero-description">
              Explore our collection of books, research, and publications
              covering supply chain management, logistics, business, and
              operational excellence. Knowledge that inspires better decisions.
            </p>

            <div className="publication-stats">
              <div className="publication-stat">
                <strong>
                  {String(publicationsContent.length).padStart(2, "0")}
                </strong>
                <span>PUBLICATIONS</span>
              </div>

              <div className="publication-stat-divider" />

              <div className="publication-stat">
                <strong>{String(typeCount).padStart(2, "0")}</strong>
                <span>PUBLICATION TYPES</span>
              </div>
            </div>
          </div>

          <div className="publication-hero-bottom" />
        </section>

        {/* PUBLICATION CATALOG */}

        <section className="publication-container">
          <div className="publication-section-header">
            <p className="publication-section-eyebrow">EXPLORE OUR KNOWLEDGE</p>

            <h2 className="publication-section-title">
              Publication Collection
            </h2>

            <p className="publication-section-description">
              Discover valuable references, research, and publications developed
              to expand knowledge and support professional growth.
            </p>

            <div className="publication-section-rule" />
          </div>

          {/* SEARCH & FILTER */}

          <div className="publication-toolbar">
            <div className="publication-search">
              <span className="publication-search-icon">⌕</span>

              <input
                type="text"
                placeholder="Search publications or authors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="publication-filters">
              {filters.map((type) => (
                <button
                  key={type}
                  className={`publication-filter ${
                    activeType === type ? "active" : ""
                  }`}
                  onClick={() => setActiveType(type)}
                >
                  {type === "ALL"
                    ? "ALL PUBLICATIONS"
                    : typeLabels[type] || type}
                </button>
              ))}
            </div>
          </div>

          {/* RESULTS */}

          <div className="publication-results">
            <span>
              Showing <strong>{filteredPublications.length}</strong>{" "}
              publications
            </span>

            <span>
              {activeType === "ALL"
                ? "All Categories"
                : typeLabels[activeType] || activeType}
            </span>
          </div>

          {/* PUBLICATION CARDS */}

          <div className="publication-grid">
            {filteredPublications.length > 0 ? (
              filteredPublications.map((item) => (
                <Link
                  key={item.slug}
                  href={`/publications/${item.slug}`}
                  className="publication-card"
                >
                  <div className="publication-cover">
                    <span className="publication-type">
                      {typeLabels[item.type] || item.type}
                    </span>

                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 700px) 50vw, 25vw"
                    />
                  </div>

                  <div className="publication-info">
                    <p className="publication-category">{item.category}</p>

                    <h3 className="publication-card-title">{item.title}</h3>
                    {/* 
                    {item.subtitle && (
                      <p className="publication-card-subtitle">
                        {item.subtitle}
                      </p>
                    )} */}

                    <p className="publication-author">
                      {item.authors.length > 0
                        ? `By ${item.authors.join(", ")}`
                        : "Publication"}
                      {" · "}
                      {item.year || "N/A"}
                    </p>

                    <div className="publication-card-cta">
                      <span>EXPLORE PUBLICATION</span>
                      <span className="publication-card-arrow">→</span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="publication-empty">
                <h3>No Publications Found</h3>

                <p>We couldnt find any publications matching your search.</p>

                <button
                  className="publication-reset"
                  onClick={() => {
                    setSearch("");
                    setActiveType("ALL");
                  }}
                >
                  CLEAR FILTERS
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
