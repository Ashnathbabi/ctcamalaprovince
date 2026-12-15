import Link from "next/link";
import { FaBookOpen } from "react-icons/fa6";
import InnerPageLayout from "../components/InnerPageLayout";
import { getPage } from "@/lib/cms/pages";
import { getPublicInstitutions } from "@/lib/cms/records";
import "./Institutions.css";

export const dynamic = "force-dynamic";

export default async function Institutions() {
  const [page, data] = await Promise.all([
    getPage("institutions", "published"),
    getPublicInstitutions(),
  ]);

  return (
    <InnerPageLayout
      title={page?.title || "Institutions"}
      backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}
    >
      <section className="institutions_main">
        <div className="container">
          {data.groups.map((section) => (
            <div className="institution-section" key={section.id || section.title}>
              <div className="title-wrap">
                <h2 className="section-title">{section.title}</h2>
                <span className="title-separator separator-border"></span>
              </div>
              <div className="institution-grid">
                {section.items.map((item) => (
                  <div className="institution-column" key={item.id || item.name}>
                    <div className="elementor-widget-container feature-box-wrapper feature-style-4">
                      <div className="feature-box-inner">
                        <div className="feature-box-image">
                          {item.image ? (
                            <img src={item.image} alt={item.name} width={500} height={350} className="institution-image" />
                          ) : null}
                        </div>
                        <div className="feature-box-icon">
                          <span className="icon-theme-color fbox-icon-middle">
                            <FaBookOpen />
                          </span>
                        </div>
                        <h5 className="feature-box-title">
                          {item.slug ? <Link href={`/Institutions/${item.slug}`}>{item.name}</Link> : item.name}
                        </h5>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
