"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative h-screen overflow-hidden bg-linear-to-b from-[#F3BF38]/20 to-white"
    >
      {/* Background Image */}
      <Image
        src="/bannerTe.png"
        alt="Premium organic tea leaves"
        fill
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <p
                className="text-sm font-semibold uppercase tracking-widest"
                style={{ color: "#A51719" }}
              >
                Industrias Té Huyro S.A.C
              </p>
              <h1 className="text-5xl lg:text-6xl font-serif text-[#2E2E1A] leading-tight">
                Té Huyro: Sabor, Salud y Tradición en Cada Taza
              </h1>
              <p className="text-lg text-gray-700">
                Cultivado en Huyro desde 1913 — infusiones filtrantes, café y
                miel de abeja elaborados con ingredientes 100% naturales.
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-3">
                <div className="flex text-[#F3BF38]">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-700 font-medium">
                  +350 clientes satisfechos
                </span>
              </div>

              {/* CTA Button */}
              <button className="bg-[#A51719] hover:bg-[#8C0F11] text-white px-8 py-3 rounded-full font-medium transition-colors duration-200 inline-block">
                ¡Comprar ahora!
              </button>
            </div>

            {/* Right Content */}
            <div className="relative h-96 lg:h-full hidden lg:block">
              {/* Removed the image here since it's now the background */}
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        <button className="w-3 h-3 rounded-full bg-[#A51719]" />
        <button className="w-3 h-3 rounded-full bg-[#BD9F37]/50" />
        <button className="w-3 h-3 rounded-full bg-[#BD9F37]/50" />
      </div>
    </motion.div>
  );
}
