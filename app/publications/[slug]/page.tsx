"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { publicationsContent } from "@/lib/publications-content";

export default function PublicationDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const publication = publicationsContent.find((item) => item.slug === slug);

  if (!publication) {
    return (
      <main className="publication-not-found">
        <h1>Publication Not Found</h1>
        <p>The publication you are looking for does not exist.</p>
        <Link href="/publications">Back to Publications</Link>
      </main>
    );
  }

  const typeLabels: Record<string, string> = {
    BOOK: "Book",
    JOURNAL: "Journal",
    RESEARCH: "Research",
    ARTICLE: "Article",
    REPORT: "Report",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');

        .publication-detail {
          --navy: #004276;
          --navy-dark: #002d52;
          --navy-light: #005a9e;
          --gold: #FACC15;
          --off-white: #F8FAFC;
          --gray-200: #E2E8F0;
          --gray-500: #64748B;
          --gray-700: #334155;

          font-family: 'DM Sans', sans-serif;
          background: var(--off-white);
          min-height: 100vh;
          color: var(--gray-700);
        }

        .publication-detail * {
          box-sizing: border-box;
        }

        /* HERO */

        .detail-hero {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 85% 20%,
              rgba(250,204,21,.12),
              transparent 30%
            ),
            linear-gradient(
              135deg,
              #001d38 0%,
              #004276 55%,
              #002d52 100%
            );
          padding: 65px 25px 70px;
          color: white;
        }

        .detail-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          opacity: .06;
          background-image:
            linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px);
          background-size: 45px 45px;
        }

        .detail-hero-content {
          position: relative;
          max-width: 1150px;
          margin: auto;
        }

        .detail-breadcrumb {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          font-size: 11px;
          color: rgba(255,255,255,.6);
          margin-bottom: 35px;
        }

        .detail-breadcrumb a {
          color: rgba(255,255,255,.7);
          text-decoration: none;
          transition: color .2s;
        }

        .detail-breadcrumb a:hover {
          color: var(--gold);
        }

        .detail-breadcrumb span:last-child {
          color: var(--gold);
        }

        .detail-hero-label {
          color: var(--gold);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .2em;
          margin-bottom: 15px;
          text-transform: uppercase;
        }

        .detail-hero-title {
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -.025em;
          max-width: 850px;
          color: white;
          margin: 0;
        }

        .detail-hero-subtitle {
          font-size: 15px;
          color: rgba(255,255,255,.65);
          margin-top: 15px;
          font-weight: 300;
        }

        /* MAIN */

        .detail-container {
          max-width: 1150px;
          margin: auto;
          padding: 70px 35px 100px;
        }

        .detail-layout {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 75px;
          align-items: start;
        }

        /* BOOK COVER */

        .detail-cover-column {
          position: sticky;
          top: 35px;
        }

        .detail-cover {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 4;
          background: white;
          padding: 22px;
          box-shadow: 0 15px 40px rgba(0,45,82,.12);
          border: 1px solid var(--gray-200);
        }

        .detail-cover img {
          object-fit: contain;
        }

        .detail-cover-caption {
          text-align: center;
          color: var(--gray-500);
          font-size: 10px;
          letter-spacing: .12em;
          margin-top: 18px;
          font-weight: 600;
        }

        .detail-back {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--navy);
          text-decoration: none;
          font-size: 11px;
          font-weight: 700;
          margin-top: 30px;
          transition: color .2s;
        }

        .detail-back:hover {
          color: #CA8A04;
        }

        /* INFORMATION */

        .detail-info {
          min-width: 0;
        }

        .detail-category {
          display: inline-block;
          background: rgba(250,204,21,.18);
          color: var(--navy);
          border-left: 3px solid var(--gold);
          padding: 8px 13px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .12em;
          margin-bottom: 22px;
          text-transform: uppercase;
        }

        .detail-title {
          color: var(--navy);
          font-size: clamp(28px, 4vw, 39px);
          font-weight: 800;
          line-height: 1.2;
          margin: 0 0 10px;
        }

        .detail-subtitle {
          color: var(--gray-500);
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 25px;
        }

        .detail-description-heading {
          color: var(--navy);
          font-size: 17px;
          font-weight: 800;
          margin: 35px 0 15px;
        }

        .detail-description {
          color: var(--gray-500);
          font-size: 13px;
          line-height: 1.9;
          white-space: pre-line;
        }

        /* METADATA */

        .detail-metadata {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          border-top: 1px solid var(--gray-200);
          border-left: 1px solid var(--gray-200);
          margin-top: 35px;
        }

        .detail-meta-item {
          padding: 17px 18px;
          border-right: 1px solid var(--gray-200);
          border-bottom: 1px solid var(--gray-200);
          background: white;
          min-width: 0;
        }

        .detail-meta-label {
          display: block;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .12em;
          color: var(--gray-500);
          margin-bottom: 8px;
          text-transform: uppercase;
        }

        .detail-meta-value {
          display: block;
          color: var(--navy);
          font-size: 12px;
          font-weight: 700;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        /* PURCHASE */

        .detail-purchase {
          margin-top: 35px;
          padding: 27px;
          background: white;
          border: 1px solid var(--gray-200);
          border-left: 4px solid var(--gold);
        }

        .detail-purchase h3 {
          color: var(--navy);
          font-size: 17px;
          font-weight: 800;
          margin: 0 0 9px;
        }

        .detail-purchase p {
          color: var(--gray-500);
          font-size: 12px;
          line-height: 1.7;
          margin: 0 0 20px;
        }

        .detail-buy-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: var(--navy);
          color: white;
          padding: 15px 23px;
          text-decoration: none;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .1em;
          transition: all .25s;
        }

        .detail-buy-button:hover {
          background: var(--gold);
          color: var(--navy);
          transform: translateY(-2px);
        }

        .detail-buy-disabled {
          display: inline-block;
          background: #E2E8F0;
          color: #64748B;
          padding: 14px 20px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .08em;
        }

        /* NOT FOUND */

        .publication-not-found {
          min-height: 70vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 30px;
          font-family: 'DM Sans', sans-serif;
        }

        .publication-not-found h1 {
          color: #004276;
        }

        .publication-not-found p {
          color: #64748B;
        }

        .publication-not-found a {
          color: #004276;
          font-weight: 700;
        }

        /* RESPONSIVE */

        @media (max-width: 850px) {
          .detail-layout {
            grid-template-columns: 260px 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 650px) {
          .detail-hero {
            padding: 45px 22px 55px;
          }

          .detail-container {
            padding: 45px 22px 70px;
          }

          .detail-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .detail-cover-column {
            position: static;
            max-width: 300px;
            width: 100%;
            margin: auto;
          }

          .detail-cover {
            aspect-ratio: 3 / 4;
          }

          .detail-back {
            margin-top: 20px;
          }

          .detail-metadata {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 380px) {
          .detail-metadata {
            grid-template-columns: 1fr;
          }

          .detail-purchase {
            padding: 20px;
          }
        }
      `}</style>

      <main className="publication-detail">
        {/* HERO */}

        <section className="detail-hero">
          <div className="detail-hero-content">
            <nav className="detail-breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/publications">Publications</Link>
              <span>/</span>
              <span>{publication.title}</span>
            </nav>

            <p className="detail-hero-label">
              {typeLabels[publication.type] || "Publication"}
              {" / "}
              {publication.category}
            </p>

            <h1 className="detail-hero-title">{publication.title}</h1>

            {/* {publication.subtitle && (
              <p className="detail-hero-subtitle">{publication.subtitle}</p>
            )} */}
          </div>
        </section>

        {/* DETAIL CONTENT */}

        <section className="detail-container">
          <div className="detail-layout">
            {/* LEFT: COVER */}

            <div className="detail-cover-column">
              <div className="detail-cover">
                <Image
                  src={publication.image}
                  alt={publication.title}
                  fill
                  priority
                  sizes="(max-width: 650px) 80vw, 340px"
                />
              </div>

              <p className="detail-cover-caption">PUBLICATION COVER</p>

              <Link href="/publications" className="detail-back">
                ← BACK TO PUBLICATIONS
              </Link>
            </div>

            {/* RIGHT: INFORMATION */}

            <div className="detail-info">
              <span className="detail-category">{publication.category}</span>

              <h2 className="detail-title">{publication.title}</h2>

              {publication.subtitle && (
                <p className="detail-subtitle">{publication.subtitle}</p>
              )}

              {/* METADATA */}

              <div className="detail-metadata">
                <div className="detail-meta-item">
                  <span className="detail-meta-label">Author / Authors</span>
                  <span className="detail-meta-value">
                    {publication.authors.length > 0
                      ? publication.authors.join(", ")
                      : "Not available"}
                  </span>
                </div>

                <div className="detail-meta-item">
                  <span className="detail-meta-label">Publisher</span>
                  <span className="detail-meta-value">
                    {publication.publisher || "Not available"}
                  </span>
                </div>

                <div className="detail-meta-item">
                  <span className="detail-meta-label">Publication Year</span>
                  <span className="detail-meta-value">
                    {publication.year || "Not available"}
                  </span>
                </div>

                <div className="detail-meta-item">
                  <span className="detail-meta-label">ISBN</span>
                  <span className="detail-meta-value">
                    {publication.isbn || "Not available"}
                  </span>
                </div>
                <div className="detail-meta-item">
                  <span className="detail-meta-label">Pages</span>
                  <span className="detail-meta-value">
                    {publication.pages ? `${publication.pages}` : "-"}
                  </span>
                </div>
                <div className="detail-meta-item">
                  <span className="detail-meta-label">Field of Science</span>
                  <span className="detail-meta-value">
                    {publication.fieldofscience || "-"}
                  </span>
                </div>
              </div>
              {/* DESCRIPTION */}
              <h3 className="detail-description-heading">
                About This Publication
              </h3>
              <p className="detail-description">{publication.description}</p>
              {/* PURCHASE */}
              {publication.type === "BOOK" && (
                <div className="detail-purchase">
                  <h3>Interested in This Book?</h3>

                  <p>
                    Explore this publication and get your copy through our book
                    purchasing partner.
                  </p>

                  {publication.purchaseLink ? (
                    <a
                      href={publication.purchaseLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-buy-button"
                    >
                      BUY THIS BOOK <span>↗</span>
                    </a>
                  ) : (
                    <span className="detail-buy-disabled">
                      PURCHASE INFORMATION COMING SOON
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
