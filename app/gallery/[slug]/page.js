
"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import InnerPageLayout from "../../components/InnerPageLayout";
import "../Gallery.css";

const categories = [
  { title: "Celebrations", slug: "celebrations" },
  { title: "Silver & Golden Jubilee", slug: "silver-golden-jubilee" },
  { title: "Inaguration at Kamanayakanpatti", slug: "inaguration" },
  { title: "Inaguration at Manalikarai", slug: "inaguration-at-manalikarai" },
];

// Each category has its own images
const galleryData = {
  celebrations: {
    title: "Celebrations",
    images: [
      {
        src: "/images/gallery/celebrations/image1.jpg",
        alt: "Celebrations Image 1",
      },
      {
        src: "/images/gallery/celebrations/image2.jpg",
        alt: "Celebrations Image 2",
      },
      {
        src: "/images/gallery/celebrations/image3.jpg",
        alt: "Celebrations Image 3",
      },
    ],
  },

  "silver-golden-jubilee": {
    title: "Silver & Golden Jubilee",
    images: [
      {
        src: "/images/gallery/silver-golden-jubilee/image1.jpg",
        alt: "Silver Jubilee Image 1",
      },
      {
        src: "/images/gallery/silver-golden-jubilee/image2.jpg",
        alt: "Silver Jubilee Image 2",
      },
    ],
  },

  inaguration: {
    title: "Inaguration at Kamanayakanpatti",
    images: [
      {
        src: "/images/gallery/inaguration/image1.jpg",
        alt: "Inaguration Image 1",
      },
      {
        src: "/images/gallery/inaguration/image2.jpg",
        alt: "Inaguration Image 2",
      },
    ],
  },

  "inaguration-at-manalikarai": {
    title: "Inaguration at Manalikarai",
    images: [
      {
        src: "/images/gallery/inaguration-at-manalikarai/image1.jpg",
        alt: "Manalikarai Inaguration Image 1",
      },
      {
        src: "/images/gallery/inaguration-at-manalikarai/image2.jpg",
        alt: "Manalikarai Inaguration Image 2",
      },
    ],
  },
};

const popularPosts = [
  {
    title: "Testimony love offering so blessed",
    date: "Apr 18, 2019",
  },
  {
    title: "Belongs to those who fail in their duty",
    date: "Apr 18, 2019",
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

export default function GallerySlugPage() {
  const [selectedImage, setSelectedImage] = useState(null);  
  const { slug } = useParams();

  const gallery = galleryData[slug];

  if (!gallery) {
    notFound();
  }

  return (
    <InnerPageLayout
      title={gallery.title}
      backgroundImage="/images/breadcrumb/about-bg.jpg"
    >
      <section className="gallery_wrapper">
        <div className="container">
          <div className="row">

            {/* Main Gallery */}
            <div className="col-lg-8 col-md-8 col-sm-12">
              <div className="gallery_main">

                <h3 className="widget-title">
                  {gallery.title}
                </h3>

                <ul className="gallery_grid">
                  {gallery.images.map((image, index) => (
                    <li className="gallery_item" key={image.src}>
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
                    {categories.map((category) => (
                      <li
                        key={category.slug}
                        className={
                          slug === category.slug ? "active" : ""
                        }
                      >
                        <Link href={`/gallery/${category.slug}`}>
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
                            <div className="side-noimg themebg-color">
                              <FaQuoteLeft />
                            </div>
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
                    {tags.map((tag) => (
                      <Link href="#" key={tag}>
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
