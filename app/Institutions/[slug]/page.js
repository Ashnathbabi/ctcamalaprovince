
"use client";

import Image from "next/image";
import { useParams, notFound } from "next/navigation";
import { useRef } from "react";
import InnerPageLayout from "../../components/InnerPageLayout";

import "./InstitutionDetails.css";

const institutions = {
  "little-champion-school-kalladivilai": {
    name: "Little Champion School (CBSE), Kalladivilai",
    image: "/images/institutions/inner/littlekalladi.png",
    venue: "Little Champion School",
    address: "Kalladivilai",
    email: "school@example.com",
    phone: "+91 9876543210",
    website: "https://example.com",
    gallery: [
      "/images/institutions/inner/IMG-20230724-WA0012_3_11zon.jpeg",
      "/images/institutions/inner/Inaguration_of_New_CBSE_2_11zon.jpeg",
      "/images/institutions/inner/WhatsApp_Image_2025-02-07_at_150507_1_11zon.jpg",
      "/images/institutions/inner/WhatsApp_Image_2025-02-07_at_150507_1_1_6_11zon.jpg",
      "/images/institutions/inner/WhatsApp_Image_2025-02-07_at_150609_5_11zon.jpg",
    ],
  },
};

export default function InstitutionPage() {
  const { slug } = useParams();
  const galleryRef = useRef(null);

  const institution = institutions[slug];

  if (!institution) {
    notFound();
  }

  const scrollGallery = (direction) => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    const firstImage = gallery.querySelector(".school_gallery_item");

    if (!firstImage) return;

    const gap = 20;
    const scrollAmount = firstImage.offsetWidth + gap;

    gallery.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <InnerPageLayout
              title="Institutions"
              backgroundImage="/images/breadcrumb/about-bg.jpg"
            >
    <main className="institution_details">

      {/* Institution Information */}
      <section className="institution_inner">
        <div className="container">

          <h1 className="event-title">{institution.name}</h1>

          <div className="institution_content">

            <div className="institution_main_image">
              <Image
                src={institution.image}
                alt={institution.name}
                width={900}
                height={550}
                priority
              />
            </div>

            <div className="event-info">
              <h4>Event Venue</h4>

              <p>
                <strong>Venue:</strong> {institution.venue}
              </p>

              <p>
                <strong>Address:</strong> {institution.address}
              </p>

              <p>
                <strong>E-mail:</strong>{" "}
                <a href={`mailto:${institution.email}`}>
                  {institution.email}
                </a>
              </p>

              <p>
                <strong>Phone:</strong> {institution.phone}
              </p>

              <p>
                <strong>Website:</strong>{" "}
                <a
                  href={institution.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {institution.website}
                </a>
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* School Gallery */}
      <section className="institution_inner_image">
        <div className="container">

          <div className="line-heading">
            <h3>School Gallery</h3>
          </div>

          <div className="school_gallery_wrapper">

            {/* Previous Button */}
            <button
              type="button"
              className="gallery_arrow gallery_prev"
              onClick={() => scrollGallery(-1)}
              aria-label="Previous image"
            >
              ❮
            </button>

            {/* Gallery Images */}
            <div className="school_gallery" ref={galleryRef}>
              {institution.gallery.map((image, index) => (
                <div className="school_gallery_item" key={image}>

                  <Image
                    src={image}
                    alt={`${institution.name} Gallery ${index + 1}`}
                    width={500}
                    height={350}
                  />

                  <div className="gallery_caption">
                    <h3>New Auditorium Blessings</h3>
                  </div>

                </div>
              ))}
            </div>

            {/* Next Button */}
            <button
              type="button"
              className="gallery_arrow gallery_next"
              onClick={() => scrollGallery(1)}
              aria-label="Next image"
            >
              ❯
            </button>

          </div>
        </div>
      </section>

    </main>
    </InnerPageLayout>
  );
}
