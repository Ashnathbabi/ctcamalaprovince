import {
  FaMapMarkedAlt,
  FaAddressBook,
  FaClock,
} from "react-icons/fa";
import InnerPageLayout from "../components/InnerPageLayout";


import "./ContactUs.css";

export default function ContactUs() {
  return (
    <InnerPageLayout
                  title="Contact US"
                  backgroundImage="/images/breadcrumb/about-bg.jpg"
                >
    <div className="contact_page">

      {/* Contact Information */}
      <section className="contact_area">
        <div className="container">
          <div className="contact_info_grid">

            {/* Address */}
            <div className="contact-element-populated">
              <div className="thim-widget-icon-box">
                <div className="wrapper-box-icon text-center">
                  <div className="smicon-box iconbox-top">
                    <div className="boxes-icon">
                      <span className="inner-icon">
                        <FaMapMarkedAlt />
                      </span>
                    </div>

                    <div className="content-inner">
                      <div className="sc-heading">
                        <p className="heading__primary">
                          Provincial House Address
                        </p>
                      </div>

                      <div className="desc-icon-box">
                        <div className="desc-content">
                          Provincial Superior, CTC Provincialate,
                          Amalagam, Pallividaipallam, Samayapuram -
                          621112, Trichy District.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="contact-element-populated-2">
              <div className="thim-widget-icon-box">
                <div className="wrapper-box-icon text-center">
                  <div className="smicon-box iconbox-top">
                    <div className="boxes-icon">
                      <span className="inner-icon">
                        <FaAddressBook />
                      </span>
                    </div>

                    <div className="content-inner">
                      <div className="sc-heading">
                        <p className="heading__primary">
                          Contact Info
                        </p>
                      </div>

                      <div className="desc-icon-box">
                        <div className="desc-content">
                          <p>
                            Mobile:{" "}
                            <a href="tel:04312670563">0431-2670563</a>,
                            {" "}
                            <a href="tel:8525043523">8525043523</a>
                          </p>

                          <p>
                            Mail:{" "}
                            <a href="mailto:ctcamalaprovince@gmail.com">
                              ctcamalaprovince@gmail.com
                            </a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="contact-element-populated-3">
              <div className="thim-widget-icon-box">
                <div className="wrapper-box-icon text-center">
                  <div className="smicon-box iconbox-top">
                    <div className="boxes-icon">
                      <span className="inner-icon">
                        <FaClock />
                      </span>
                    </div>

                    <div className="content-inner">
                      <div className="sc-heading">
                        <p className="heading__primary">
                          Work Timer
                        </p>
                      </div>

                      <div className="desc-icon-box">
                        <div className="desc-content">
                          <p>Monday - Friday: 09:00 - 20:00</p>
                          <p>Sunday & Saturday: 10:30 - 22:0</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact_form">
        <div className="container">
          <div className="contact_form_row">

            <div className="contact_form_heading">
              <h3 className="title">
                Fill the form below so we can get to know you
                and your needs better.
              </h3>
            </div>

            <form
              action="/api/contact"
              method="POST"
              className="contact-form"
            >
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  rows="8"
                  placeholder="Please include as much detail as possible."
                  required
                />
              </div>

              <div className="form-submit">
                <button type="submit" className="contact-submit-btn">
                  Send
                </button>
              </div>
            </form>

          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="map_area">
        <iframe
          title="CTC Provincialate Location"
          src="https://www.google.com/maps?q=latitude%2Clongitude&z=14&t=m&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        />
      </section>

    </div>
    </InnerPageLayout>
  );
}