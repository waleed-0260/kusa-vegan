export interface NavLink {
  label: string;
  href: string;
}

export interface Dish {
  name: string;
  description: string;
  price: string;
  image: string;
  crowdFavourite?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: Dish[];
}

export interface KitchenPromiseEntry {
  title: string;
  description: string;
  icon: "leaf" | "salt" | "droplet" | "sprout" | "ban" | "sun";
}

export interface HoursEntry {
  days: string;
  time: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: "food" | "interior";
}
