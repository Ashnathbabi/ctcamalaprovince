
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaYoutube,
  FaXTwitter,
  FaBookOpen,FaArrowRight, FaChevronLeft, FaChevronRight,
  FaInstagram,
  FaPhone,
  FaLocationDot,
  FaEnvelope,
  FaStar,
} from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";

const menuItems = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About Us",
    href: "/about-us",
    children: [
      {
        title: "About Congregation",
        href: "/about-us/about-congregation",
      },
    ],
  },
  {
    title: "Institutions",
    href: "/Institutions",
  },
  {
    title: "Communities",
    href: "/communities",
  },
  {
    title: "Gallery",
    href: "/gallery",
  },
  {
    title: "Contact us",
    href: "/contact-us",
  },
];

const slides = [
  {
    src: "/images/home_page.jpg",
    alt: "Home page",
  },
  {
    src: "/images/province.png",
    alt: "Province",
  },
  {
    src: "/images/IMG_6325.jpg",
    alt: "Institution",
  },
];

const connectItems = [
  {
    title: "I’m New Here",
    description: "Introduction to our Province",
    image: "/images/3.png",
    link: "#",
  },
  {
    title: "Our Motto",
    description: "Passion for Christ and compassion for humanity.",
    image: "/images/2.png",
    link: "#",
  },
  {
    title: "Our Charism",
    description:
      "Contemplative union with God in a life of communion through charity and Ecclesial Service.",
    image: "/images/1.png",
    link: "#",
  },
  {
    title: "Contact Us",
    description: "Find a group that’s right for you",
    image: "/images/contact_us.png",
    link: "/contact-us",
  },
];

const managementData = [
  {
    id: 1,
    name: "Rev.Sr.Amalore Mary",
    designation: "Provincial Superior",
    image: "/images/admin.png",
    imageClass: "administrator-image",
    cardClass: "administrator",
  },
  {
    id: 2,
    name: "Provincial Teams",
    designation: "",
    image: "/images/teamsss.png",
    imageClass: "teams-image",
    cardClass: "teams",
  },
];

const counterData = [
  { id: 1, title: "Homes", number: 4 },
  { id: 2, title: "Communities", number: 29 },
  { id: 3, title: "Institutions", number: 19 },
  { id: 4, title: "Members", number: 50 },
];

