import type { Locale } from "./i18n/config";

/**
 * Eigen werkfoto's van Perfecthous, door de klant aangeleverd als WhatsApp-archief
 * (december 2026). Ze staan op `/projecten` in de sectie "Meer werk in beeld":
 * tegelwerk, stucwerk met ornamenten, sanitair en timmerwerk.
 *
 * De bestanden staan in `public/images/werk/`, al gedraaid en op 1600 px
 * gebracht. Elke foto heeft per taal een eigen omschrijving: "detailfoto 3" zegt
 * niets tegen iemand die de foto niet kan zien. Nieuwe foto's? Zet het bestand
 * erbij en voeg hier een regel toe; de galerij volgt de lijst.
 */
export type WerkPhoto = {
  src: string;
  alt: Record<Locale, string>;
};

export const werkPhotos: WerkPhoto[] = [
  {
    src: "/images/werk/entree-marmeren-treden.jpg",
    alt: {
      nl: "Entree met een zwarte voordeur, gepolijste marmeren treden en een zwarte granieten dorpel",
      en: "Entrance with a black front door, polished marble steps and a black granite threshold",
      ar: "مدخل بباب أسود ودرجات رخام مصقولة وعتبة من الجرانيت الأسود",
    },
  },
  {
    src: "/images/werk/verguld-kapiteel.jpg",
    alt: {
      nl: "Vergulde kapiteel van een ronde zuil, afgewerkt met bladgoud",
      en: "Gilded capital of a round column, finished with gold leaf",
      ar: "تاج مذهّب لعمود دائري، منجَز بورق الذهب",
    },
  },
  {
    src: "/images/werk/tuin-bestrating.jpg",
    alt: {
      nl: "Tuin met nieuwe bestrating, een pad van lichte stenen en een vers gazon",
      en: "Garden with new paving, a path of light stones and a fresh lawn",
      ar: "حديقة برصف جديد وممر من حجر فاتح ومرج جديد",
    },
  },
  {
    src: "/images/werk/stuc-kapiteel.jpg",
    alt: {
      nl: "Groot stucwerkkapiteel met bladornament en een vergulde rand",
      en: "Large plaster capital with leaf ornament and a gilded edge",
      ar: "تاج جبسي كبير بزخرفة ورقية وحافة مذهّبة",
    },
  },
  {
    src: "/images/werk/badkamer-tegels.jpg",
    alt: {
      nl: "Badkamer in afbouw met nieuwe wand- en vloertegels en een ligbad",
      en: "Bathroom under construction with new wall and floor tiles and a bath",
      ar: "حمام قيد التشطيب ببلاط جديد للجدران والأرضية وحوض استحمام",
    },
  },
  {
    src: "/images/werk/pad-bestrating.jpg",
    alt: {
      nl: "Pad van grijze bestrating tussen beplanting en een schutting",
      en: "Path of grey paving between plants and a fence",
      ar: "ممر من رصف رمادي بين النباتات وسياج",
    },
  },
  {
    src: "/images/werk/stucrelief-fries.jpg",
    alt: {
      nl: "Stucwerk met een uitgesneden reliëffries langs de rand van een wand",
      en: "Plasterwork with a carved relief frieze along the edge of a wall",
      ar: "جبس بفريز بارز منحوت على حافة جدار",
    },
  },
  {
    src: "/images/werk/zwevende-trap.jpg",
    alt: {
      nl: "Zwevende houten traptreden met een ingebouwde spot onder elke trede",
      en: "Floating wooden stair treads with a built-in spotlight under each step",
      ar: "درجات خشبية معلّقة بإضاءة مدمجة تحت كل درجة",
    },
  },
  {
    src: "/images/werk/terras-grote-tegels.jpg",
    alt: {
      nl: "Terras met groot formaat grijze tegels, strak in verband gelegd",
      en: "Patio with large-format grey tiles, laid in a tight bond",
      ar: "تراس ببلاط رمادي كبير الحجم مرصوف بإحكام",
    },
  },
  {
    src: "/images/werk/stuc-zuilen.jpg",
    alt: {
      nl: "Stucwerk met zuilen en ornamenten naast een spiegelwand",
      en: "Plasterwork with columns and ornaments beside a mirrored wall",
      ar: "جبس بأعمدة وزخارف بجوار جدار مرايا",
    },
  },
  {
    src: "/images/werk/plafond-houten-balken.jpg",
    alt: {
      nl: "Plafond met houten balken en inbouwspots",
      en: "Ceiling with wooden beams and recessed spotlights",
      ar: "سقف بعوارض خشبية وإضاءة مدمجة",
    },
  },
  {
    src: "/images/werk/wand-nis-tegels.jpg",
    alt: {
      nl: "Wand met groot formaat tegels en een ondiepe nis",
      en: "Wall with large-format tiles and a shallow niche",
      ar: "جدار ببلاط كبير الحجم وتجويف ضحل",
    },
  },
  {
    src: "/images/werk/kroonlijst-detail.jpg",
    alt: {
      nl: "Detail van een geprofileerde kroonlijst in stucwerk",
      en: "Detail of a moulded cornice in plasterwork",
      ar: "تفصيل كورنيش جبسي مصقول",
    },
  },
  {
    src: "/images/werk/wand-travertin.jpg",
    alt: {
      nl: "Wand met travertinestenen en een zwarte binnendeur",
      en: "Wall of travertine tiles with a black interior door",
      ar: "جدار من حجر الترافرتين مع باب داخلي أسود",
    },
  },
  {
    src: "/images/werk/balken-lichtnis.jpg",
    alt: {
      nl: "Houten balken in een nis, met verlichting tussen de balken",
      en: "Wooden beams in a recess, with lighting between the beams",
      ar: "عوارض خشبية في تجويف، بإضاءة بين العوارض",
    },
  },
  {
    src: "/images/werk/stuc-arcade.jpg",
    alt: {
      nl: "Gebogen stucarcade met spitsbogen en een vergulde rand",
      en: "Curved plaster arcade with pointed arches and a gilded edge",
      ar: "قوس جبسي منحنٍ بأقواس مدببة وحافة مذهّبة",
    },
  },
  {
    src: "/images/werk/wand-marmerdessin.jpg",
    alt: {
      nl: "Wandbetegeling met een marmerachtig dessin",
      en: "Wall tiling with a marble-like pattern",
      ar: "بلاط جدار بنقشة تشبه الرخام",
    },
  },
  {
    src: "/images/werk/trap-balken-spots.jpg",
    alt: {
      nl: "Houten balken boven een trapgat, met inbouwspots",
      en: "Wooden beams above a stairwell, with recessed spotlights",
      ar: "عوارض خشبية فوق بئر الدرج، بإضاءة مدمجة",
    },
  },
  {
    src: "/images/werk/stuc-strepen.jpg",
    alt: {
      nl: "Stucwerk met zwart-witte strepen en een doorschietende erker",
      en: "Plasterwork with black-and-white stripes and a projecting bay",
      ar: "جبس بخطوط سوداء وبيضاء ونافذة بارزة",
    },
  },
];
