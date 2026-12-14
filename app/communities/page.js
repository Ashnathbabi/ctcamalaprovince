import Image from "next/image";
import "./Communities.css";
import InnerPageLayout from "../components/InnerPageLayout";


const communities = [
  {
    name: "Amalagam, Samayapuram",
    date: "08 December 1995",
    image: "/images/communities/Amalagam-Samayapuram.png",
    address: [
      "Amalagam, Pallividaipalam,",
      "Samayapuram- 621 112, Trichy District, Tamilnadu.",
    ],
  },
  {
    name: "Amala Convent, Thuckalay",
    date: "08 December 1948",
    image: "/images/communities/Thuckalay.png",
    address: [
      "Carmel Novitiate House, Pampanvilai – 629 201,",
      "Asaripallam (Via), K.K. Dist",
    ],
  },
  {
    name: "St.Joseph's Carmel Matric. School- Aruppukottai",
    date: "24 April 1993",
    image: "/images/communities/aruppukottai.png",
    address: [
      "Amala Convent,",
      "Thuckalay- 629 175, K.K. District.",
    ],
  },
  {
    name: "St.Francis Xavier's Convent, En.Puthenthurai",
    date: "16 June 1952",
    image: "/images/communities/Puthenthurai.png",
    address: [
      "St. Francis Xavier’s Convent, Keezhkulam (Via),",
      "En- Puthenthurai - 629 193, K.K. District.",
    ],
  },
  {
    name: "St.Teresa's Convent, Manalikarai",
    date: "23 September 1962",
    image: "/images/communities/Manalikarai.png",
    address: [
      "St. Teresa’s Convent,",
      "Manalikarai – 629 164, K.K. District",
    ],
  },
  {
    name: "Sahaya Matha Anbu Illam, Vavarai",
    date: "29 May 1976",
    image: "/images/communities/Vavarai.png",
    address: [
      "Sahaya Matha Anbu Illam, S.T. Mangadu,",
      "Vavarai – 629 172, K.K. District",
    ],
  },
  {
    name: "St.Joseph's Convent, Neerodi",
    date: "01 May 1985",
    image: "/images/communities/Neerodi.png",
    address: [
      "St. Joseph’s Carmel Convent,",
      "Kollamkode, Neerodi – 629 160, K.K. District.",
    ],
  },
  {
    name: "Carmel Convent, Kurusady",
    date: "01 May 1985",
    image: "/images/communities/Kurusady.png",
    address: [
      "Carmel Convent, Holy Cross College Road,",
      "Kurusady – 629 004, Nagercoil, K.K. District.",
    ],
  },
  {
    name: "Sirumala Convent, Surulacode",
    date: "05 October 1985",
    image: "/images/communities/Sirumalar -Surulacode.png",
    address: [
      "Sirumalar Carmel Illam, Manalikarai (Via), Mukkampala,",
      "Surulacode – 629 164, K.K. District.",
    ],
  },
  {
    name: "St.Joseph's Carmel Convent, Aruppukottai",
    date: "20 May 1989",
    image: "/images/communities/aruppukottai.png",
    address: [
      "St. Joseph’s Carmel Convent, Opp. Union Office,",
      "Aruppukottai- 626 101, Virudhunagar District.",
    ],
  },
  {
    name: "Carmel Bhavan, Vizhunthayabalam",
    date: "16 July 1990",
    image: "/images/communities/Vizhunthayabalam.png",
    address: [
      "Carmel Bhavan, Vizhunthayambalam,",
      "Thengapattanam (Via), Pin: 629 173, K.K. District",
    ],
  },
  {
    name: "Holy Redeemer's Convent, Pettavaithalai",
    date: "20 May 1991",
    image: "/images/communities/Pettavaithalai.png",
    address: [
      "Holy Redeemer’s Convent, Palamcavery, Pettavaithalai,",
      "Pin: 629 112, Trichy District.",
    ],
  },
  {
    name: "St.Francis Assisi Convent, Marthal",
    date: "11 June 1991",
    image: "/images/communities/marthal.png",
    address: [
      "Holy Redeemer’s Convent, Palamcavery, Pettavaithalai,",
      "Pin: 629 112, Trichy District.",
    ],
  },
  {
    name: "Infant Jesus Convent, Surulacode",
    date: "24 August 1991",
    image: "/images/communities/infantjesusconventsurulacode.png",
    address: [
      "Infant Jesus Convent, Mukkampala (Via),",
      "Surulacode – 629 164, K.K. District.",
    ],
  },
  {
    name: "Holy Angel's Convent, Chentharai",
    date: "16 July 1992",
    image: "/images/communities/Chentharai.png",
    address: [
      "Holy Angel’s Convent, Keezhkulam (Via),",
      "Chentharai – 629 193, K.K. District.",
    ],
  },
  {
    name: "Teresian Carmel Convent, Pagaianjan",
    date: "11 June 2000",
    image: "/images/communities/Pagaianjan.png",
    address: [
      "Teresian Carmel Convent, Pagaianjan – 630 554,",
      "Sethambal, Sivagangai District",
    ],
  },
  {
    name: "St.Camillus Convent, En.Puthenthurai",
    date: "21 May 2002",
    image: "/images/communities/St.Camillus convent.png",
    address: [
      "St. Camillus Convent, En- Puthenthurai – 629 193,",
      "Keezhkulam (Via), K.K. District.",
    ],
  },
  {
    name: "Teresian Carmel Convent, OFT",
    date: "24 April 2003",
    image: "/images/communities/oft.png",
    address: [
      "Teresian Carmel Convent, Poolangudi Colony,",
      "H.A.P.P. – 620 025, Trichy District.",
    ],
  },
  {
    name: "Jebamalai Convent, Nochiodaipatty",
    date: "28 October 2003",
    image: "/images/communities/Nochiodaipatti.png",
    address: [
      "JebaMalai Convent, Ephenesar Compound,",
      "Nochiodaipatti – 624 001, Dindigul District.",
    ],
  },
  {
    name: "Teresian Carmel Convent, Mela Illathakulam",
    date: "11 June 2008",
    image: "/images/communities/Mela Illadaikulam.png",
    address: [
      "Teresian Carmel Convent, Mela Illandaikulam – 627 951,",
      "Devarkulam (Via), Tirunelveli District",
    ],
  },
  {
    name: "Teresian Carmel Convent, Tuticorin",
    date: "06 January 2008",
    image: "/images/communities/Tuticorin.png",
    address: [
      "Teresian Carmel Convent, Koilpillai Villai,",
      "Arockiapuram (P.O.), 628 002, Tuticorin District.",
    ],
  },
  {
    name: "Avila Convent, Kanyakumari",
    date: "24 September 2008",
    image: "/images/communities/Kanyakumari.png",
    address: [
      "Avila Convent, North (Near) Railway Station,",
      "Avila Street, Kanyakumari 629 702, K.K. District.",
    ],
  },
  {
    name: "Teresian Carmel Convent, Mugapperu",
    date: "12 June 2015",
    image: "/images/communities/Chennai.png",
    address: [
      "Teresian Carmelite Convent No: LIG- 1/137, TNHB,",
      "Phase 1, Nolambur, Chennai. Pin - 600037.",
    ],
  },
  {
    name: "Teresa Bhavan, Mangalakuntu",
    date: "19 March 2016",
    image: "/images/communities/Mangalakuntu.png",
    address: [
      "St. Teresa Bhavan, Mangalakuntu (Po),",
      "K.K. District - 629 178, Tamil Nadu.",
    ],
  },
  {
    name: "Teresian Cenobia, Coimbatore",
    date: "07 January 2021",
    image: "/images/communities/Coimbatore.png",
    address: [
      "Teresian Cenobia, D168 Ramaswamy Nager,",
      "Airport Road, Sitra, Coimbatore Dist. 641 014",
    ],
  },
  {
    name: "Lisieux Bhavan, Ooty",
    date: "30 May 2022",
    image: "/images/communities/lisieu havanManjoorOoty.png",
    address: [
      "Lisieux Bhavan, Near Government Hospital, Manjoor,",
      "Kunda Bridge- Post, Nilgris Dist. 643 219",
    ],
  },
  {
    name: "Carmel Bhavan, Kalladivilai",
    date: "22 July 2023",
    image: "/images/communities/Kaladivilai.png",
    address: [
      "Carmel Bhavan, Kalladivilai,",
      "Agastheeswaram T.K, Kanyakumari Dist. Pin - 629 602",
    ],
  },
  {
    name: "Queen Mary's Bhavan, Kamanayakanpatti",
    date: "27 January 2024",
    image: "/images/communities/Kamanayakanpatti.png",
    address: [
      "Queen Mary’s Bhavan, 2/38, North Street,",
      "Kamanayakanpatti Kayathar Tk., Tuticorin - 628120",
    ],
  },
  {
    name: "St. Joseph Sweet Home",
    date: "29 November 2025",
    image: "/images/communities/inaguration_manlikarai.png",
    address: ["Manalikarai - 629164, K. K. Dist"],
  },
];

export default function Communities() {
  return (
    <InnerPageLayout
              title="Communities"
              backgroundImage="/images/breadcrumb/about-bg.jpg"
            >
    <section className="Institution_main">
      <div className="container">
        <div className="communities_grid">
          {communities.map((community, index) => (
            <article className="community_card" key={index}>
              <div className="community_image">
                <Image
                  src={community.image}
                  alt={community.name}
                  width={700}
                  height={450}
                  className="community_img"
                />
                <div className="community_overlay">
                  <span className="community_plus">+</span>
                </div>
              </div>

              <div className="nazareth_post_info_container">
                <div className="post_meta">
                  <span className="post_meta_item post_date">
                    {community.date}
                  </span>
                </div>

                <div className="post_header">
                  <h2 className="post_title">{community.name}</h2>
                </div>

                <div className="post_content">
                  {community.address.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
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