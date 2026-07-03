"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HERO_IMAGE } from "@/lib/constants";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-end overflow-hidden">
      <Image
        src={HERO_IMAGE}
        alt="A bowl of Kusa Ramen, topped with tofu, broccoli, and kombu"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-kusa-charcoal/80 via-kusa-charcoal/20 to-kusa-charcoal/10" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-16 sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grass-char text-5xl text-kusa-cream/90"
        >
          草
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="font-heading max-w-2xl text-4xl font-medium leading-tight text-kusa-cream sm:text-5xl lg:text-6xl"
        >
          Kusa — Japanese Vegan Cuisine, Bukit Bintang
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="max-w-lg text-lg leading-relaxed text-kusa-cream/85"
        >
          Plant-based food, mindfully prepared. For everyone — not just vegans.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          className="flex flex-wrap gap-4 pt-2"
        >
          <Link
            href="/menu"
            className="inline-flex items-center justify-center rounded-full border border-kusa-cream/40 px-6 py-3 text-sm font-medium text-kusa-cream transition-colors duration-300 hover:bg-kusa-cream hover:text-kusa-kombu"
          >
            View Menu
          </Link>
          <WhatsAppCTA />
        </motion.div>
      </div>
    </section>
  );
}
