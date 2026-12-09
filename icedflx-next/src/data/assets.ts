// ICEDFLX Shared Image Dictionary & Product Catalog
export const IMAGES: Record<string, string> = {
  "h1": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838204/icedflx/defaults/h1.jpg",
  "h2": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838205/icedflx/defaults/h2.jpg",
  "h3": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838206/icedflx/defaults/h3.jpg",
  "h4": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838207/icedflx/defaults/h4.jpg",
  "neck": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838207/icedflx/defaults/neck.jpg",
  "brace": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838208/icedflx/defaults/brace.jpg",
  "watch": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838209/icedflx/defaults/watch.jpg",
  "rings": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838210/icedflx/defaults/rings.jpg",
  "cuff": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838210/icedflx/defaults/cuff.jpg",
  "knuck": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838211/icedflx/defaults/knuck.jpg",
  "wat4": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838212/icedflx/defaults/wat4.jpg",
  "ring4": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838213/icedflx/defaults/ring4.jpg",
  "logo": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838214/icedflx/defaults/logo.png",
  "cross": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838215/icedflx/defaults/cross.jpg",
  "grill": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838215/icedflx/defaults/grill.jpg",
  "signet": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838216/icedflx/defaults/signet.jpg",
  "mat_dia": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838217/icedflx/defaults/mat_dia.jpg",
  "mat_moi": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838218/icedflx/defaults/mat_moi.jpg",
  "mat_sil": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838219/icedflx/defaults/mat_sil.jpg",
  "mat_gld": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838219/icedflx/defaults/mat_gld.jpg",
  "logo_nav": "https://res.cloudinary.com/kmpf7aos/image/upload/v1796838220/icedflx/defaults/logo_nav.png"
};

export interface Product {
  id: string;
  name: string;
  category: string;
  badge: string;
  tagline: string;
  description: string;
  img: string;
  gallery: string[];
  specs: Record<string, string>;
  metalOptions?: string[];
  enquireCta?: string;
  backCta?: string;
}

export const PRODUCTS: Product[] = [
  {
    "id": "iced-cross",
    "name": "Pendants",
    "category": "Pendants",
    "badge": "SIGNATURE",
    "tagline": "A symbol with serious attitude.",
    "description": "Statement pendants crafted to turn heads\u2014from iced-out crosses to custom logos and medallions. Every pendant is 100% customised to your exact size, metal, stone choice, and personal vision.",
    "img": "cross",
    "gallery": [
      "cross",
      "h1",
      "neck",
      "h4"
    ],
    "specs": {
      "Setting": "Micro-Pav\u00e9 & Channel Baguette",
      "Dimensions": "72mm \u00d7 44mm",
      "CAD Lead": "24\u201348 Hours",
      "Finish": "Hand-Set Mirror Polish"
    }
  },
  {
    "id": "skeleton-watch",
    "name": "Watch",
    "category": "Watch",
    "badge": "BUSSDOWN",
    "tagline": "Time looks better with an edge.",
    "description": "Bold street-luxury watches with skeleton dials and baguette-set bezels. Every timepiece is customised to your exact wrist size, metal finish, and stone preference.",
    "img": "wat4",
    "gallery": [
      "wat4",
      "watch",
      "h2",
      "h4"
    ],
    "specs": {
      "Setting": "Invisible Baguette & Pav\u00e9",
      "Case Size": "41mm Solid Cast",
      "Movement": "Automatic Skeleton",
      "Finish": "Triple Mirror Polish"
    }
  },
  {
    "id": "full-set-grillz",
    "name": "Grills",
    "category": "Grills",
    "badge": "CUSTOM FIT",
    "tagline": "Your smile. Your signature.",
    "description": "Custom-fitted top and bottom grillz built for bold hip-hop energy. Every set is individually sculpted and customised to your exact dental mold, metal, and diamond layout.",
    "img": "grill",
    "gallery": [
      "grill",
      "h3",
      "knuck",
      "h1"
    ],
    "specs": {
      "Setting": "Honeycomb Micro-Pav\u00e9",
      "Coverage": "8 Top / 8 Bottom",
      "Fit": "Precision Mold Kit",
      "Finish": "Hand-Set VVS Ice"
    }
  },
  {
    "id": "bolt-ring",
    "name": "Ring",
    "category": "Ring",
    "badge": "ELECTRIC EDGE",
    "tagline": "Small detail. Big impact.",
    "description": "Architectural statement rings\u2014from sharp lightning bolts to heavy iced signets. Every ring is customised to your exact finger size, metal, stone cut, and detailing.",
    "img": "ring4",
    "gallery": [
      "ring4",
      "rings",
      "knuck",
      "h1"
    ],
    "specs": {
      "Setting": "Bevel Micro-Pav\u00e9",
      "Band": "Heavy Comfort-Fit",
      "CAD Lead": "24 Hours",
      "Finish": "Mirror Rose & White"
    }
  },
  {
    "id": "onyx-link",
    "name": "Bracelets",
    "category": "Bracelets",
    "badge": "ARCHIVE",
    "tagline": "Dark details. Iced-out attitude.",
    "description": "Heavy iced-out bracelets and onyx-inlaid links made for everyday flex. Every bracelet is customised to your exact wrist length, link width, metal, and stone setting.",
    "img": "cuff",
    "gallery": [
      "cuff",
      "brace",
      "h2",
      "neck"
    ],
    "specs": {
      "Setting": "Channel Baguette + Onyx",
      "Clasp": "Double-Lock Box",
      "Finish": "Triple Mirror Polish",
      "CAD Lead": "24\u201348 Hours"
    }
  },
  {
    "id": "green-signet-lightning-chain",
    "name": "Chains",
    "category": "Chains",
    "badge": "SIGNATURE",
    "tagline": "A different kind of energy.",
    "description": "Signature Cuban links, lightning chains, and custom pieces engineered to drape cleanly. Every chain is customised to your exact length, thickness, clasp, metal, and stone preference.",
    "img": "neck",
    "gallery": [
      "neck",
      "signet",
      "h1",
      "h2"
    ],
    "specs": {
      "Setting": "Flush Pav\u00e9 + Green Accent",
      "Lengths": "18\" / 20\" / 22\" Custom",
      "Clasp": "Safety Tongue Box",
      "Finish": "Hand-Set Mirror Polish"
    }
  }
];
