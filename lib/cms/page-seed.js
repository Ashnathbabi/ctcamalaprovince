const ABOUT_HISTORY =
  "The history of Amala Province began on December 8, 1948, with the blessing and inauguration of Amala Convent in Thuckalay, Kottar Diocese. Until 1979, it was under the direct administration of the General Team. On May 30, 1979, it became Amala Region, with Rev. Sr. Stanislaus as its first Regional Superior. In 1988, Amala Region was raised to the status of a Province, with Rev. Sr. Mary Edna as its first Provincial Superior. Over the years, the province flourished, increasing in both the number of convents and members. The first Formation House was established in 1991, and in 1996, the Provincialate was relocated from Thuckalay to Samayapuram, Trichy. By 2013, Amala Province had grown significantly, leading to the formation of Vimala Region on January 16, 2013, with 16 convents. This later developed into a separate province. At present, Amala Province has 198 sisters in 28 convents, continuing its mission under the leadership of Sr. Amalore Mary, the current Provincial Superior.";

const APOSTOLATE =
  "From its inception, education has been a primary mission of the congregation. Our Sisters serve in schools, colleges, and schools for special children, shaping the future generations. The healing ministry is another major apostolate, with Sisters providing medical care in hospitals and dispensaries, particularly in rural areas. Sisters also engage in women empowerment programmes, including V-Guard stabilizer assembly units, printing press operations, and tailoring institutes, aimed at improving the livelihoods of rural women. Committed to Christian formation, our Sisters actively participate in catechesis and the animation of pious associations. Under the patronage of Our Lady of the Immaculate Conception, Amala Province continues its journey of holiness, keeping alive the spirit of Venerable Mother Eliswa through love and service.";

const CONGREGATION =
  "The Congregation of Teresian Carmelites (CTC), the first Carmelite Indigenous Congregation of India, was founded by Venerable Mother Eliswa Vakayil on February 13, 1866, in Koonammavu, Diocese of Verapoly, Kerala. God marvellously chose Mother Eliswa, a widow, as the foundress, with her daughter, Mother Anna, and sister, Mother Theresia, as co-foundresses and the first members of the congregation. Originally known as TOCD, the congregation was later divided into CMC and CTC in 1887, based on rites, as per the decree of Pope Leo XIII. In 1971, CTC was elevated to the status of an Institute of Pontifical Right by the Sacred Congregation for the Evangelization of Peoples. The congregation has expanded beyond Kerala, with its mission now spread across 55 dioceses in India, Africa, Germany, Italy, Sudan, America, and Rwanda. Today, CTC consists of twelve provinces, serving through 212 convents worldwide. The first CTC convent in Tamil Nadu was established in 1948, later leading to the formation of Amala and Vimala Provinces. Amala Province currently has 28 convents, with 198 sisters serving in 14 dioceses across Tamil Nadu.";

const HOME_INTRO =
  "The history of Amala Province began on December 8, 1948, with the blessing and inauguration of Amala Convent in Thuckalay, Kottar Diocese. Until 1979, it was under the direct administration of the General Team. On May 30, 1979, it became Amala Region, with Rev. Sr. Stanislaus as its first Regional Superior.";

