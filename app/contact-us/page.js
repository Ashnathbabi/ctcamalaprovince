import { FaAddressBook, FaClock, FaMapMarkedAlt } from "react-icons/fa";
import InnerPageLayout from "../components/InnerPageLayout";
import { getContact } from "@/lib/cms/records";
import { safeMapUrl } from "@/lib/cms/text";
import "./ContactUs.css";

export const dynamic = "force-dynamic";

export default async function ContactUs({ searchParams }) {
  const query = await searchParams;
  const contact = await getContact();
  const mapUrl = safeMapUrl(contact.mapEmbedUrl);
  const sent = query?.sent === "1";
  const failed = query?.error === "1" || query?.error === "limit";

  return (
    <InnerPageLayout
      title={contact.pageTitle || "Contact US"}
      backgroundImage={contact.bannerImage || "/images/breadcrumb/about-bg.jpg"}
    >
      <div className="contact_page">
        <section className="contact_area">
          <div className="container">
            <div className="contact_info_grid">
              <div className="contact-element-populated">
                <div className="thim-widget-icon-box">
                  <div className="wrapper-box-icon text-center">
                    <div className="smicon-box iconbox-top">
                      <div className="boxes-icon"><span className="inner-icon"><FaMapMarkedAlt /></span></div>
                      <div className="content-inner">
                        <div className="sc-heading"><p className="heading__primary">{contact.addressLabel}</p></div>
                        <div className="desc-icon-box"><div className="desc-content">{contact.address}</div></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="contact-element-populated-2">
                <div className="thim-widget-icon-box">
                  <div className="wrapper-box-icon text-center">
                    <div className="smicon-box iconbox-top">
                      <div className="boxes-icon"><span className="inner-icon"><FaAddressBook /></span></div>
                      <div className="content-inner">
                        <div className="sc-heading"><p className="heading__primary">{contact.contactLabel}</p></div>
                        <div className="desc-icon-box">
                          <div className="desc-content">
                            {contact.phones?.length ? (
                              <p>
                                Mobile:{" "}
                                {contact.phones.map((phone, index) => (
                                  <span key={phone.id || phone.number}>
                                    {index > 0 ? ", " : null}
                                    <a href={`tel:${phone.number.replace(/[^\d+]/g, "")}`}>{phone.number}</a>
                                  </span>
                                ))}
                              </p>
                            ) : null}
                            {contact.emails?.map((email) => (
                              <p key={email.id || email.address}>
                                {email.label}: <a href={`mailto:${email.address}`}>{email.address}</a>
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="contact-element-populated-3">
                <div className="thim-widget-icon-box">
                  <div className="wrapper-box-icon text-center">
                    <div className="smicon-box iconbox-top">
                      <div className="boxes-icon"><span className="inner-icon"><FaClock /></span></div>
                      <div className="content-inner">
                        <div className="sc-heading"><p className="heading__primary">{contact.hoursLabel}</p></div>
                        <div className="desc-icon-box">
                          <div className="desc-content">
                            {contact.hours?.map((hour) => (
                              <p key={hour.id || hour.label}>{hour.label}: {hour.value}</p>
                            ))}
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
        <section className="contact_form">
          <div className="container">
            <div className="contact_form_row">
              <div className="contact_form_heading">
                <h3 className="title">{contact.formHeading}</h3>
              </div>
              {sent ? <p role="status">Your message has been sent.</p> : null}
              {failed ? <p role="alert">{query?.error === "limit" ? "Please wait a few minutes before sending another message." : "The message could not be sent. Check the form and try again."}</p> : null}
              <form action="/api/contact" method="POST" className="contact-form">
                <div className="form-group"><input type="text" name="name" placeholder="Name" required maxLength={160} /></div>
                <div className="form-group"><input type="email" name="email" placeholder="Email" required maxLength={200} /></div>
                <div className="form-group"><input type="tel" name="phone" placeholder="Phone" required maxLength={40} /></div>
                <div className="form-group"><input type="text" name="subject" placeholder="Subject" required maxLength={200} /></div>
                <div className="form-group">
                  <textarea name="message" rows="8" placeholder="Please include as much detail as possible." required maxLength={4000} />
                </div>
                <div className="form-submit">
                  <button type="submit" className="contact-submit-btn">Send</button>
                </div>
              </form>
            </div>
          </div>
        </section>
        {mapUrl ? (
          <section className="map_area">
            <iframe title="CTC Provincialate Location" src={mapUrl} width="100%" height="400" style={{ border: 0 }} loading="lazy" allowFullScreen />
          </section>
        ) : null}
      </div>
    </InnerPageLayout>
  );
}
