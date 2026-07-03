import type {
  NavLink,
  MenuCategory,
  KitchenPromiseEntry,
  HoursEntry,
  GalleryImage,
} from "@/types";

export const SITE_NAME = "Kusa Vegan";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/our-story" },
  { label: "Gallery", href: "/gallery" },
  { label: "Visit Us", href: "/visit" },
];

export const RESTAURANT_ADDRESS =
  "Unit G2, Wisma Noble Land, No 2, Lorong Changkat, Lorong Ceylon, Bukit Bintang, 50200 Kuala Lumpur";

export const WHATSAPP_NUMBER = "60123456789";
export const WHATSAPP_MESSAGE = "Hi Kusa Vegan, I'd like to reserve a table for";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const PHONE_NUMBER = "+60 12-345 6789";

export const INSTAGRAM_URL = "https://www.instagram.com/kusavegan/";
export const FACEBOOK_URL = "https://www.facebook.com/kusavegan/";
export const HAPPYCOW_URL = "https://www.happycow.net/";
export const KUKI_INSTAGRAM_URL = "https://www.instagram.com/kukivegan/";

export const HOURS: HoursEntry[] = [
  { days: "Monday", time: "11:00am – 3:30pm, 4:30pm – 9:00pm" },
  { days: "Tuesday", time: "Closed" },
  { days: "Wednesday", time: "11:00am – 3:30pm, 4:30pm – 9:00pm" },
  { days: "Thursday", time: "11:00am – 3:30pm, 4:30pm – 9:00pm" },
  { days: "Friday", time: "11:00am – 3:00pm, 5:00pm – 10:00pm" },
  { days: "Saturday", time: "11:00am – 3:00pm, 5:00pm – 10:00pm" },
  { days: "Sunday", time: "11:00am – 3:00pm, 5:00pm – 10:00pm" },
];

export const KITCHEN_PROMISE: KitchenPromiseEntry[] = [
  {
    title: "No onions or garlic",
    description:
      "We cook the way we do to keep flavours clean and bodies calm — every broth and sauce is built without them, and you'll hardly notice they're missing.",
    icon: "ban",
  },
  {
    title: "No white sugar, no MSG",
    description:
      "Sweetness and umami come from real ingredients — mushrooms, kombu, roasted vegetables — never from a shortcut in a packet.",
    icon: "leaf",
  },
  {
    title: "No mock meat",
    description:
      "Tofu, tempeh, and a rotating cast of mushrooms are the heroes of our kitchen — treated with enough care that they never need to imitate anything else.",
    icon: "sprout",
  },
  {
    title: "Himalayan salt & olive oil, only",
    description:
      "Two ingredients, chosen deliberately, used everywhere. Simplicity is the whole point.",
    icon: "salt",
  },
  {
    title: "Organic where it matters",
    description:
      "We source organic produce wherever we can — it's a small, continuous act of kaizen, one delivery at a time.",
    icon: "sun",
  },
];

export const SIGNATURE_DISHES_HOME = [
  {
    name: "Popcorn Mushroom",
    description:
      "King trumpet mushroom, seasoned simply with Himalayan salt. Crispy outside, tender within — our most addictive plate, by a wide margin.",
    price: "RM 16",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop",
    crowdFavourite: true,
  },
  {
    name: "Kusa Ramen",
    description:
      "A broth built from six local spices, topped with tofu, broccoli, and kombu. Hearty, gently spiced, as comforting as it gets.",
    price: "RM 26",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=1200&auto=format&fit=crop",
    crowdFavourite: true,
  },
  {
    name: "Kusa Tempeh",
    description:
      "Served with a lemon wedge and homemade vegan mayonnaise — tastes a lot like your regular fish and chips, if fish and chips grew up on a farm.",
    price: "RM 18",
    image:
      "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?q=80&w=1200&auto=format&fit=crop",
    crowdFavourite: true,
  },
  {
    name: "All-In-One Sushi Platter",
    description:
      "Three sizes, endless variety — mango sushi included. Fresh, creative, and satisfying, built for sharing.",
    price: "RM 38",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Vegan Tiramisu",
    description:
      "A cult favourite dessert — plant-based, patient, and impossible to stop at one bite.",
    price: "RM 16",
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1200&auto=format&fit=crop",
    crowdFavourite: true,
  },
];

