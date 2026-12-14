import { siteConfig } from "@/lib/config/site";

function EducationEmblem({ className, labelled }) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 64"
      role={labelled ? "img" : undefined}
      aria-label={labelled ? siteConfig.name : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      <g fill="#e0b44a">
        <ellipse cx="16" cy="46" rx="3.2" ry="6.2" transform="rotate(-35 16 46)" />
        <ellipse cx="13.5" cy="37" rx="3" ry="5.8" transform="rotate(-58 13.5 37)" />
        <ellipse cx="14" cy="28.5" rx="2.7" ry="5.2" transform="rotate(-78 14 28.5)" />
        <ellipse cx="56" cy="46" rx="3.2" ry="6.2" transform="rotate(35 56 46)" />
        <ellipse cx="58.5" cy="37" rx="3" ry="5.8" transform="rotate(58 58.5 37)" />
        <ellipse cx="58" cy="28.5" rx="2.7" ry="5.2" transform="rotate(78 58 28.5)" />
      </g>
      <path d="M22 42h28c.3 6.4-3.6 11.4-10.2 13.6-2.4.8-5 .8-7.4 0C25.8 53.4 22.4 48.4 22 42z" fill="#1d4ed8" />
      <path d="M36 42v13.2" stroke="#eff6ff" strokeWidth="1.4" />
      <path d="M22 42c4.2-2.4 8.8-3.6 14-3.6s9.8 1.2 14 3.6" fill="none" stroke="#1e3a8a" strokeWidth="1.3" />
      <path d="M20 36.5 36 28l16 8.5L36 45z" fill="#1e40af" />
      <path d="M26 34.6 36 29.6l10 5" fill="none" stroke="#e0b44a" strokeWidth="1.2" />
      <path d="M36 16.5v8.2" stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="36" cy="14.6" r="2.7" fill="#1e3a8a" />
      <path d="M51.5 36.8c1.2 4 .1 7.2-2.2 9" fill="none" stroke="#e0b44a" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="48.6" cy="46.4" r="1.35" fill="#e0b44a" />
    </svg>
  );
}

export function InstitutionLogo({ className, labelled = false }) {
  if (siteConfig.logoUrl) {
    return (
      <img
        className={className}
        src={siteConfig.logoUrl}
        alt={labelled ? siteConfig.name : ""}
      />
    );
  }

  return <EducationEmblem className={className} labelled={labelled} />;
}
