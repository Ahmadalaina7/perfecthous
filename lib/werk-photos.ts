import type { Locale } from "./i18n/config";

/**
 * Eigen werkfoto's van Perfecthous, door de klant aangeleverd als WhatsApp-archief
 * (december 2026). Ze staan op `/projecten` in de sectie "Meer werk in beeld":
 * tegelwerk, stucwerk met ornamenten, sanitair, timmerwerk en afbouw.
 *
 * Elk beeld heeft drie lagen tekst:
 * - `label`: de discipline, in de kleine kapitalen boven de foto (zoals het
 *   eyebrow-label elders op de site);
 * - `caption`: één zakelijke regel onder de foto, in de trant van een portfolio;
 * - `alt`: de volledige beschrijving voor een schermlezer, per taal.
 *
 * De bestanden staan in `public/images/werk/`, al gedraaid en tot 1600 px
 * verkleind (kleiner bronmateriaal wordt niet opgeschaald). Nieuwe foto's? Zet
 * het bestand erbij en voeg hier een regel toe; de galerij volgt de lijst.
 */
export type WerkPhoto = {
  src: string;
  label: Record<Locale, string>;
  caption: Record<Locale, string>;
  alt: Record<Locale, string>;
};

export const werkPhotos: WerkPhoto[] = [
  {
    src: "/images/werk/entree-marmeren-treden.jpg",
    label: { nl: "Tegelwerk", en: "Tiling", ar: "أعمال البلاط" },
    caption: { nl: "Entree · marmer en graniet", en: "Entrance · marble and granite", ar: "مدخل · رخام وجرانيت" },
    alt: {
      nl: "Entree met een zwarte voordeur, gepolijste marmeren treden en een zwarte granieten dorpel",
      en: "Entrance with a black front door, polished marble steps and a black granite threshold",
      ar: "مدخل بباب أسود ودرجات رخام مصقولة وعتبة من الجرانيت الأسود",
    },
  },
  {
    src: "/images/werk/verguld-kapiteel.jpg",
    label: { nl: "Stucwerk", en: "Plasterwork", ar: "أعمال الجبس" },
    caption: { nl: "Kapiteel · bladgoud", en: "Capital · gold leaf", ar: "تاج · ورق ذهب" },
    alt: {
      nl: "Vergulde kapiteel van een ronde zuil, afgewerkt met bladgoud",
      en: "Gilded capital of a round column, finished with gold leaf",
      ar: "تاج مذهّب لعمود دائري، منجَز بورق الذهب",
    },
  },
  {
    src: "/images/werk/tuin-bestrating.jpg",
    label: { nl: "Tegelwerk", en: "Tiling", ar: "أعمال البلاط" },
    caption: { nl: "Tuin · bestrating en gazon", en: "Garden · paving and lawn", ar: "حديقة · رصف ومرج" },
    alt: {
      nl: "Tuin met nieuwe bestrating, een pad van lichte stenen en een vers gazon",
      en: "Garden with new paving, a path of light stones and a fresh lawn",
      ar: "حديقة برصف جديد وممر من حجر فاتح ومرج جديد",
    },
  },
  {
    src: "/images/werk/stuc-kapiteel.jpg",
    label: { nl: "Stucwerk", en: "Plasterwork", ar: "أعمال الجبس" },
    caption: { nl: "Kapiteel · bladornament", en: "Capital · leaf ornament", ar: "تاج · زخرفة ورقية" },
    alt: {
      nl: "Groot stucwerkkapiteel met bladornament en een vergulde rand",
      en: "Large plaster capital with leaf ornament and a gilded edge",
      ar: "تاج جبسي كبير بزخرفة ورقية وحافة مذهّبة",
    },
  },
  {
    src: "/images/werk/badkamer-tegels.jpg",
    label: { nl: "Tegelwerk", en: "Tiling", ar: "أعمال البلاط" },
    caption: { nl: "Badkamer · tegelwerk", en: "Bathroom · tiling", ar: "حمام · بلاط" },
    alt: {
      nl: "Badkamer in afbouw met nieuwe wand- en vloertegels en een ligbad",
      en: "Bathroom under construction with new wall and floor tiles and a bath",
      ar: "حمام قيد التشطيب ببلاط جديد للجدران والأرضية وحوض استحمام",
    },
  },
  {
    src: "/images/werk/pad-bestrating.jpg",
    label: { nl: "Tegelwerk", en: "Tiling", ar: "أعمال البلاط" },
    caption: { nl: "Pad · bestrating in de tuin", en: "Path · garden paving", ar: "ممر · رصف في الحديقة" },
    alt: {
      nl: "Pad van grijze bestrating tussen beplanting en een schutting",
      en: "Path of grey paving between plants and a fence",
      ar: "ممر من رصف رمادي بين النباتات وسياج",
    },
  },
  {
    src: "/images/werk/stucrelief-fries.jpg",
    label: { nl: "Stucwerk", en: "Plasterwork", ar: "أعمال الجبس" },
    caption: { nl: "Fries · uitgesneden reliëf", en: "Frieze · carved relief", ar: "فريز · نقش بارز" },
    alt: {
      nl: "Stucwerk met een uitgesneden reliëffries langs de rand van een wand",
      en: "Plasterwork with a carved relief frieze along the edge of a wall",
      ar: "جبس بفريز بارز منحوت على حافة جدار",
    },
  },
  {
    src: "/images/werk/zwevende-trap.jpg",
    label: { nl: "Timmerwerk", en: "Carpentry", ar: "النجارة" },
    caption: { nl: "Trap · zwevende treden", en: "Stairs · floating treads", ar: "درج · درجات معلّقة" },
    alt: {
      nl: "Zwevende houten traptreden met een ingebouwde spot onder elke trede",
      en: "Floating wooden stair treads with a built-in spotlight under each step",
      ar: "درجات خشبية معلّقة بإضاءة مدمجة تحت كل درجة",
    },
  },
  {
    src: "/images/werk/terras-grote-tegels.jpg",
    label: { nl: "Tegelwerk", en: "Tiling", ar: "أعمال البلاط" },
    caption: { nl: "Terras · groot formaat tegels", en: "Patio · large-format tiles", ar: "تراس · بلاط كبير" },
    alt: {
      nl: "Terras met groot formaat grijze tegels, strak in verband gelegd",
      en: "Patio with large-format grey tiles, laid in a tight bond",
      ar: "تراس ببلاط رمادي كبير الحجم مرصوف بإحكام",
    },
  },
  {
    src: "/images/werk/stuc-relief.jpg",
    label: { nl: "Stucwerk", en: "Plasterwork", ar: "أعمال الجبس" },
    caption: { nl: "Wand · ornamentpaneel", en: "Wall · ornament panel", ar: "جدار · لوح زخرفي" },
    alt: {
      nl: "Wand met stucwerk en een uitgesneden ornamentpaneel",
      en: "Wall with plasterwork and a carved ornament panel",
      ar: "جدار بجبس ولوح زخرفي منحوت",
    },
  },
  {
    src: "/images/werk/plafond-houten-balken.jpg",
    label: { nl: "Timmerwerk", en: "Carpentry", ar: "النجارة" },
    caption: { nl: "Plafond · houten balken", en: "Ceiling · wooden beams", ar: "سقف · عوارض خشبية" },
    alt: {
      nl: "Plafond met houten balken en inbouwspots",
      en: "Ceiling with wooden beams and recessed spotlights",
      ar: "سقف بعوارض خشبية وإضاءة مدمجة",
    },
  },
  {
    src: "/images/werk/nis-natuursteen-led.jpg",
    label: { nl: "Afbouw", en: "Finishing", ar: "التشطيب" },
    caption: { nl: "Nis · natuursteen en led", en: "Niche · natural stone and LED", ar: "تجويف · حجر طبيعي وإضاءة" },
    alt: {
      nl: "Nis met natuursteen en led-verlichting",
      en: "Niche with natural stone and LED lighting",
      ar: "تجويف بحجر طبيعي وإضاءة LED",
    },
  },
  {
    src: "/images/werk/kroonlijst-detail.jpg",
    label: { nl: "Stucwerk", en: "Plasterwork", ar: "أعمال الجبس" },
    caption: { nl: "Kroonlijst · profielwerk", en: "Cornice · mouldings", ar: "كورنيش · بروفيلات" },
    alt: {
      nl: "Detail van een geprofileerde kroonlijst in stucwerk",
      en: "Detail of a moulded cornice in plasterwork",
      ar: "تفصيل كورنيش جبسي مصقول",
    },
  },
  {
    src: "/images/werk/wand-travertin.jpg",
    label: { nl: "Tegelwerk", en: "Tiling", ar: "أعمال البلاط" },
    caption: { nl: "Wand · travertin en staal", en: "Wall · travertine and steel", ar: "جدار · ترافرتين وفولاذ" },
    alt: {
      nl: "Wand met travertinestenen en een zwarte binnendeur",
      en: "Wall of travertine tiles with a black interior door",
      ar: "جدار من حجر الترافرتين مع باب داخلي أسود",
    },
  },
  {
    src: "/images/werk/balken-lichtnis.jpg",
    label: { nl: "Timmerwerk", en: "Carpentry", ar: "النجارة" },
    caption: { nl: "Nis · balken met licht", en: "Recess · lit beams", ar: "تجويف · عوارض بإضاءة" },
    alt: {
      nl: "Houten balken in een nis, met verlichting tussen de balken",
      en: "Wooden beams in a recess, with lighting between the beams",
      ar: "عوارض خشبية في تجويف، بإضاءة بين العوارض",
    },
  },
  {
    src: "/images/werk/stuc-arcade.jpg",
    label: { nl: "Stucwerk", en: "Plasterwork", ar: "أعمال الجبس" },
    caption: { nl: "Arcade · spitsbogen", en: "Arcade · pointed arches", ar: "قوس · أقواس مدببة" },
    alt: {
      nl: "Gebogen stucarcade met spitsbogen en een vergulde rand",
      en: "Curved plaster arcade with pointed arches and a gilded edge",
      ar: "قوس جبسي منحنٍ بأقواس مدببة وحافة مذهّبة",
    },
  },
  {
    src: "/images/werk/wand-marmerdessin.jpg",
    label: { nl: "Tegelwerk", en: "Tiling", ar: "أعمال البلاط" },
    caption: { nl: "Wand · marmerdessin", en: "Wall · marble pattern", ar: "جدار · نقشة رخام" },
    alt: {
      nl: "Wandbetegeling met een marmerachtig dessin",
      en: "Wall tiling with a marble-like pattern",
      ar: "بلاط جدار بنقشة تشبه الرخام",
    },
  },
  {
    src: "/images/werk/trap-balken-spots.jpg",
    label: { nl: "Timmerwerk", en: "Carpentry", ar: "النجارة" },
    caption: { nl: "Trapgat · balken en spots", en: "Stairwell · beams and spots", ar: "بئر الدرج · عوارض وإضاءة" },
    alt: {
      nl: "Houten balken boven een trapgat, met inbouwspots",
      en: "Wooden beams above a stairwell, with recessed spotlights",
      ar: "عوارض خشبية فوق بئر الدرج، بإضاءة مدمجة",
    },
  },
  {
    src: "/images/werk/bestrating-opstap.jpg",
    label: { nl: "Tegelwerk", en: "Tiling", ar: "أعمال البلاط" },
    caption: { nl: "Opstap · tegelwerk", en: "Step · tiling", ar: "درجات · بلاط" },
    alt: {
      nl: "Bestrating met een opstap van tegels naar de voordeur",
      en: "Paving with a tiled step up to the front door",
      ar: "رصف بدرجات من البلاط إلى الباب الأمامي",
    },
  },
];
