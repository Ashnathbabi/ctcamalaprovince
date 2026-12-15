"use client";

import { useRef } from "react";
import { sanitizeRichText } from "@/lib/cms/text";
import { CmsImage } from "./CmsImage";

export function InstitutionDetail({ institution }) {
  const galleryRef = useRef(null);
  const image = institution.coverImage || institution.imageUrl;

  function scrollGallery(direction) {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const firstImage = gallery.querySelector(".school_gallery_item");
    if (!firstImage) return;
    gallery.scrollBy({ left: direction * (firstImage.offsetWidth + 20), behavior: "smooth" });
  }

  return (
    <main className="institution_details">
      <section className="institution_inner">
        <div className="container">
          <h1 className="event-title">{institution.name}</h1>
          <div className="institution_content">
            <div className="institution_main_image">
              <CmsImage src={image} alt={institution.name} width={900} height={550} priority style={{
    width: "100%",
    height: "auto",
  }} />
            </div>
            <div className="event-info">
              <h4>Event Venue</h4>
              {institution.venue ? <p><strong>Venue:</strong> {institution.venue}</p> : null}
              {institution.address ? <p><strong>Address:</strong> {institution.address}</p> : null}
              {institution.email ? (
                <p><strong>E-mail:</strong> <a href={`mailto:${institution.email}`}>{institution.email}</a></p>
              ) : null}
              {institution.phone ? <p><strong>Phone:</strong> {institution.phone}</p> : null}
              {institution.websiteUrl ? (
                <p>
                  <strong>Website:</strong>{" "}
                  <a href={institution.websiteUrl} target="_blank" rel="noopener noreferrer">{institution.websiteUrl}</a>
                </p>
              ) : null}
              {institution.description ? <div dangerouslySetInnerHTML={{ __html: sanitizeRichText(institution.description) }} /> : null}
            </div>
          </div>
        </div>
      </section>
      {institution.images?.length ? (
        <section className="institution_inner_image">
          <div className="container">
            <div className="line-heading"><h3>School Gallery</h3></div>
            <div className="school_gallery_wrapper">
              <button type="button" className="gallery_arrow gallery_prev" onClick={() => scrollGallery(-1)} aria-label="Previous image">❮</button>
              <div className="school_gallery" ref={galleryRef}>
                {institution.images.map((imageItem, index) => (
                  <div className="school_gallery_item" key={imageItem.id || imageItem.url}>
                    <CmsImage src={imageItem.url} alt={imageItem.alt || `${institution.name} Gallery ${index + 1}`} width={500} height={350} />
                    {imageItem.caption ? <div className="gallery_caption"><h3>{imageItem.caption}</h3></div> : null}
                  </div>
                ))}
              </div>
              <button type="button" className="gallery_arrow gallery_next" onClick={() => scrollGallery(1)} aria-label="Next image">❯</button>
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
