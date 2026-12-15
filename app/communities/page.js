import InnerPageLayout from "../components/InnerPageLayout";
import { CmsImage } from "@/components/public/CmsImage";
import { getPage } from "@/lib/cms/pages";
import { getPublicCommunities } from "@/lib/cms/records";
import "./Communities.css";

export const dynamic = "force-dynamic";

export default async function Communities() {
  const [page, communities] = await Promise.all([
    getPage("communities", "published"),
    getPublicCommunities(),
  ]);

  return (
    <InnerPageLayout
      title={page?.title || "Communities"}
      backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}
    >
      <section className="Institution_main">
        <div className="container">
          <div className="communities_grid">
            {communities.map((community) => (
              <article className="community_card" key={community.id || community.name}>
                <div className="community_image">
                  <CmsImage
                    src={community.imageUrl}
                    alt={community.name}
                    width={700}
                    height={450}
                    className="community_img"
                  />                  
                </div>
                <div className="nazareth_post_info_container">
                  {community.establishedOn ? (
                    <div className="post_meta">
                      <span className="post_meta_item post_date">{community.establishedOn}</span>
                    </div>
                  ) : null}
                  <div className="post_header">
                    <h2 className="post_title">{community.name}</h2>
                  </div>
                  <div className="post_content">
                    {String(community.address || "")
                      .split("\n")
                      .filter(Boolean)
                      .map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    {community.phone ? <p>{community.phone}</p> : null}
                    {community.email ? <p>{community.email}</p> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
