"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";

const popularPosts = [
  { title: "Testimony love offering so blessed", date: "Apr 18, 2019" },
  { title: "Belongs to those who fail in their duty", date: "Apr 18, 2019" },
];

const tags = ["biblestory", "church", "donate", "hope", "jesus", "prayer", "sermon"];

export function GalleryBoard({ title, images, categories, activeSlug }) {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="gallery_wrapper">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-8 col-sm-12">
            <div className="gallery_main">
              <h3 className="widget-title">{title}</h3>
              <ul className="gallery_grid">
                {images.map((image) => (
                  <li className="gallery_item" key={image.id || image.url}>
                    <button
                      type="button"
                      className="gallery_image_button"
                      onClick={() => setSelectedImage(image)}
                      aria-label={`View ${image.alt || image.title || "image"}`}
                    >
                      <Image src={image.url} alt={image.alt || image.title || "Gallery image"} width={360} height={240} className="gallery_image" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-12">
            <aside className="gallery_sidebar">
              <section className="widget widget_categories">
                <h3 className="widget-title">Gallery</h3>
                <ul className="category_list">
                  {categories.map((category) => (
                    <li key={category.slug} className={activeSlug === category.slug ? "active" : ""}>
                      <Link href={`/gallery/${category.slug}`}>{category.name || category.title}</Link>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="widget zegen_popular_post_widget">
                <h3 className="widget-title">Popular Posts</h3>
                <ul className="popular_post_list">
                  {popularPosts.map((post) => (
                    <li key={post.title}>
                      <div className="side-item">
                        <div className="side-image">
                          <div className="side-noimg themebg-color"><FaQuoteLeft /></div>
                        </div>
                        <div className="side-item-text">
                          <h6><Link href="#">{post.title}</Link></h6>
                          <p className="side-item-meta">{post.date}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="widget widget_tag_cloud">
                <h3 className="widget-title">Tag List</h3>
                <div className="tagcloud">
                  {tags.map((tag) => (
                    <Link href="#" key={tag}>{tag}</Link>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>
      {selectedImage ? (
        <div className="gallery_lightbox" onClick={() => setSelectedImage(null)}>
          <button type="button" className="gallery_close" onClick={() => setSelectedImage(null)} aria-label="Close image preview">&times;</button>
          <Image
            src={selectedImage.url}
            alt={selectedImage.alt || selectedImage.title || "Gallery image"}
            width={1200}
            height={800}
            className="lightbox_image"
            onClick={(event) => event.stopPropagation()}
          />
          {selectedImage.caption ? <p className="lightbox_caption">{selectedImage.caption}</p> : null}
        </div>
      ) : null}
    </section>
  );
}