export const MENU: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters & Small Plates",
    items: [
      {
        name: "Popcorn Mushroom",
        description:
          "King trumpet mushroom, seasoned simply with Himalayan salt. Crispy, addictive, gone too fast.",
        price: "RM 16",
        image:
          "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1000&auto=format&fit=crop",
        crowdFavourite: true,
      },
      {
        name: "Kusa Tempeh",
        description:
          "Served with a lemon wedge and homemade vegan mayonnaise — reminiscent of fish and chips, made entirely from plants.",
        price: "RM 18",
        image:
          "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?q=80&w=1000&auto=format&fit=crop",
        crowdFavourite: true,
      },
      {
        name: "Chuka Wakame",
        description: "A classic seaweed starter, lightly dressed and refreshing.",
        price: "RM 14",
        image:
          "https://images.unsplash.com/photo-1607330289024-1535c6b4e1c1?q=80&w=1000&auto=format&fit=crop",
      },
      {
        name: "Spongy Tofu",
        description:
          "A gentle, comforting starter that shows what tofu can be when it's treated with real attention.",
        price: "RM 14",
        image:
          "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1000&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "sushi",
    label: "Sushi & Handrolls",
    items: [
      {
        name: "All-In-One Sushi Platter",
        description:
          "Available in three sizes, with a rotating variety including mango sushi. Fresh, creative, and built for sharing.",
        price: "RM 28 / 36 / 45",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1000&auto=format&fit=crop",
      },
      {
        name: "Yasai Handroll",
        description:
          "Fresh vegetables wrapped in crisp, baked seaweed — light, clean, and quietly satisfying.",
        price: "RM 22",
        image:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "ramen",
    label: "Ramen & Noodles",
    items: [
      {
        name: "Kusa Ramen",
        description:
          "Our most popular main. Broth from six local spices, topped with tofu, broccoli, and kombu — hearty and warming.",
        price: "RM 26",
        image:
          "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=1000&auto=format&fit=crop",
        crowdFavourite: true,
      },
      {
        name: "Jjajiang Ramen",
        description:
          "A milder alternative, finished with a homemade mushroom sauce. Pairs beautifully with our roselle kaffel kombucha.",
        price: "RM 24",
        image:
          "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=1000&auto=format&fit=crop",
      },
      {
        name: "Organic Black Charco Noodles",
        description:
          "Charcoal noodles tossed simply, letting the char and the sauce speak for themselves.",
        price: "RM 24",
        image:
          "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?q=80&w=1000&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "rice",
    label: "Rice & Congee",
    items: [
      {
        name: "Rainbow Congee",
        description: "A generous, colourful bowl — gentle on the stomach, big on flavour.",
        price: "RM 20",
        image:
          "https://images.unsplash.com/photo-1516684732162-798a0062be99?q=80&w=1000&auto=format&fit=crop",
      },
      {
        name: "Tempeh Fried Rice",
        description: "Fried rice built around tempeh, with just enough char.",
        price: "RM 20",
        image:
          "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=1000&auto=format&fit=crop",
      },
      {
        name: "Seaweed Fried Rice",
        description: "A savoury, umami-forward take on fried rice, finished with seaweed.",
        price: "RM 20",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1000&auto=format&fit=crop",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      {
        name: "Vegan Tiramisu",
        description:
          "Our cult dessert. Ask any regular — you can't beat this tiramisu, vegan or otherwise.",
        price: "RM 16",
        image:
          "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1000&auto=format&fit=crop",
        crowdFavourite: true,
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks & Kombucha",
    items: [
      {
        name: "Roselle Kaffel Kombucha",
        description:
          "Our signature drink pairing — tart, floral, and made to sit alongside a bowl of ramen.",
        price: "RM 14",
        image:
          "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1000&auto=format&fit=crop",
      },
    ],
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=1200&auto=format&fit=crop",
    alt: "Bowl of Kusa Ramen with tofu, broccoli, and kombu",
    category: "food",
  },
  {
    src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop",
    alt: "Popcorn mushroom, crisped and seasoned with Himalayan salt",
    category: "food",
  },
  {
    src: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop",
    alt: "All-in-one sushi platter on a wooden board",
    category: "food",
  },
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop",
    alt: "Minimalist restaurant interior with warm wood tones",
    category: "interior",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    alt: "Zen stone arrangement, calm and minimal",
    category: "interior",
  },
  {
    src: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1200&auto=format&fit=crop",
    alt: "Slice of vegan tiramisu",
    category: "food",
  },
  {
    src: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?q=80&w=1200&auto=format&fit=crop",
    alt: "Kusa tempeh served with lemon and vegan mayonnaise",
    category: "food",
  },
  {
    src: "https://images.unsplash.com/photo-1447279506476-3faec8071eee?q=80&w=1200&auto=format&fit=crop",
    alt: "Tatami-accented dining corner with natural light",
    category: "interior",
  },
  {
    src: "https://images.unsplash.com/photo-1522336572468-97b06e8ef143?q=80&w=1200&auto=format&fit=crop",
    alt: "Matcha tea, poured with care",
    category: "food",
  },
];

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=1800&auto=format&fit=crop";

export const STORY_IMAGES = {
  founder:
    "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1200&auto=format&fit=crop",
  interior:
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop",
  kitchen:
    "https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=1200&auto=format&fit=crop",
};

export const KUKI_IMAGE =
  "https://images.unsplash.com/photo-1500835556837-99ac94a94552?q=80&w=1200&auto=format&fit=crop";
