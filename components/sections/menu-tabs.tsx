"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DishCard } from "@/components/shared/dish-card";
import { MENU } from "@/lib/constants";

export function MenuTabs() {
  const [active, setActive] = useState(MENU[0].id);
  const category = MENU.find((c) => c.id === active) ?? MENU[0];

  return (
    <Tabs
      value={active}
      onValueChange={(value) => setActive(value as string)}
    >
      <TabsList className="mx-auto flex h-auto w-full max-w-full flex-wrap justify-center gap-2 bg-transparent p-0">
        {MENU.map((cat) => (
          <TabsTrigger
            key={cat.id}
            value={cat.id}
            className="rounded-full border border-kusa-matcha/30 bg-white px-4 py-2 text-sm font-medium text-kusa-charcoal/70 data-active:border-kusa-matcha data-active:bg-kusa-matcha data-active:text-kusa-cream data-active:shadow-none"
          >
            {cat.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {category.items.map((dish) => (
              <DishCard key={dish.name} {...dish} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Tabs>
  );
}
