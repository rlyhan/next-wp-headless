import React from "react";

interface HeroBlockProps {
  title: string;
  subtitle?: string;
  backgroundImageUrl?: string;
  ctaText?: string;
  ctaHref?: string;
}

const HeroBlock: React.FC<HeroBlockProps> = ({
  title,
  subtitle,
  backgroundImageUrl,
  ctaText,
  ctaHref,
}) => {
  return (
    <section
      className="hero-block"
      style={{
        backgroundImage: backgroundImageUrl
          ? `url(${backgroundImageUrl})`
          : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "4rem 2rem",
        color: "#fff",
        textAlign: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          background: backgroundImageUrl ? "rgba(0,0,0,0.5)" : "transparent",
          padding: "2rem",
          borderRadius: "8px",
          display: "inline-block",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "2.5rem" }}>{title}</h1>
        {subtitle && (
          <p style={{ marginTop: "1rem", fontSize: "1.25rem" }}>{subtitle}</p>
        )}
        {ctaText && ctaHref && (
          <a
            href={ctaHref}
            style={{
              display: "inline-block",
              marginTop: "2rem",
              padding: "0.75rem 2rem",
              background: "#0070f3",
              color: "#fff",
              borderRadius: "4px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "1rem",
            }}
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
};

export default HeroBlock;
