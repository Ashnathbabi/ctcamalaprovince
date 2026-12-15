"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaBookOpen,
  FaChevronLeft,
  FaChevronRight,
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { CmsImage } from "./CmsImage";
import { RichText } from "./RichText";
import { sectionStyle } from "@/lib/cms/text";

const menuItems = [
  { title: "Home", href: "/" },
  {
    title: "About Us",
    href: "/about-us",
    children: [{ title: "About Congregation", href: "/about-us/about-congregation" }],
  },
  { title: "Institutions", href: "/Institutions" },
  { title: "Communities", href: "/communities" },
  { title: "Gallery", href: "/gallery" },
  { title: "Contact us", href: "/contact-us" },
];

export default function HomeView({ sections = [] }) {
  const visible = sections.filter((section) => section.isEnabled !== false);
  return (
    <>
      <SiteHeader />
      {visible.map((section) => (
        <HomeSection key={section.id} section={section} />
      ))}
    </>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`top_wrapper clearfix ${isSticky ? "sticky-header" : ""}`}>
      <div className="container">
        <div className="info_top">
          <div className="row">
            <div className="menu_top menus_main">
              <div className="col-sm-2 logo clearfix">
                <Link className="logoa" href="/" title="Amala Province">
                  <CmsImage
                    src="/images/CTA_Province_since_1975_8.png"
                    alt="Amala Province"
                    width={200}
                    height={196}
                    className="img-responsive"
                    priority
                  />
                </Link>
              </div>
              <div className="col-sm-10 menus clearfix">
                <div className="moduletable">
                  <div className="maximenuckh ltr" id="maximenuck95">
                    <label htmlFor="maximenuck95-maximenumobiletogglerck" className="maximenumobiletogglericonck">
                      ≡
                    </label>
                    <input
                      id="maximenuck95-maximenumobiletogglerck"
                      className="maximenumobiletogglerck"
                      type="checkbox"
                      checked={menuOpen}
                      onChange={(event) => setMenuOpen(event.target.checked)}
                    />
                    <ul className="maximenuck">
                      {menuItems.map((item, index) => (
                        <li
                          key={item.href}
                          data-level="1"
                          className={`maximenuck item${101 + index} level1 ${item.children ? "parent maximenuckanimation" : ""} ${index === 0 ? "first" : ""} ${index === menuItems.length - 1 ? "last" : ""}`}
                        >
                          <Link className="maximenuck" href={item.href} onClick={() => setMenuOpen(false)}>
                            <span className="titreck" data-hover={item.title}>
                              <span className="titreck-text">
                                <span className="titreck-title">{item.title}</span>
                              </span>
                            </span>
                          </Link>
                          {item.children ? (
                            <div className="floatck">
                              <div className="maxidrop-main">
                                <div className="maximenuck2 first">
                                  <ul className="maximenuck2">
                                    {item.children.map((child) => (
                                      <li key={child.href} className="maximenuck level2">
                                        <Link className="maximenuck" href={child.href} onClick={() => setMenuOpen(false)}>
                                          <span className="titreck">
                                            <span className="titreck-text">
                                              <span className="titreck-title">{child.title}</span>
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-sm-3 login"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeSection({ section }) {
  switch (section.layout) {
    case "hero-slider":
      return <HeroSlider section={section} />;
    case "image-text":
    case "image-text-left":
    case "image-text-right":
      return <AboutPreview section={section} />;
    case "icon-cards":
      return <ConnectCards section={section} />;
    case "team":
      return <TeamSection section={section} />;
    case "stats":
      return <StatsSection section={section} />;
    case "news-cards":
      return <NewsSection section={section} />;
    default:
      return <GenericHomeSection section={section} />;
  }
}

function HeroSlider({ section }) {
  const slides = (section.items || []).filter((item) => item.imageUrl && item.isEnabled !== false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const interval = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  if (!slides.length) return null;

  return (
    <section className="slide_wrapper" style={sectionStyle(section)}>
      <div className="home_slider">
        {slides.map((slide, index) => (
          <div key={slide.id || slide.imageUrl} className={`home_slide ${currentSlide === index ? "active" : ""}`} aria-hidden={currentSlide !== index}>
            <img src={slide.imageUrl} alt={slide.imageAlt || slide.title || "Slide"} />
          </div>
        ))}
        <button className="slider_arrow slider_prev" onClick={() => setCurrentSlide((previous) => (previous === 0 ? slides.length - 1 : previous - 1))} aria-label="Previous slide">&#10094;</button>
        <button className="slider_arrow slider_next" onClick={() => setCurrentSlide((previous) => (previous + 1) % slides.length)} aria-label="Next slide">&#10095;</button>
        <div className="slider_dots">
          {slides.map((slide, index) => (
            <button
              key={`${slide.id || slide.imageUrl}-dot`}
              className={`slider_dot ${currentSlide === index ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={currentSlide === index ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPreview({ section }) {
  const aboutRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const imageRight = section.align === "right" || section.layout === "image-text-right";

  useEffect(() => {
    const element = aboutRef.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(element);
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="About_wrapper" ref={aboutRef} style={sectionStyle(section)}>
      <div className="container">
        <div className="about_main_area">
          <div className={`about_row${imageRight ? " about_row_reverse" : ""}`}>
            <div className={`about_column ${visible ? "fadeInLeft" : ""}`}>
              <div className="about_image_area">
                <CmsImage src={section.imageUrl} alt={section.imageAlt || section.title} width={446} height={459} className="img-fluid about_image" />
              </div>
            </div>
            <div className={`about_column ${visible ? "fadeInRight" : ""}`}>
              <div className="sc_heading">
                {section.subtitle ? <div className="pre-title color2">{section.subtitle}</div> : null}
                {section.title ? <h2 className="about_title">{section.title}</h2> : null}
                <div className="sub-heading">
                  <RichText value={section.body} />
                </div>
              </div>
              {section.linkUrl && section.linkLabel ? (
                <div className="head-btn">
                  <Link href={section.linkUrl} className="about_btn">
                    {section.linkLabel}
                    <span aria-hidden="true"> →</span>
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConnectCards({ section }) {
  const items = (section.items || []).filter((item) => item.isEnabled !== false);
  return (
    <section className="Connect_wrapper" style={sectionStyle(section)}>
      <div className="icons-box style-2 flex-row no-gutters item-col-4">
        {items.map((item) => (
          <div className="icons-wrap" key={item.id || item.title}>
            <div className="bg-img" style={{ backgroundImage: item.imageUrl ? `url("${item.imageUrl}")` : undefined }} />
            <div className="icons-item">
              <div className="item-box">
                <h3 className="icons-box-title">
                  <Link href={item.linkUrl || "#"}>{item.title}</Link>
                </h3>
                <p>{item.body}</p>
                <div className="hidden-area">
                  <Link className="btn btn-style-3" href={item.linkUrl || "#"}>
                    {item.linkLabel || "Read More"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TeamSection({ section }) {
  const members = (section.items || []).filter((item) => item.isEnabled !== false);
  return (
    <section className="Management_wrapper" style={sectionStyle(section)}>
      <div className="container">
        <div className="managemnt_area">
          {section.title ? <div className="line-heading"><h3>{section.title}</h3></div> : null}
          <div className="management-row">
            {members.map((member) => {
              const cardClass = member.value || "administrator";
              const imageClass = member.linkLabel || (cardClass === "teams" ? "teams-image" : "administrator-image");
              return (
                <div className={`management-column ${cardClass}`} key={member.id || member.title}>
                  <div className="team-inner">
                    <div className="team-thumb">
                      <div className="overlay-bg overlay-custom"></div>
                      <div className="team-overlay overlay-top-left">
                        <div className="team-social-wrap">
                          <ul className="nav social-icons team-social">
                            <li><a className="social-fb" href="#" aria-label="Facebook"><FaFacebookF /></a></li>
                            <li><a className="social-youtube" href="#" aria-label="YouTube"><FaYoutube /></a></li>
                            <li><a className="social-x" href="#" aria-label="X"><FaXTwitter /></a></li>
                          </ul>
                        </div>
                      </div>
                      <img className={`img-responsive ${imageClass}`} src={member.imageUrl} alt={member.imageAlt || member.title} />
                      <div className="team-thumb-icon"><FaBookOpen /></div>
                    </div>
                    <div className="team-name">
                      <h3><span className="client-name">{member.title}</span></h3>
                    </div>
                    <div className="team-designation">{member.subtitle || "\u00A0"}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection({ section }) {
  const items = (section.items || []).filter((item) => item.isEnabled !== false);
  const signature = items.map((item) => `${item.title}:${item.value}`).join("|");
  const counterRef = useRef(null);
  const [startCount, setStartCount] = useState(false);
  const [counts, setCounts] = useState(items.map(() => 0));

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStartCount(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!startCount) return undefined;
    const duration = 2000;
    const startTime = performance.now();
    let animationFrame;
    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCounts(items.map((item) => Math.floor((Number(item.value) || 0) * easedProgress)));
      if (progress < 1) animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [startCount, signature]);

  return (
    <section className="Counter_wrapper" ref={counterRef} style={sectionStyle(section)}>
      <div className="container">
        <div className="jmm-counter default">
          <div className="jmm-counter-in">
            <div className="jmm-mod-row row-4">
              {items.map((item, index) => (
                <div className={`jmm-item item-${index + 1}`} key={item.id || item.title}>
                  <div className="jm-count">
                    <span className="jmm-timer">{counts[index] || 0}</span>
                    <span className="jmm-unit">+</span>
                  </div>
                  <div className="jmm-subtitle">{item.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsSection({ section }) {
  const news = (section.items || []).filter((item) => item.isEnabled !== false);
  const [newsIndex, setNewsIndex] = useState(0);
  const [newsItemsPerPage, setNewsItemsPerPage] = useState(3);
  const [newsPaused, setNewsPaused] = useState(false);
  const newsMaxIndex = Math.max(0, news.length - newsItemsPerPage);

  useEffect(() => {
    const updateNewsItems = () => {
      if (window.innerWidth <= 767) setNewsItemsPerPage(1);
      else if (window.innerWidth <= 991) setNewsItemsPerPage(2);
      else setNewsItemsPerPage(3);
    };
    updateNewsItems();
    window.addEventListener("resize", updateNewsItems);
    return () => window.removeEventListener("resize", updateNewsItems);
  }, []);

  useEffect(() => {
    setNewsIndex((previous) => Math.min(previous, newsMaxIndex));
  }, [newsMaxIndex]);

  useEffect(() => {
    if (newsPaused) return undefined;
    const interval = setInterval(() => {
      setNewsIndex((previous) => (previous >= newsMaxIndex ? 0 : previous + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [newsPaused, newsMaxIndex]);

  return (
    <section className="Latestnews_wrapper" style={sectionStyle(section)}>
      <div className="container">
        {section.title ? <div className="line-heading"><h3>{section.title}</h3></div> : null}
        <div className="latest-news-slider" onMouseEnter={() => setNewsPaused(true)} onMouseLeave={() => setNewsPaused(false)}>
          <button type="button" className="news-arrow prev" onClick={() => setNewsIndex((previous) => (previous <= 0 ? newsMaxIndex : previous - 1))} aria-label="Previous news">
            <FaChevronLeft />
          </button>
          <div className="news-slides-container">
            <div className="news-slides-track" style={{ transform: `translateX(-${newsIndex * (100 / newsItemsPerPage)}%)` }}>
              {news.map((item) => (
                <div className="news-slide" key={item.id || item.title} style={{ width: `${100 / newsItemsPerPage}%` }}>
                  <div className="bt-inner">
                    <div className="latest_news_area">
                      <a className="bt-title" href={item.linkUrl || "#"}>{item.title}</a>
                      <div className="bt-introtext">{item.body}</div>
                    </div>
                    <div className="bt-center">
                      <a className="bt-image-link" href={item.linkUrl || "#"}>
                        <div className="fix">
                          {item.imageUrl ? <img src={item.imageUrl} alt={item.title} /> : null}
                        </div>
                      </a>
                    </div>
                    <div className="readmore">
                      <a href={item.linkUrl || "#"}>Read more</a>
                      <span className="link_icon"><FaArrowRight /></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button type="button" className="news-arrow next" onClick={() => setNewsIndex((previous) => (previous >= newsMaxIndex ? 0 : previous + 1))} aria-label="Next news">
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

function GenericHomeSection({ section }) {
  const items = (section.items || []).filter((item) => item.isEnabled !== false);
  return (
    <section className="cms-block" style={sectionStyle(section)}>
      <div className="container">
        {section.subtitle ? <p className="cms-kicker">{section.subtitle}</p> : null}
        {section.title ? <h2>{section.title}</h2> : null}
        {section.body ? <RichText value={section.body} /> : null}
        {section.imageUrl ? <CmsImage src={section.imageUrl} alt={section.imageAlt || section.title} width={960} height={540} className="cms-photo" /> : null}
        {items.length ? (
          <div className={section.layout === "stats" ? "cms-stats" : "cms-grid"}>
            {items.map((item) => (
              <article className="cms-card" key={item.id || item.title}>
                {item.imageUrl ? <img src={item.imageUrl} alt={item.imageAlt || item.title} /> : null}
                {item.title ? <h3>{item.title}</h3> : null}
                {item.value ? <strong>{item.value}</strong> : null}
                {item.body ? <RichText value={item.body} /> : null}
                {item.subtitle ? <p>{item.subtitle}</p> : null}
                {item.linkUrl ? <Link href={item.linkUrl}>{item.linkLabel || "Read more"}</Link> : null}
              </article>
            ))}
          </div>
        ) : null}
        {section.linkUrl && section.linkLabel ? <Link className="about_btn" href={section.linkUrl}>{section.linkLabel}</Link> : null}
      </div>
    </section>
  );
}
