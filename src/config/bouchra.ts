export interface Model {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly photos: ReadonlyArray<{
    readonly url: string;
    readonly label: string;
    readonly smokeOrigin?: readonly [number, number];
  }>;
}

const directions = "https://www.google.com/maps/dir/?api=1&destination=";

export const bouchra = {
  name: "Bouchra Unique Interior",
  logo: "/bouchra/logo.jpeg",
  expoLogo: "/bouchra/djoloff-expo.jpeg",
  cover: "/bouchra/safar-bleu.jpeg",
  whatsapp: "",
  phones: [
    { number: "+221775447668", label: "+221 77 544 76 68" },
    { number: "+221766931313", label: "+221 76 693 13 13" },
  ],
  shopAddress: "2 voies Liberté 6, Dakar",
  shopMapsUrl: directions + encodeURIComponent("2 voies Liberté 6, Dakar, Sénégal"),
  instagram: "",
  facebook: "",
  stand: "",
  publicUrl: "",
  buildingPhoto: "/bouchra/chambre-de-commerce.png",
  mapsUrl: directions + encodeURIComponent("Chambre de Commerce, 1 place de l’Indépendance, Dakar"),
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSejf5oHe9wstP8t3CbWGUOVdzEz3fFg7xwqppAxyox7AcSqbg/viewform?usp=publish-editor",
};

export const models: ReadonlyArray<Model> = [
  {
    id: "bouchra",
    name: "Bouchra",
    description: "Un encensoir sur pied, avec un corps blanc et un couvercle bleu.",
    photos: [{ url: "/bouchra/bouchra.jpeg", label: "Bleu et blanc", smokeOrigin: [37, 41] }],
  },
  {
    id: "safar",
    name: "Safar",
    description: "Des motifs floraux et un support doré aux lignes rayonnantes.",
    photos: [
      { url: "/bouchra/safar-bleu.jpeg", label: "Bleu pétrole", smokeOrigin: [51.5, 43] },
      { url: "/bouchra/safar-jaune.jpeg", label: "Jaune ocre", smokeOrigin: [51, 41] },
      { url: "/bouchra/safar-noir.jpeg", label: "Noir et doré", smokeOrigin: [50, 43] },
    ],
  },
  {
    id: "sakina",
    name: "Sakina",
    description: "Une silhouette ronde et un couvercle ajouré de motifs en cœur.",
    photos: [
      { url: "/bouchra/sakina-blanc.jpeg", label: "Blanc et doré", smokeOrigin: [50, 36] },
      { url: "/bouchra/sakina-bois.jpeg", label: "Finition bois", smokeOrigin: [51, 37] },
    ],
  },
  {
    id: "fatkha",
    name: "Fatkha",
    description: "Un couvercle texturé surmonté d’une anse dorée.",
    photos: [
      { url: "/bouchra/fatkha-noir.jpeg", label: "Noir sur pieds", smokeOrigin: [44, 35] },
      {
        url: "/bouchra/fatkha-orange.jpeg",
        label: "Orange sur support rayonnant",
        smokeOrigin: [50, 38],
      },
    ],
  },
  {
    id: "noura",
    name: "Noura",
    description: "Une forme élancée, percée d’ouvertures rondes et posée sur une coupelle dorée.",
    photos: [
      { url: "/bouchra/noura-cuivre.jpeg", label: "Cuivré et doré", smokeOrigin: [52, 45] },
      { url: "/bouchra/noura-orange.jpeg", label: "Orange et doré", smokeOrigin: [52, 46] },
    ],
  },
  {
    id: "ramses",
    name: "Ramses",
    description: "Une silhouette évasée, en violet profond avec des détails dorés.",
    photos: [{ url: "/bouchra/ramses.jpeg", label: "Violet et doré", smokeOrigin: [60, 37.5] }],
  },
  {
    id: "kenza-coupe",
    name: "Kenza Coupe",
    description: "Une coupe noire aux lignes géométriques, présentée avec et sans son couvercle.",
    photos: [
      { url: "/bouchra/kenza-ferme.jpeg", label: "Avec couvercle", smokeOrigin: [53, 33.5] },
      { url: "/bouchra/kenza-ouvert.jpeg", label: "Sans couvercle" },
    ],
  },
  {
    id: "duo-coupe",
    name: "Duo Coupe",
    description: "Deux coupes évasées de tailles différentes, avec un intérieur doré.",
    photos: [
      { url: "/bouchra/duo-coupe-noir.jpeg", label: "Noir et doré" },
      { url: "/bouchra/duo-coupe-cuivre.jpeg", label: "Cuivré et doré" },
    ],
  },
  {
    id: "rondelle-xxl",
    name: "Rondelle XXL",
    description: "Un volume généreux et un support doré en boucles.",
    photos: [{ url: "/bouchra/rondelle-xxl.jpeg", label: "Noir et doré", smokeOrigin: [65, 39] }],
  },
  {
    id: "duo-abeilles",
    name: "Duo Abeilles",
    description: "Deux encensoirs aux courbes étagées, proposés en deux finitions.",
    photos: [
      { url: "/bouchra/duo-abeilles-bois.jpeg", label: "Finition bois", smokeOrigin: [26, 39] },
      { url: "/bouchra/duo-abeilles-noir.jpeg", label: "Noir et doré", smokeOrigin: [23, 40] },
    ],
  },
  {
    id: "la-dily",
    name: "La Dily",
    description: "Une coupe asymétrique noire à l’intérieur doré, sur un support rayonnant.",
    photos: [{ url: "/bouchra/la-dily.jpeg", label: "Noir et doré" }],
  },
];

export const expoOpensAt = Date.parse("2026-12-16T16:00:00Z");
export const expoEndsAt = Date.parse("2026-12-19T20:00:00Z");

export const attendanceDates = [
  {
    id: "2026-12-16",
    label: "Ouverture & cocktail",
    date: "Mercredi 16 décembre",
    hours: "À 16 h",
  },
  { id: "2026-12-17", label: "Exposition", date: "Jeudi 17 décembre", hours: "9 h – 20 h" },
  { id: "2026-12-18", label: "Exposition", date: "Vendredi 18 décembre", hours: "9 h – 20 h" },
  { id: "2026-12-19", label: "Exposition", date: "Samedi 19 décembre", hours: "9 h – 20 h" },
];
export const companionChoices = Array.from({ length: 11 }, (_, index) => index);
export const collectionRedirectMs = 7000;
