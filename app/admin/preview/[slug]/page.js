import Link from "next/link";
import { notFound } from "next/navigation";
import { FaBookOpen } from "react-icons/fa6";
import { requireAdministrator } from "@/lib/auth/session";
import { AboutSections } from "@/components/public/AboutSections";
import { CmsImage } from "@/components/public/CmsImage";
import { GalleryBoard } from "@/components/public/GalleryBoard";
import HomeView from "@/components/public/HomeView";
import InnerPageLayout from "@/app/components/InnerPageLayout";
import { getPage } from "@/lib/cms/pages";
import { getContact, getPublicCommunities, getPublicGallery, getPublicInstitutions } from "@/lib/cms/records";
import "@/app/about-us/AboutUs.css";
import "@/app/about-us/about-congregation/AboutCongregation.css";
import "@/app/Institutions/Institutions.css";
import "@/app/communities/Communities.css";
import "@/app/gallery/Gallery.css";

export const dynamic = "force-dynamic";

const EDITORS = {
  home: "/admin/home",
  "about-us": "/admin/about-us",
  "about-congregation": "/admin/about-congregation",
  institutions: "/admin/institutions",
  communities: "/admin/communities",
  "contact-us": "/admin/contact",
  gallery: "/admin/gallery",
};

export default async function PreviewPage({ params }) {
  await requireAdministrator();
  const { slug } = await params;
  const editor = EDITORS[slug];
  if (!editor) notFound();
  const liveHref = slug === "home"
    ? "/"
    : slug === "about-congregation"
      ? "/about-us/about-congregation"
      : slug === "institutions"
        ? "/Institutions"
        : `/${slug}`;

  return (
    <>
      <div className="cms-preview-bar">
        <span>Draft preview</span>
        <Link href={editor}>Back to editor</Link>
        <Link href={liveHref}>Live page</Link>
      </div>
      <PreviewBody slug={slug} />
    </>
  );
}

async function PreviewBody({ slug }) {
  if (slug === "home") {
    const page = await getPage("home", "draft");
    return <HomeView sections={page?.sections || []} />;
  }

  if (slug === "about-us" || slug === "about-congregation") {
    const page = await getPage(slug, "draft");
    return (
      <InnerPageLayout title={page?.title || ""} backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}>
        <AboutSections sections={page?.sections || []} variant={slug === "about-us" ? "about" : "congregation"} />
      </InnerPageLayout>
    );
  }

  if (slug === "institutions") {
    const [page, data] = await Promise.all([getPage(slug, "draft"), getPublicInstitutions()]);
    return (
      <InnerPageLayout title={page?.title || "Institutions"} backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}>
        <section className="institutions_main">
          <div className="container">
            {data.groups.map((section) => (
              <div className="institution-section" key={section.id}>
                <div className="title-wrap">
                  <h2 className="section-title">{section.title}</h2>
                  <span className="title-separator separator-border"></span>
                </div>
                <div className="institution-grid">
                  {section.items.map((item) => (
                    <div className="institution-column" key={item.id}>
                      <div className="feature-box-inner">
                        <div className="feature-box-image">
                          {item.image ? <img src={item.image} alt={item.name} width={500} height={350} className="institution-image" /> : null}
                        </div>
                        <div className="feature-box-icon"><span className="icon-theme-color fbox-icon-middle"><FaBookOpen /></span></div>
                        <h5 className="feature-box-title">{item.name}</h5>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </InnerPageLayout>
    );
  }

  if (slug === "communities") {
    const [page, communities] = await Promise.all([getPage(slug, "draft"), getPublicCommunities()]);
    return (
      <InnerPageLayout title={page?.title || "Communities"} backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}>
        <section className="Institution_main">
          <div className="container">
            <div className="communities_grid">
              {communities.map((community) => (
                <article className="community_card" key={community.id}>
                  <div className="community_image">
                    <CmsImage src={community.imageUrl} alt={community.name} width={700} height={450} className="community_img" />
                  </div>
                  <div className="nazareth_post_info_container">
                    <div className="post_header"><h2 className="post_title">{community.name}</h2></div>
                    <div className="post_content"><p>{community.address}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </InnerPageLayout>
    );
  }

  if (slug === "gallery") {
    const [page, gallery] = await Promise.all([getPage(slug, "draft"), getPublicGallery()]);
    return (
      <InnerPageLayout title={page?.title || "Gallery"} backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}>
        <GalleryBoard title={page?.title || "Gallery"} images={gallery.images} categories={gallery.categories} />
      </InnerPageLayout>
    );
  }

  const contact = await getContact();
  return (
    <InnerPageLayout title={contact.pageTitle} backgroundImage={contact.bannerImage || "/images/breadcrumb/about-bg.jpg"}>
      <section className="contact_area">
        <div className="container">
          <h2>{contact.addressLabel}</h2>
          <p>{contact.address}</p>
          <p>{contact.formHeading}</p>
        </div>
      </section>
    </InnerPageLayout>
  );
}
