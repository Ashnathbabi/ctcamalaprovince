"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { FaQuoteLeft } from "react-icons/fa";
import InnerPageLayout from "../components/InnerPageLayout";


import "./Gallery.css";

const galleryImages = [
  {
    src: "/images/gallery/4-min.jpg",
    alt: "Gallery Image 1",
  },
  {
    src: "/images/gallery/IMG-20220118-WA0019_1-min.jpg",
    alt: "Gallery Image 2",
  },
  {
    src: "/images/gallery/WhatsApp_Image_2025-03-02_at_211703_3_2_11zon.jpg",
    alt: "Gallery Image 3",
  },
];

const categories = [
  { title: "Celebrations", href: "/gallery/celebrations" },
  { title: "Silver & Golden Jubilee", href: "/gallery/silver-golden-jubilee" },
  {
    title: "Inaguration at Kamanayakanpatti",
    href: "/gallery/inaguration",
  },
  {
    title: "Inaguration at Manalikarai",
    href: "/gallery/inaguration-at-manalikarai",
  },
];

const popularPosts = [
  {
    title: "Testimony love offering so blessed",
    date: "Apr 18, 2019",
    icon: true,
  },
  {
    title: "Belongs to those who fail in their duty",
    date: "Apr 18, 2019",
    icon: true,
  },
  
];

const tags = [
  "biblestory",
  "church",
  "donate",
  "hope",
  "jesus",
  "prayer",
  "sermon",
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const pathname = usePathname();
  return (
     <InnerPageLayout
                      title="Contact US"
                      backgroundImage="/images/breadcrumb/about-bg.jpg"
                    >
    <section className="gallery_wrapper">
      <div className="container">
        <div className="row">
          {/* Main Gallery */}
          <div className="col-lg-8 col-md-8 col-sm-12">
            <div className="gallery_main">
              <h3 className="widget-title">Gallery</h3>

              <ul className="gallery_grid">
                {galleryImages.map((image, index) => (
                  <li className="gallery_item" key={index}>
                    <button
                      type="button"
                      className="gallery_image_button"
                      onClick={() => setSelectedImage(image)}
                      aria-label={`View ${image.alt}`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={360}
                        height={240}
                        className="gallery_image"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4 col-md-4 col-sm-12">
            <aside className="gallery_sidebar">
              {/* Gallery Categories */}
              <section className="widget widget_categories">
                <h3 className="widget-title">Gallery</h3>

              <ul className="category_list">
                  {categories.map((category, index) => (
                    <li
                      key={index}
                      className={
                        pathname === category.href ? "active" : ""
                      }
                    >
                      <Link href={category.href}>
                        {category.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Popular Posts */}
              <section className="widget zegen_popular_post_widget">
                <h3 className="widget-title">Popular Posts</h3>

                <ul className="popular_post_list">
                  {popularPosts.map((post, index) => (
                    <li key={index}>
                      <div className="side-item">
                        <div className="side-image">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={post.title}
                              width={70}
                              height={70}
                              className="popular_post_image"
                            />
                          ) : (
                            <div className="side-noimg themebg-color">
                              <FaQuoteLeft />
                            </div>
                          )}
                        </div>

                        <div className="side-item-text">
                          <h6>
                            <Link href="#">
                              {post.title}
                            </Link>
                          </h6>

                          <p className="side-item-meta">
                            {post.date}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Tag List */}
              <section className="widget widget_tag_cloud">
                <h3 className="widget-title">Tag List</h3>

                <div className="tagcloud">
                  {tags.map((tag, index) => (
                    <Link href="#" key={index}>
                      {tag}
                    </Link>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>

      {/* Image Preview */}
      {selectedImage && (
        <div
          className="gallery_lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="gallery_close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            &times;
          </button>

          <Image
            src={selectedImage.src}
            alt={selectedImage.alt}
            width={1200}
            height={800}
            className="lightbox_image"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
    </InnerPageLayout>
  );
}