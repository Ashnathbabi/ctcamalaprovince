import Breadcrumb from "./Breadcrumb";
import InnerPageMenu from "./InnerPageMenu";

export default function InnerPageLayout({
  title,
  backgroundImage,
  children,
}) {
  return (
    <>
     <InnerPageMenu />
      <Breadcrumb
        title={title}
        backgroundImage={backgroundImage}
      />

      <section className="inner-page-section">
        <div className="container inner-page-grid">
          <main className="inner-page-content">
            {children}
          </main>

         
        </div>
      </section>
    </>
  );
}