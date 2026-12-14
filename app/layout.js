import { Poppins } from "next/font/google";
import { Lora } from "next/font/google";
import { Lato } from "next/font/google";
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
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Administrator", href: "/administrator" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact" },
];
export const metadata = {
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: `${siteConfig.name} website`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${lora.variable} ${lato.variable}`} data-scroll-behavior="smooth">
      <body>
        {/* <Header /> */}
        {children}
        <footer className="main-footer">
          {/* Footer Main Section */}
          <div className="foot_wrapper-1">
            <div className="container">
              <div className="footer-row">

                {/* About Province */}
                <div className="footer-column">
                  <div className="header-info-swapper">
                    <div className="sc_heading">
                      <h4 className="title">About Province</h4>
                    </div>

                    <div className="textwidget">
                      <p>
                        The first Formation House was established in 1991, and
                        in 1996, the Provincialate was relocated from Thuckalay
                        to Samayapuram, Trichy. By 2013, Amala Province had
                        grown significantly, leading to the formation of
                        Vimala Region on January 16, 2013, with 16 convents.
                      </p>
                    </div>
                  </div>

                  <div className="social-swapper">
                    <ul className="thim-social-media">
                      <li>
                        <a
                          href="https://www.facebook.com/"
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          aria-label="Facebook"
                        >
                          <FaFacebookF />
                        </a>
                      </li>

                      <li>
                        <a
                          href="https://twitter.com/"
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          aria-label="Twitter"
                        >
                          <FaXTwitter />
                        </a>
                      </li>

                      <li>
                        <a
                          href="https://www.youtube.com/"
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          aria-label="YouTube"
                        >
                          <FaYoutube />
                        </a>
                      </li>

                      <li>
                        <a
                          href="https://www.instagram.com/"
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
                      {quickLinks.map((link, index) => (
                        <li key={index}>
                          <Link href={link.href}>
                            {link.name}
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
                        <a href="tel:04312670563">
                          <FaPhone />
                          <span>0431-2670563, 8525043523</span>
                        </a>
                      </li>

                      <li>
                        <div className="footer-contact-item">
                          <FaLocationDot />
                          <span>
                            Amalgam, Pallividaipallam, Samayapuram - 621112,
                            <br />
                            Trichy District.
                          </span>
                        </div>
                      </li>

                      <li>
                        <a href="mailto:ctcamalaprovince@gmail.com">
                          <FaEnvelope />
                          <span>ctcamalaprovince@gmail.com</span>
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
                  © 2026 PRIVATE POLICY || Powered By{" "}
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
      </body>
    </html>
  );
}
