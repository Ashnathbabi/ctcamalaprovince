
import Link from "next/link";

export default function Breadcrumb({ title, parent }) {
  return (
    <section className="breadcrumb_wrapper">
      <div className="container">
        <nav aria-label="Breadcrumbs" className="breadcrumb_nav">
          <ul className="breadcrumb">

            <li>
              <Link href="/" className="pathway">
                Home
              </Link>
            </li>

            <li className="breadcrumb-separator">
              <span>/</span>
            </li>

            {parent && (
              <>
                <li>
                  <Link href={parent.link} className="pathway">
                    {parent.title}
                  </Link>
                </li>

                <li className="breadcrumb-separator">
                  <span>/</span>
                </li>
              </>
            )}

            <li className="active">
              {title}
            </li>

          </ul>

          <div className="bread_crumb_inner">
            {title}
          </div>
        </nav>
      </div>
    </section>
  );
}
