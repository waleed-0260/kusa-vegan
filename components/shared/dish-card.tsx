"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { Dish } from "@/types";

export function DishCard({ name, description, price, image, crowdFavourite }: Dish) {
  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_rgba(92,122,85,0.35)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {crowdFavourite && (
          <Badge className="absolute left-3 top-3 bg-kusa-bamboo text-kusa-cream">
            Crowd Favourite
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-heading text-lg font-medium text-kusa-charcoal">
            {name}
          </h3>
          <span className="whitespace-nowrap text-sm font-medium text-kusa-matcha">
            {price}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-kusa-charcoal/70">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