const newsData = [
  {
    id: 1,
    title: "Auditorium Blessing",
    description:
      "New Auditorium Blessings in Little Champion School (CBSE), Pampanvilai",
    image:
      "/images/auditoium_blessing.png",
    link: "/christmas-day",
  },
  {
    id: 2,
    title: "Silver & Golden Jubilee",
    description:
      "Silver Jubilee and Golden Jubilee Celebrations",
    image:
      "/images/silver_jubilee.png",
    link: "/annual-day",
  },
  {
    id: 3,
    title: "Silver & Golden Jubilee",
    description:
      "Silver Jubilee and Golden Jubilee Celebrations",
    image:
      "/images/silver__jubilee.png",
    link: "/sports-day",
  },
  {
    id: 4,
    title: "Celebrations",
    description:
      "Celebrations in sisters",
    image:
      "/images/celebration.png",
    link: "/inaguration-day",
  },
  {
    id: 5,
    title: "Inaguration Day",
    description:
      "Inauguration of new Convent & Holistic Health Center at Kamanayakanpatti On 1 March 2025.",
    image:
      "/images/Kamanayakanpatti_inaguration2.png",
    link: "/funeral-day",
  },
  {
    id: 6,
    title: "Inauguration Day",
    description:
      "Inauguration of new Convent & Holistic Health Center at Kamanayakanpatti On 1 March 2025.",
    image:
      "/images/Kamanayakanpatti_inaguration1.png",
    link: "/sisters-day",
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visible, setVisible] = useState(false);
  const [startCount, setStartCount] = useState(false);

  const [counts, setCounts] = useState(
    counterData.map(() => 0)
  );

  const aboutRef = useRef(null);
  const counterRef = useRef(null);

  // Automatic slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(
        (previous) => (previous + 1) % slides.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const previousSlide = () => {
    setCurrentSlide((previous) =>
      previous === 0 ? slides.length - 1 : previous - 1
    );
  };

  const nextSlide = () => {
    setCurrentSlide(
      (previous) => (previous + 1) % slides.length
    );
  };

  // About section scroll animation
  useEffect(() => {
    const element = aboutRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Counter section visibility
  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    if (!startCount) return;

    const duration = 2000;
    const startTime = performance.now();

    let animationFrame;

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setCounts(
        counterData.map((item) =>
          Math.floor(item.number * easedProgress)
        )
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [startCount]);

  // Responsive Latest News slider
useEffect(() => {
  const updateNewsItems = () => {
    if (window.innerWidth <= 767) {
      setNewsItemsPerPage(1);
    } else if (window.innerWidth <= 991) {
      setNewsItemsPerPage(2);
    } else {
      setNewsItemsPerPage(3);
    }
  };

  updateNewsItems();

  window.addEventListener("resize", updateNewsItems);

  return () => {
    window.removeEventListener("resize", updateNewsItems);
  };
}, []);
// Latest News slider state
const [newsIndex, setNewsIndex] = useState(0);
const [newsItemsPerPage, setNewsItemsPerPage] = useState(3);
const [newsPaused, setNewsPaused] = useState(false);

const newsMaxIndex = Math.max(
  0,
  newsData.length - newsItemsPerPage
);
// Adjust index when screen size changes
useEffect(() => {
  setNewsIndex((prev) => Math.min(prev, newsMaxIndex));
}, [newsMaxIndex]);

// Next news
const nextNewsSlide = () => {
  setNewsIndex((prev) =>
    prev >= newsMaxIndex ? 0 : prev + 1
  );
};

// Previous news
const prevNewsSlide = () => {
  setNewsIndex((prev) =>
    prev <= 0 ? newsMaxIndex : prev - 1
  );
};

// Automatic Latest News slider
useEffect(() => {
  if (newsPaused) return;

  const interval = setInterval(() => {
    setNewsIndex((prev) =>
      prev >= newsMaxIndex ? 0 : prev + 1
    );
  }, 5000);

  return () => clearInterval(interval);
}, [newsPaused, newsMaxIndex]);
const [isSticky, setIsSticky] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setIsSticky(window.scrollY > 50);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  return (
    <>
      {/* Header */}
      <div className={`top_wrapper clearfix ${isSticky ? "sticky-header" : ""}`}>
        <div className="container">
          <div className="info_top">
            <div className="row">
              <div className="menu_top menus_main">

                {/* Logo */}
                <div className="col-sm-2 logo clearfix">
                  <Link
                    className="logoa"
                    href="/"
                    title="Amala Province"
                  >
                    <Image
                      src="/images/CTA_Province_since_1975_8.png"
                      alt="Amala Province"
                      width={200}
                      height={196}
                      className="img-responsive"
                      priority
                    />
                  </Link>
                </div>

                {/* Navigation */}
                <div className="col-sm-10 menus clearfix">
                  <div className="moduletable">
                    <div
                      className="maximenuckh ltr"
                      id="maximenuck95"
                    >
                      <label
                        htmlFor="maximenuck95-maximenumobiletogglerck"
                        className="maximenumobiletogglericonck"
                      >
                        ≡
                      </label>

                      <input
                        id="maximenuck95-maximenumobiletogglerck"
                        className="maximenumobiletogglerck"
                        type="checkbox"
                        checked={menuOpen}
                        onChange={(e) =>
                          setMenuOpen(e.target.checked)
                        }
                      />

                      <ul className="maximenuck">
                        {menuItems.map((item, index) => (
                          <li
                            key={item.href}
                            data-level="1"
                            className={`maximenuck item${101 + index} level1 ${
                              item.children
                                ? "parent maximenuckanimation"
                                : ""
                            } ${index === 0 ? "first" : ""} ${
                              index === menuItems.length - 1
                                ? "last"
                                : ""
                            }`}
                          >
                            <Link
                              className="maximenuck"
                              href={item.href}
                              onClick={() => setMenuOpen(false)}
                            >
                              <span
                                className="titreck"
                                data-hover={item.title}
                              >
                                <span className="titreck-text">
                                  <span className="titreck-title">
                                    {item.title}
                                  </span>
                                </span>
                              </span>
                            </Link>

                            {item.children && (
                              <div className="floatck">
                                <div className="maxidrop-main">
                                  <div className="maximenuck2 first">
                                    <ul className="maximenuck2">
                                      {item.children.map((child) => (
                                        <li
                                          key={child.href}
                                          className="maximenuck level2"
                                        >
                                          <Link
                                            className="maximenuck"
                                            href={child.href}
                                            onClick={() =>
                                              setMenuOpen(false)
                                            }
                                          >
                                            <span className="titreck">
                                              <span className="titreck-text">
                                                <span className="titreck-title">
                                                  {child.title}
                                                </span>
                                              </span>
                                            </span>
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            )}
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

      {/* Home Slider */}
      <section className="slide_wrapper">
        <div className="home_slider">
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              className={`home_slide ${
                currentSlide === index ? "active" : ""
              }`}
              aria-hidden={currentSlide !== index}
            >
              <img src={slide.src} alt={slide.alt} />
            </div>
          ))}

          <button
            className="slider_arrow slider_prev"
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            &#10094;
          </button>

          <button
            className="slider_arrow slider_next"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            &#10095;
          </button>

          <div className="slider_dots">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                className={`slider_dot ${
                  currentSlide === index ? "active" : ""
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={
                  currentSlide === index ? "true" : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="About_wrapper" ref={aboutRef}>
        <div className="container">
          <div className="about_main_area">
            <div className="about_row">

              {/* About Image */}
              <div
                className={`about_column ${
                  visible ? "fadeInLeft" : ""
                }`}
              >
                <div className="about_image_area">
                  <Image
                    src="/images/abt_matha.png"
                    alt="Amala Province"
                    width={446}
                    height={459}
                    className="about_image"
                  />
                </div>
              </div>

              {/* About Content */}
              <div
                className={`about_column ${
                  visible ? "fadeInRight" : ""
                }`}
              >
                <div className="sc_heading">
                  <div className="pre-title color2">
                    Shortly About us
                  </div>

                  <h2 className="about_title">
                    Welcome to Amala Province
                  </h2>

                  <div className="sub-heading">
                    <p>
                      The history of Amala Province began on
                      December 8, 1948, with the blessing and
                      inauguration of Amala Convent in Thuckalay,
                      Kottar Diocese. Until 1979, it was under
                      the direct administration of the General
                      Team. On May 30, 1979, it became Amala
                      Region, with Rev. Sr. Stanislaus as its
                      first Regional Superior.
                    </p>
                  </div>
                </div>

                <div className="head-btn">
                  <Link
                    href="/about-us"
                    className="about_btn"
                  >
                    Learn More
                    <span aria-hidden="true"> →</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section className="Connect_wrapper">
        <div className="icons-box style-2 flex-row no-gutters item-col-4">
          {connectItems.map((item, index) => (
            <div className="icons-wrap" key={index}>

              <div
                className="bg-img"
                style={{
                  backgroundImage: `url("${item.image}")`,
                }}
              />

              <div className="icons-item">
                <div className="item-box">

                  <h3 className="icons-box-title">
                    <Link href={item.link}>
                      {item.title}
                    </Link>
                  </h3>

                  <p>{item.description}</p>

                  <div className="hidden-area">
                    <Link
                      className="btn btn-style-3"
                      href={item.link}
                    >
                      Read More
                    </Link>
                  </div>

                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Management Section */}
      <section className="Management_wrapper">
        <div className="container">
          <div className="managemnt_area">

            <div className="line-heading">
              <h3>Our Administrator &amp; Team</h3>
            </div>

            <div className="management-row">
              {managementData.map((member) => (
                <div
                  className={`management-column ${member.cardClass}`}
                  key={member.id}
                >
                  <div className="team-inner">

                    <div className="team-thumb">
                      <div className="overlay-bg overlay-custom"></div>

                      <div className="team-overlay overlay-top-left">
                        <div className="team-social-wrap">
                          <ul className="nav social-icons team-social">

                            <li>
                              <a
                                className="social-fb"
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                              >
                                <FaFacebookF />
                              </a>
                            </li>

                            <li>
                              <a
                                className="social-youtube"
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                              >
                                <FaYoutube />
                              </a>
                            </li>

                            <li>
                              <a
                                className="social-x"
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                              >
                                <FaXTwitter />
                              </a>
                            </li>

                          </ul>
                        </div>
                      </div>

                      <img
                        className={`img-responsive ${member.imageClass}`}
                        src={member.image}
                        alt={member.name}
                      />

                      <div className="team-thumb-icon">
                        <FaBookOpen />
                      </div>
                    </div>

                    <div className="team-name">
                      <h3>
                        <span className="client-name">
                          {member.name}
                        </span>
                      </h3>
                    </div>

                    <div className="team-designation">
                      {member.designation || "\u00A0"}
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Counter Section */}
      <section
        className="Counter_wrapper"
        ref={counterRef}
      >
        <div className="container">
          <div className="jmm-counter default">
            <div className="jmm-counter-in">
              <div className="jmm-mod-row row-4">

                {counterData.map((item, index) => (
                  <div
                    className={`jmm-item item-${item.id}`}
                    key={item.id}
                  >
                    <div className="jm-count">
                      <span className="jmm-timer">
                        {counts[index]}
                      </span>

                      <span className="jmm-unit">
                        +
                      </span>
                    </div>

                    <div className="jmm-subtitle">
                      {item.title}
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </div>
        </div>
      </section>

      
      {/* Latest News Section */}
      <section className="Latestnews_wrapper">
        <div className="container">

          <div className="line-heading">
            <h3>Latest News</h3>
          </div>

          <div
            className="latest-news-slider"
            onMouseEnter={() => setNewsPaused(true)}
            onMouseLeave={() => setNewsPaused(false)}
          >
            {/* Previous Button */}
            <button
              type="button"
              className="news-arrow prev"
              onClick={prevNewsSlide}
              aria-label="Previous news"
            >
              <FaChevronLeft />
            </button>

            {/* News Cards */}
            <div className="news-slides-container">
              <div
                className="news-slides-track"
                style={{
                  transform: `translateX(-${
                    newsIndex * (100 / newsItemsPerPage)
                  }%)`,
                }}
              >
                {newsData.map((news) => (
                  <div
                    className="news-slide"
                    key={news.id}
                    style={{
                      width: `${100 / newsItemsPerPage}%`,
                    }}
                  >
                    <div className="bt-inner">

                      <div className="latest_news_area">
                        <a
                          className="bt-title"
                          href={news.link}
                        >
                          {news.title}
                        </a>

                        <div className="bt-introtext">
                          {news.description}
                        </div>
                      </div>

                      <div className="bt-center">
                        <a
                          className="bt-image-link"
                          href={news.link}
                        >
                          <div className="fix">
                            <img
                              src={news.image}
                              alt={news.title}
                            />
                          </div>
                        </a>
                      </div>

                      <div className="readmore">
                        <a href={news.link}>
                          Read more
                        </a>

                        <span className="link_icon">
                          <FaArrowRight />
                        </span>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Button */}
            <button
              type="button"
              className="news-arrow next"
              onClick={nextNewsSlide}
              aria-label="Next news"
            >
              <FaChevronRight />
            </button>

          </div>
        </div>
      </section>

      

    </>
  );
}