export const SEEDED_PAGES = [
  {
    slug: "home",
    title: "Home",
    subtitle: "",
    bannerImage: "",
    sections: [
      {
        layout: "hero-slider",
        items: [
          { kind: "slide", imageUrl: "/images/home_page.jpg", imageAlt: "Home page", title: "Home page" },
          { kind: "slide", imageUrl: "/images/province.png", imageAlt: "Province", title: "Province" },
          { kind: "slide", imageUrl: "/images/IMG_6325.jpg", imageAlt: "Institution", title: "Institution" },
        ],
      },
      {
        layout: "image-text",
        align: "left",
        subtitle: "Shortly About us",
        title: "Welcome to Amala Province",
        body: HOME_INTRO,
        imageUrl: "/images/abt_matha.png",
        imageAlt: "Amala Province",
        linkUrl: "/about-us",
        linkLabel: "Learn More",
      },
      {
        layout: "icon-cards",
        items: [
          {
            kind: "card",
            title: "I’m New Here",
            body: "Introduction to our Province",
            imageUrl: "/images/3.png",
            linkUrl: "#",
            linkLabel: "Read More",
          },
          {
            kind: "card",
            title: "Our Motto",
            body: "Passion for Christ and compassion for humanity.",
            imageUrl: "/images/2.png",
            linkUrl: "#",
            linkLabel: "Read More",
          },
          {
            kind: "card",
            title: "Our Charism",
            body: "Contemplative union with God in a life of communion through charity and Ecclesial Service.",
            imageUrl: "/images/1.png",
            linkUrl: "#",
            linkLabel: "Read More",
          },
          {
            kind: "card",
            title: "Contact Us",
            body: "Find a group that’s right for you",
            imageUrl: "/images/contact_us.png",
            linkUrl: "/contact-us",
            linkLabel: "Read More",
          },
        ],
      },
      {
        layout: "team",
        title: "Our Administrator & Team",
        items: [
          {
            kind: "member",
            title: "Rev.Sr.Amalore Mary",
            subtitle: "Provincial Superior",
            imageUrl: "/images/admin.png",
            imageAlt: "Rev.Sr.Amalore Mary",
            value: "administrator",
            linkLabel: "administrator-image",
          },
          {
            kind: "member",
            title: "Provincial Teams",
            subtitle: "",
            imageUrl: "/images/teamsss.png",
            imageAlt: "Provincial Teams",
            value: "teams",
            linkLabel: "teams-image",
          },
        ],
      },
      {
        layout: "stats",
        items: [
          { kind: "stat", title: "Homes", value: "4" },
          { kind: "stat", title: "Communities", value: "29" },
          { kind: "stat", title: "Institutions", value: "19" },
          { kind: "stat", title: "Members", value: "50" },
        ],
      },
      {
        layout: "news-cards",
        title: "Latest News",
        items: [
          {
            kind: "card",
            title: "Auditorium Blessing",
            body: "New Auditorium Blessings in Little Champion School (CBSE), Pampanvilai",
            imageUrl: "/images/auditoium_blessing.png",
            linkUrl: "/christmas-day",
          },
          {
            kind: "card",
            title: "Silver & Golden Jubilee",
            body: "Silver Jubilee and Golden Jubilee Celebrations",
            imageUrl: "/images/silver_jubilee.png",
            linkUrl: "/annual-day",
          },
          {
            kind: "card",
            title: "Silver & Golden Jubilee",
            body: "Silver Jubilee and Golden Jubilee Celebrations",
            imageUrl: "/images/silver__jubilee.png",
            linkUrl: "/sports-day",
          },
          {
            kind: "card",
            title: "Celebrations",
            body: "Celebrations in sisters",
            imageUrl: "/images/celebration.png",
            linkUrl: "/inaguration-day",
          },
          {
            kind: "card",
            title: "Inaguration Day",
            body: "Inauguration of new Convent & Holistic Health Center at Kamanayakanpatti On 1 March 2025.",
            imageUrl: "/images/Kamanayakanpatti_inaguration2.png",
            linkUrl: "/funeral-day",
          },
          {
            kind: "card",
            title: "Inauguration Day",
            body: "Inauguration of new Convent & Holistic Health Center at Kamanayakanpatti On 1 March 2025.",
            imageUrl: "/images/Kamanayakanpatti_inaguration1.png",
            linkUrl: "/sisters-day",
          },
        ],
      },
    ],
  },
  {
    slug: "about-us",
    title: "About Us",
    bannerImage: "/images/breadcrumb/about-bg.jpg",
    sections: [
      { layout: "text", body: ABOUT_HISTORY },
      { layout: "heading", title: "Our Apostolate", body: APOSTOLATE },
    ],
  },
  {
    slug: "about-congregation",
    title: "About Congregation",
    bannerImage: "/images/breadcrumb/about-bg.jpg",
    sections: [
      {
        layout: "image-text",
        align: "left",
        title: "History Of Congregation",
        body: CONGREGATION,
        imageUrl: "/images/about_congregation.png",
        imageAlt: "About Congregation",
      },
    ],
  },
  {
    slug: "institutions",
    title: "Institutions",
    bannerImage: "/images/breadcrumb/about-bg.jpg",
    sections: [],
  },
  {
    slug: "communities",
    title: "Communities",
    bannerImage: "/images/breadcrumb/about-bg.jpg",
    sections: [],
  },
  {
    slug: "contact-us",
    title: "Contact US",
    bannerImage: "/images/breadcrumb/about-bg.jpg",
    sections: [],
  },
  {
    slug: "gallery",
    title: "Gallery",
    bannerImage: "/images/breadcrumb/about-bg.jpg",
    sections: [],
  },
];

