import { CmsImage } from "./CmsImage";
import { RichText } from "./RichText";
import { sectionStyle } from "@/lib/cms/text";

export function AboutSections({ sections = [], variant = "about" }) {
  const visible = sections.filter((section) => section.isEnabled !== false);
  if (variant === "congregation") {
    return (
      <section className="about_congregation_main">
        <div className="container">
          {visible.map((section) => (
            <CongregationBlock key={section.id} section={section} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="about_us_area">
      <div className="container">
        <div className="abou_image_content">&nbsp;</div>
        {visible.map((section) => (
          <AboutBlock key={section.id} section={section} />
        ))}
      </div>
    </section>
  );
}

function AboutBlock({ section }) {
  if (section.layout === "heading") {
    return (
      <div className="about_us_area1" style={sectionStyle(section)}>
        <div className="container">
          
          <div className="sc_heading">
            {section.title ? <h2 className="title">{section.title}</h2> : null}
            <div className="sub-heading">
              <RichText value={section.body} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section.layout === "text" || section.layout === "custom") {
    return (
      <div className="abtus-widget-container" style={sectionStyle(section)}>
        {section.title ? <h2 className="title">{section.title}</h2> : null}
        <RichText value={section.body} />
      </div>
    );
  }

  return <FlexibleBlock section={section} />;
}

function CongregationBlock({ section }) {
  if (section.layout === "image-text" || section.layout === "image-text-left" || section.layout === "image-text-right") {
    const imageRight = section.align === "right" || section.layout === "image-text-right";
    const image = (
      <div className="col-md-4">
        <CmsImage className="img-responsive" src={section.imageUrl} alt={section.imageAlt || section.title} width={500} height={500} />
      </div>
    );
    const copy = (
      <div className="col-md-8">
        <div className="sc_heading">
          {section.title ? <h2 className="title">{section.title}</h2> : null}
          <div className="sub-heading">
            <RichText value={section.body} />
          </div>
        </div>
      </div>
    );
    return (
      <div className="row" style={sectionStyle(section)}>
        {imageRight ? <>{copy}{image}</> : <>{image}{copy}</>}
      </div>
    );
  }

  return <FlexibleBlock section={section} />;
}

function FlexibleBlock({ section }) {
  const items = (section.items || []).filter((item) => item.isEnabled !== false);
  return (
    <div className="cms-block" style={sectionStyle(section)}>
      {section.title ? <h2 className="title">{section.title}</h2> : null}
      {section.subtitle ? <p>{section.subtitle}</p> : null}
      {section.body ? <RichText value={section.body} /> : null}
      {section.imageUrl ? (
        <CmsImage src={section.imageUrl} alt={section.imageAlt || section.title} width={900} height={560} className="cms-photo" />
      ) : null}
      {items.length ? (
        <div className="cms-grid">
          {items.map((item) => (
            <article className="cms-card" key={item.id || item.title}>
              {item.imageUrl ? <img src={item.imageUrl} alt={item.imageAlt || item.title || ""} /> : null}
              {item.title ? <h3>{item.title}</h3> : null}
              {item.value ? <strong>{item.value}</strong> : null}
              {item.body ? <RichText value={item.body} /> : null}
              {item.linkUrl ? <a href={item.linkUrl}>{item.linkLabel || "Read more"}</a> : null}
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
