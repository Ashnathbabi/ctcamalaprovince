
import Image from "next/image";
import Link from "next/link";
import "./Institutions.css";
import {
  FaBookOpen,
} from "react-icons/fa6";
import InnerPageLayout from "../components/InnerPageLayout";


const imagePath = "/images/institutions/";

const sections = [
  {
    title: "Our Institution",
    items: [
      { name: "Amala Matric Hr.Sec.School - Thuckalay", image: "amalamatric.png" },
      { name: "Sahaya Matha Matric School - Vavarai", image: "sahayamathamatric_vavarai.png" },
      { name: "St.Joseph's Carmel Matric. School- Aruppukottai", image: "stjosephcarmalmatric_arupukottai.png" },
      { name: "Carmel Matriculation School- Mathapuram", image: "mathapuram.png" },
      { name: "St.Gabriel's Matric.Hr.Sec.School Pettavaithalai", image: "gabrealmatic_pettavaithalai.png" },
      { name: "St.Francis Assisi Matric School - Mathal", image: "stfrancis_asssisi_marthal.png" },
      { name: "Holy Angels Matric.Hr.Sec.School - Chentharai", image: "holyangels_chentharai.png" },
      { name: "Carmel Matriculation School- Nochiodaipatti", image: "carmen_nocjhipuyram.png" },
      { name: "St.Teresa's Arts & Sciance College- Mangalakuntu", image: "sttersaclg.png" },
      {
        name: "Little Champion School CBSE - Pampanvilai",
        image: "littlechampion_panvillai.png",
        href: "/index.php/province/2-uncategorised/16-little-champion-school-cbse-pampanvilai"
      },
      {
        name: "Little Champion School CBSE - Kalladivilai",
        image: "littlechampion_kalladivillai.png",
       slug: "little-champion-school-kalladivilai"
      },
      { name: "Little stars International Arts Academy & Play School Kurusady", image: "littlestart_kurusady.png" }
    ]
  },
  {
    title: "Tamil Medium",
    items: [
      { name: "Amala Convent Girls Hr.Sec.School - Thuckalay", image: "amalaconvent_thuckalay.png" },
      { name: "St.Antony's Hr.Sec.School - En.Puthenthurai", image: "stantony_outhenthurai.png" },
      { name: "St.Anton's High School - Surulacode", image: "stantonyhighschl.png" },
      { name: "St.Teresa's Carmel High School - Pagaianjan", image: "stteresacarmelhighpagaianjan.png" },
      { name: "Amala Tamil Primary - Thuckalay", image: "amaalprimary.png" },
      { name: "St.Anton's Primary School - Surulacode", image: "stantony_tamilprimary.png" },
      { name: "St.Antony's Primary School - En.Puthenthurai", image: "stantonyputhenthura.png" }
    ]
  },
  {
    title: "Our Homes",
    items: [
      { name: "Amala Home For Children - Thuckalay", image: "amala_home.png" },
      { name: "St.Teresa's Home For Children - Manalikarai", image: "StTeresa_Home_for_children_Manalikarai.png" },
      { name: "St.Joseph's Home for Children -Neerodi", image: "StJosephs_Carmel_Home_For_children_Neerodi.png" },
      { name: "St.Sirumalar Home for Children - Surulacode", image: "Sirumalar_Home_for_Children_Surulacode.png" }
    ]
  },
  {
    title: "Special Schools",
    items: [
      { name: "Dymphna Special School - Tuticorin", image: "dympna_special.png" },
      { name: "Avila Special School - Kanyakumari", image: "avila_special.png" }
    ]
  },
  {
    title: "Dispensaries",
    items: [
      { name: "Carmel Health Centre - Mela Illandaikulam", image: "carmel_health_care.png" },
      { name: "Carmel Dispensary - Tuticorin", image: "Carmel_Health_CentreMelaIladaikulam.png" },
      { name: "St.Camillus Hospital - En.Puthenthurai", image: "camillushspt.png" },
      { name: "St.Joseph's Dispensary - Neerodi", image: "neerodi_inst.png" },
      { name: "Vinnarasi Holistic Centre - Kamanayakanpatti", image: "Vinnarari_Holistic_Health_centre_Kamanayakanpatti.png" }
    ]
  },
  {
    title: "Social Work Centres",
    items: [
      { name: "Medona Tailoring Institute - Amalagam", image: "madona.png" },
      { name: "Amala Women's Welfare Centre - Thuckalay", image: "Amala_Womens_Welfare_CentreThuckalay.png" },
      { name: "St.Teresa's Women Development Centre-Surulacode", image: "StTeresa_Womens_Development_Centre_Surulacode.png" },
      { name: "Press - Annai Eliswa Press - Samayapuram", image: "Annai_Eliswa_Press__Samayapuram.png" },
      { name: "Working Women's Hostel - Thuckalay", image: "amalaworkinghostel.png" }
    ]
  },
  {
    title: "Retreat Centre",
    items: [
      { name: "House of Peace Retreat Centre - OFT", image: "retret_center.png" }
    ]
  }
];

export default function Institutions() {
    
  return (
    <InnerPageLayout
          title="Institutions"
          backgroundImage="/images/breadcrumb/about-bg.jpg"
        >
        <section className="institutions_main">
            <div className="container">

                {sections.map((section) => (
                <div className="institution-section" key={section.title}>

                    <div className="title-wrap">
                    <h2 className="section-title">{section.title}</h2>
                    <span className="title-separator separator-border"></span>
                    </div>

                    <div className="institution-grid">
                    {section.items.map((item) => (
                        <div className="institution-column" key={item.name}>
                        <div className="elementor-widget-container feature-box-wrapper feature-style-4">

                            <div className="feature-box-inner">

                            <div className="feature-box-image">
                                <img
                                src={`${imagePath}${item.image}`}
                                alt={item.name}
                                width={500}
                                height={350}
                                className="institution-image"
                                />
                            </div>

                            <div className="feature-box-icon">
                                <span className="icon-theme-color fbox-icon-middle">
                                <FaBookOpen />
                                </span>
                            </div>

                            <h5 className="feature-box-title">
                              <Link href={`/Institutions/${item.slug}`}>
                                {item.name}
                              </Link>
                            </h5>

                            </div>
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
