"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

// Keep your existing menuItems array

export default function InnerHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
const menuItems = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "About Us",
    link: "/about-us",
    children: [
      {
        title: "About Congregation",
        link: "/about-us/about-congregation",
      },
    ],
  },
  {
    title: "Institutions",
    link: "/Institutions",
  },
  {
    title: "Communities",
    link: "/communities",
  },
  {
    title: "Gallery",
    link: "/gallery",
  },
  {
    title: "Contact us",
    link: "/contact-us",
  },
];
  return (
    <header className={`breadcrumb_in ${isSticky ? "sticky-headers" : ""}`}>
      <div className="top_wrapper_inner">
        <div className="container">
          <div className="inner_menus">
            <div className="menu_top menus_main">

              {/* Logo - Hide when sticky */}
              {!isSticky && (
                <div className="inner-logo">
                  <Link href="/">
                    <Image
                      src="/images/amala_Province_1.png"
                      alt="Amala Province"
                      width={230}
                      height={90}
                      priority
                    />
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                className="mobile-menu-button"
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                ☰
              </button>

              {/* Navigation */}
              <nav className={`inner-navigation ${menuOpen ? "show" : ""}`}>
                <ul className="maximenuck">
                  {menuItems.map((item) => {
                    const active =
                      pathname === item.link ||
                      (item.children &&
                        item.children.some(
                          (child) => pathname === child.link
                        ));

                    return (
                      <li key={item.link} className={active ? "active" : ""}>
                        <Link
                          href={item.link}
                          onClick={() => setMenuOpen(false)}
                        >
                          {item.title}
                        </Link>

                        {item.children && (
                          <ul className="inner-submenu">
                            {item.children.map((child) => (
                              <li key={child.link}>
                                <Link
                                  href={child.link}
                                  onClick={() => setMenuOpen(false)}
                                >
                                  {child.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>

            </div>
          </div>
        </div>
      </div>
    </header>
  );
}