// ── Centralized service data ──────────────────────────────────────────────────
// Used by both Services page (cards) and BookAppointment page (dropdowns)

export interface ServiceEntry {
  category: string;
  id: string;          // slug used in URL query param
  emoji: string;
  services: string[];
}

export const servicesData: ServiceEntry[] = [
  {
    id: "bleach",
    category: "Bleach Services",
    emoji: "💆‍♀️",
    services: [
      "Face Bleach",
      "Face with Neck",
      "Face with Blouse Length",
      "Full Hand & Leg",
      "Half Hand & Leg",
      "Feet Bleach",
      "Under Arms Bleach",
      "Full Body Bleach",
    ],
  },
  {
    id: "hair",
    category: "Hair Cut & Colouring",
    emoji: "✂️",
    services: [
      "Straight Cut",
      "U Cut",
      "Deep U Cut",
      "V Cut",
      "Deep V Cut",
      "One Strip Hair Colour",
      "Block Professional Hair Colour",
    ],
  },
  {
    id: "facial",
    category: "Facial Services",
    emoji: "🌸",
    services: [
      "Herbal Facial",
      "Facial",
      "Instant Glow",
      "Aroma Magic",
      "Oxy Glow",
      "Wine Facial",
      "Silver Facial",
      "Pearl Facial",
      "Gold Facial",
      "Diamond Facial",
      "Platinum Facial",
      "Whitening Facial",
      "D-Tan Facial",
    ],
  },
  {
    id: "massage",
    category: "Hot Oil Massage",
    emoji: "💆",
    services: ["Head Massage", "Foot Massage", "Hand Massage"],
  },
  {
    id: "makeup",
    category: "Makeup Services",
    emoji: "💄",
    services: [
      "Light Makeup",
      "Party Makeup",
      "Normal Bridal Makeup",
      "HD Bridal Makeup",
      "Pro HD Bridal Makeup",
      "Shoot Makeup",
    ],
  },
  {
    id: "hairtreatment",
    category: "Hair Treatment",
    emoji: "💇‍♀️",
    services: ["Hair Spa", "Hair Keratin", "Hair Straightening", "Hair Smoothing"],
  },

  {
    id: "mehandi",
    category: "Mehandi",
    emoji: "🌿",
    services: [
      "₹100 Palm Length (One Side)",
      "₹100 Palm Length (Both Sides)",
      "₹300 Up to Palm Length (One / Both)",
      "Bangle Length Mehandi",
      "Full Hand Mehandi",
      "Half Hand Mehandi",
      "Elbow Length Mehandi",
      "Above Elbow Mehandi",
    ],
  },
  {
    id: "polishing",
    category: "Polishing",
    emoji: "✨",
    services: [
      "Face Polishing",
      "Hand Polishing",
      "Leg Polishing",
      "Full Body Polishing",
    ],
  },
  {
    id: "saree",
    category: "Saree Services",
    emoji: "👗",
    services: [
      "Saree Pre-Pleating",
      "Saree Fluffy Pleats",
      "Saree Draping",
      "Ear Piercing (One Ear)",
      "Flower Making (Per Day)",
      "Wart Removal (Per Piece)",
    ],
  },
  {
    id: "nailart",
    category: "Nail Art",
    emoji: "💅",
    services: [
      "Normal Nail (Per Hand)",
      "Nail Extension + Nail Art",
      "Temporary Nails",
      "Acrylic Nail Extension",
    ],
  },
  {
    id: "hairstyle",
    category: "Hair Style",
    emoji: "💇‍♀️",
    services: [
      "Mukurtham Hairstyle",
      "Messy Hairstyle",
      "Curls Hairstyle",
      "Advanced Hairstyle",
    ],
  },
  {
    id: "waxing",
    category: "Waxing",
    emoji: "🍯",
    services: [
      "Full Hand Wax",
      "Half Hand Wax",
      "3/4 Hand Wax",
      "Full Leg Wax",
      "Half Leg Wax",
      "3/4 Leg Wax",
      "Under Arms Wax",
      "Full Body Wax",
    ],
  },
  {
    id: "additional",
    category: "Additional Services",
    emoji: "🦶",
    services: [
      "Only Fingers",
      "Top Foot",
      "Ankle",
      "Above Ankle",
      "Half Leg (Additional)",
      "3/4 Leg (Additional)",
      "Full Leg (Additional)",
    ],
  },
  {
    id: "pedicure",
    category: "Pedicure",
    emoji: "🦶",
    services: [
      "Normal Pedicure",
      "Spa Pedicure",
      "Polishing Pedicure",
      "Peel Pedicure",
    ],
  },
  {
    id: "facecare",
    category: "Face Care",
    emoji: "🧖",
    services: ["Clean Up", "Clean Up & D-Tan"],
  },
  {
    id: "threading",
    category: "Threading",
    emoji: "🪡",
    services: [
      "Eyebrow Threading",
      "Upper Lip Threading",
      "Chin Threading",
      "Forehead Threading",
      "Side Locks Threading",
      "Full Face Threading",
    ],
  },
  {
    id: "manicure",
    category: "Manicure",
    emoji: "💅",
    services: ["Normal Manicure", "Spa Manicure", "Polishing Manicure"],
  },
];

/** Find category entry by label string (case-insensitive) */
export const findCategory = (label: string): ServiceEntry | undefined =>
  servicesData.find(
    (e) => e.category.toLowerCase() === label.toLowerCase()
  );
