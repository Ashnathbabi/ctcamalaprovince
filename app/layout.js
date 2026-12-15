import { Poppins } from "next/font/google";
import { Lora } from "next/font/google";
import { Lato } from "next/font/google";
import FooterWrapper from "./components/FooterWrapper";
import {
  FaFacebookF,
  FaYoutube,
  FaXTwitter,
  FaInstagram,
  FaPhone,
  FaLocationDot,
  FaEnvelope,
} from "react-icons/fa6";
import Link from "next/link";

import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { siteConfig } from "@/lib/config/site";
import { getFooter } from "@/lib/cms/records";
// import Header from "@/components/Header";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});
export const dynamic = "force-dynamic";

export const metadata = {
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: `${siteConfig.name} website`,
  icons: {
    icon: "/images/favicon.ico",
    shortcut: "/images/favicon.ico",
    apple: "/images/favicon.ico",
  },
};

export default async function RootLayout({ children }) {
  const footer = await getFooter();
  const footerLinks = footer.links?.length
    ? footer.links
    : [
        { label: "Home", href: "/" },
        { label: "About", href: "/about-us" },
        { label: "Administrator", href: "/administrator" },
        { label: "Gallery", href: "/gallery" },
        { label: "Contact Us", href: "/contact-us" },
      ];

  return (
    <html lang="en" className={`${poppins.variable} ${lora.variable} ${lato.variable}`} data-scroll-behavior="smooth">
      <body>
        {/* <Header /> */}
        {children}
        <FooterWrapper>
            <footer className="main-footer">
          {/* Footer Main Section */}
          <div className="foot_wrapper-1">
            <div className="container">
              <div className="footer-row">

                {/* About Province */}
                <div className="footer-column">
                  <div className="header-info-swapper">
                    <div className="sc_heading">
                      <h4 className="title">{footer.aboutTitle || "About Province"}</h4>
                    </div>

                    <div className="textwidget">
                      <p>{footer.aboutBody}</p>
                    </div>
                  </div>

                  <div className="social-swapper">
                    <ul className="thim-social-media">
                      <li>
                        <a
                          href={footer.facebookUrl || "https://www.facebook.com/"}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          aria-label="Facebook"
                        >
                          <FaFacebookF />
                        </a>
                      </li>

                      <li>
                        <a
                          href={footer.twitterUrl || "https://twitter.com/"}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          aria-label="Twitter"
                        >
                          <FaXTwitter />
                        </a>
                      </li>

                      <li>
                        <a
                          href={footer.youtubeUrl || "https://www.youtube.com/"}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          aria-label="YouTube"
                        >
                          <FaYoutube />
                        </a>
                      </li>

                      <li>
                        <a
                          href={footer.instagramUrl || "https://www.instagram.com/"}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          aria-label="Instagram"
                        >
                          <FaInstagram />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="footer-column">
                  <div className="sc_heading">
                    <h4 className="title">Quicks Links</h4>
                  </div>

                  <div className="header-info-swapper">
                    <ul className="thim-header-info">
                      {footerLinks.map((link) => (
                        <li key={`${link.href}-${link.label}`}>
                          <Link href={link.href}>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Contact Us */}
                <div className="footer-column">
                  <div className="sc_heading">
                    <h4 className="title">Contact Us</h4>
                  </div>

                  <div className="list_container">
                    <ul className="thim-header-info">

                      <li>
                        <a href={`tel:${String(footer.phone || "").replace(/[^\d+]/g, "")}`}>
                          <FaPhone />
                          <span>{footer.phone}</span>
                        </a>
                      </li>

                      <li>
                        <div className="footer-contact-item">
                          <FaLocationDot />
                          <span>
                            {String(footer.address || "").split("\n").map((line, index) => (
                              <span key={`${line}-${index}`}>
                                {index > 0 ? <br /> : null}
                                {line}
                              </span>
                            ))}
                          </span>
                        </div>
                      </li>

                      <li>
                        <a href={`mailto:${footer.email}`}>
                          <FaEnvelope />
                          <span>{footer.email}</span>
                        </a>
                      </li>

                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="foot_wrapper-2">
            <div className="container">
              <div className="footer-bottom-row">
                <p className="foot_p">
                  {footer.copyright || "© 2026 PRIVATE POLICY || Powered By"}{" "}
                  <a
                    href="https://www.bonifontechnologies.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Bonifon
                  </a>
                </p>
              </div>
            </div>
          </div>
        </footer>
        </FooterWrapper>
        
      </body>
    </html>
  );
}
