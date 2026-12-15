import { siteConfig } from "@/lib/config/site";

function EducationEmblem({ className, labelled }) {
  return (
    <img
        className={className}
        src="/images/admin_logo.png"
        
      />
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