export const SEEDED_GALLERY = {
  index: [
    { url: "/images/gallery/4-min.jpg", alt: "Gallery Image 1", title: "Gallery Image 1" },
    { url: "/images/gallery/IMG-20220118-WA0019_1-min.jpg", alt: "Gallery Image 2", title: "Gallery Image 2" },
    {
      url: "/images/gallery/WhatsApp_Image_2025-03-02_at_211703_3_2_11zon.jpg",
      alt: "Gallery Image 3",
      title: "Gallery Image 3",
    },
  ],
  categories: [
    {
      name: "Celebrations",
      slug: "celebrations",
      images: [
        { url: "/images/gallery/celebrations/image1.jpg", alt: "Celebrations Image 1" },
        { url: "/images/gallery/celebrations/image2.jpg", alt: "Celebrations Image 2" },
        { url: "/images/gallery/celebrations/image3.jpg", alt: "Celebrations Image 3" },
      ],
    },
    {
      name: "Silver & Golden Jubilee",
      slug: "silver-golden-jubilee",
      images: [
        { url: "/images/gallery/silver-golden-jubilee/image1.jpg", alt: "Silver Jubilee Image 1" },
        { url: "/images/gallery/silver-golden-jubilee/image2.jpg", alt: "Silver Jubilee Image 2" },
      ],
    },
    {
      name: "Inaguration at Kamanayakanpatti",
      slug: "inaguration",
      images: [
        { url: "/images/gallery/inaguration/image1.jpg", alt: "Inaguration Image 1" },
        { url: "/images/gallery/inaguration/image2.jpg", alt: "Inaguration Image 2" },
      ],
    },
    {
      name: "Inaguration at Manalikarai",
      slug: "inaguration-at-manalikarai",
      images: [
        { url: "/images/gallery/inaguration-at-manalikarai/image1.jpg", alt: "Manalikarai Inaguration Image 1" },
        { url: "/images/gallery/inaguration-at-manalikarai/image2.jpg", alt: "Manalikarai Inaguration Image 2" },
      ],
    },
  ],
};

export const INSTITUTION_EXTRAS = {
  "little-champion-school-kalladivilai": {
    coverImage: "/images/institutions/inner/littlekalladi.png",
    venue: "Little Champion School",
    address: "Kalladivilai",
    email: "school@example.com",
    phone: "+91 9876543210",
    websiteUrl: "https://example.com",
    images: [
      "/images/institutions/inner/IMG-20230724-WA0012_3_11zon.jpeg",
      "/images/institutions/inner/Inaguration_of_New_CBSE_2_11zon.jpeg",
      "/images/institutions/inner/WhatsApp_Image_2025-02-07_at_150507_1_11zon.jpg",
      "/images/institutions/inner/WhatsApp_Image_2025-02-07_at_150507_1_1_6_11zon.jpg",
      "/images/institutions/inner/WhatsApp_Image_2025-02-07_at_150609_5_11zon.jpg",
    ].map((url) => ({ url, caption: "New Auditorium Blessings" })),
  },
};

export const SEEDED_CONTACT = {
  pageTitle: "Contact US",
  bannerImage: "/images/breadcrumb/about-bg.jpg",
  addressLabel: "Provincial House Address",
  address:
    "Provincial Superior, CTC Provincialate, Amalagam, Pallividaipallam, Samayapuram - 621112, Trichy District.",
  contactLabel: "Contact Info",
  hoursLabel: "Work Timer",
  formHeading: "Fill the form below so we can get to know you and your needs better.",
  mapEmbedUrl: "https://www.google.com/maps?q=latitude%2Clongitude&z=14&t=m&output=embed",
  phones: [
    { label: "Mobile", number: "0431-2670563" },
    { label: "Mobile", number: "8525043523" },
  ],
  emails: [{ label: "Mail", address: "ctcamalaprovince@gmail.com" }],
  hours: [
    { label: "Monday - Friday", value: "09:00 - 20:00" },
    { label: "Sunday & Saturday", value: "10:30 - 22:0" },
  ],
};

export const SEEDED_FOOTER = {
  aboutTitle: "About Province",
  aboutBody:
    "The first Formation House was established in 1991, and in 1996, the Provincialate was relocated from Thuckalay to Samayapuram, Trichy. By 2013, Amala Province had grown significantly, leading to the formation of Vimala Region on January 16, 2013, with 16 convents.",
  copyright: "© 2026 PRIVATE POLICY || Powered By",
  phone: "0431-2670563, 8525043523",
  email: "ctcamalaprovince@gmail.com",
  address: "Amalgam, Pallividaipallam, Samayapuram - 621112,\nTrichy District.",
  facebookUrl: "https://www.facebook.com/",
  twitterUrl: "https://twitter.com/",
  youtubeUrl: "https://www.youtube.com/",
  instagramUrl: "https://www.instagram.com/",
  links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Administrator", href: "/administrator" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ],
};
