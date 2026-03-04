"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Infusión de Hierbas",
    image:
      "https://tetique.com/cdn/shop/files/Ruiboos_6.png?v=1749720051&width=280",
  },
  {
    name: "Té Verde",
    image:
      "https://tetique.com/cdn/shop/files/Ruiboos_2.png?v=1749720051&width=280",
  },
  {
    name: "Infusión de frutas",
    image:
      "https://tetique.com/cdn/shop/files/Ruiboos_7.png?v=1749720051&width=280",
  },
  {
    name: "Té Negro",
    image:
      "https://tetique.com/cdn/shop/files/Ruiboos_5.png?v=1749720051&width=280",
  },
  {
    name: "Té Blanco",
    image:
      "https://tetique.com/cdn/shop/files/Ruiboos_b5dcf65d-252a-4db9-9888-6499f660522c.png?v=1749720051&width=280",
  },
  {
    name: "Rooibos",
    image:
      "https://tetique.com/cdn/shop/files/Ruiboos_1.png?v=1749720052&width=280",
  },
  {
    name: "Té Rojo",
    image:
      "https://tetique.com/cdn/shop/files/Ruiboos_4.png?v=1749720051&width=280",
  },
  {
    name: "Té Azul",
    image:
      "https://tetique.com/cdn/shop/files/Ruiboos_4.png?v=1749720051&width=280",
  },
];

const products = [
  {
    category: "Infusión de Hierbas",
    tag: "herbal",
    rating: 4.8,
    name: "Anís",
    subtitle: "Anís",
    price: "S/ 10.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/12-300x300.webp",
    icon: "",
  },
  {
    category: "Infusión de Hierbas",
    tag: "herbal",
    rating: 4.7,
    name: "Anis Infusión Caja Chica 25 unidades",
    subtitle: "Anis Infusión Caja Chica 25 unidades",
    price: "S/ 3.50",
    image:
      "https://tehuyro.com.pe/wp-content/uploads/2025/03/13-1-300x300.webp",
    icon: "",
  },
  {
    category: "Infusión de Hierbas",
    tag: "herbal",
    rating: 4.9,
    name: "Antigripal",
    subtitle: "Antigripal",
    price: "S/ 15.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/14-300x300.webp",
    icon: "",
  },
  {
    category: "Infusión de Hierbas",
    tag: "herbal",
    rating: 4.8,
    name: "Antigripal caja chica de 25 unidades",
    subtitle: "Antigripal caja chica de 25 unidades",
    price: "S/ 3.00",
    image:
      "https://tehuyro.com.pe/wp-content/uploads/2025/03/10-1-300x300.webp",
    icon: "",
  },
  {
    category: "Infusión de Hierbas",
    tag: "herbal",
    rating: 4.8,
    name: "Boldo",
    subtitle: "Boldo",
    price: "S/ 10.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/16-300x300.webp",
    icon: "",
  },
  {
    category: "Infusión de Hierbas",
    tag: "herbal",
    rating: 4.7,
    name: "Boldo Caja chica de 25 Unidades",
    subtitle: "Boldo Caja chica de 25 Unidades",
    price: "S/ 3.00",
    image:
      "https://tehuyro.com.pe/wp-content/uploads/2025/03/14-1-300x300.webp",
    icon: "",
  },
  {
    category: "Infusión de Hierbas",
    tag: "herbal",
    rating: 4.9,
    name: "Cedron",
    subtitle: "Cedron",
    price: "S/ 15.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/17-300x300.webp",
    icon: "",
  },
  {
    category: "Infusión de Hierbas",
    tag: "herbal",
    rating: 4.8,
    name: "Cedron caja chica de 25 unidades",
    subtitle: "Cedron caja chica de 25 unidades",
    price: "S/ 3.00",
    image:
      "https://tehuyro.com.pe/wp-content/uploads/2025/03/16-1-300x300.webp",
    icon: "",
  },
  {
    category: "Té Verde",
    tag: "verde",
    rating: 4.8,
    name: "Digestivo",
    subtitle: "Digestivo",
    price: "S/ 10.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/4-300x300.webp",
    icon: "",
  },
  {
    category: "Té Verde",
    tag: "verde",
    rating: 4.7,
    name: "Digestivo Caja Chica de 25 de unidades",
    subtitle: "Digestivo Caja Chica de 25 de unidades",
    price: "S/ 2.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/5-3-300x300.webp",
    icon: "",
  },
  {
    category: "Té Verde",
    tag: "verde",
    rating: 4.8,
    name: "Emoliente Caja Chica de 25 de unidades",
    subtitle: "Emoliente Caja Chica de 25 de unidades",
    price: "S/ 2.00",
    image:
      "https://tehuyro.com.pe/wp-content/uploads/2025/03/21-1-1-300x300.webp",
    icon: "",
  },
  {
    category: "Té Verde",
    tag: "verde",
    rating: 4.9,
    name: "Emoliente Caja de 100 unidades",
    subtitle: "Emoliente Caja de 100 unidades",
    price: "S/ 15.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/1-300x300.webp",
    icon: "",
  },
  {
    category: "Té Verde",
    tag: "verde",
    rating: 4.7,
    name: "Flor de Jamaica Caja Chica de 25 de unidades",
    subtitle: "Flor de Jamaica Caja Chica de 25 de unidades",
    price: "S/ 2.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/6-3-300x300.webp",
    icon: "",
  },
  {
    category: "Té Verde",
    tag: "verde",
    rating: 4.9,
    name: "Flor de Jamaica Caja grande de 100 unidades",
    subtitle: "Flor de Jamaica Caja grande de 100 unidades",
    price: "S/ 15.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/8-300x300.webp",
    icon: "",
  },
  {
    category: "Té Verde",
    tag: "verde",
    rating: 4.8,
    name: "Hierba Luis Caja Chica 25 unidades",
    subtitle: "Hierba Luis Caja Chica 25 unidades",
    price: "S/ 2.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/8-1-300x300.webp",
    icon: "",
  },
  {
    category: "Té Verde",
    tag: "verde",
    rating: 4.8,
    name: "Hierba Luisa",
    subtitle: "Hierba Luisa",
    price: "S/ 10.00",
    image: "https://tehuyro.com.pe/wp-content/uploads/2025/03/5-300x300.webp",
    icon: "",
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= Math.round(rating) ? "text-[#F3BF38]" : "text-gray-300"} fill-current`}
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
      <span className="text-sm text-gray-600 ml-1">{rating}</span>
    </div>
  );
}

export default function ShopSection() {
  const [activeCategory, setActiveCategory] = useState("Infusión de Hierbas");

  const filtered = products.filter((p) => p.category === activeCategory);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: "easeOut" },
        },
      }}
      className="bg-white py-16"
      style={{ borderTop: "3px solid #F3BF38" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Category Tabs */}
        <p
          className="text-center text-2xl font-semibold uppercase tracking-widest mb-6"
          style={{ color: "#A51719" }}
        >
          Por tipo
        </p>
        <div className="flex items-center justify-center gap-6 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex flex-col items-center gap-2 group`}
            >
              <div
                className={`w-20 h-20 rounded-full overflow-hidden border-2 transition-all ${
                  activeCategory === cat.name
                    ? "border-[#A51719]"
                    : "border-gray-200 group-hover:border-[#F3BF38]"
                }`}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={80}
                  height={80}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className={`text-sm text-center max-w-[80px] leading-tight ${
                  activeCategory === cat.name
                    ? "font-semibold" + " text-[#A51719]"
                    : "text-gray-600"
                }`}
              >
                {cat.name}
              </span>
            </button>
          ))}
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif" style={{ color: "#2E2E1A" }}>
            {activeCategory}
          </h2>
          <div className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center bg-gray-200 hover:bg-gray-300 transition rounded">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center bg-[#A51719] hover:bg-[#8C0F11] transition rounded">
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.length > 0 ? (
            filtered.map((product, i) => (
              <div key={i} className="flex flex-col">
                {/* Icon badge */}
                {product.icon && (
                  <div className="w-10 h-10 mb-2">
                    <Image
                      src={product.icon}
                      alt="icon"
                      width={40}
                      height={40}
                      unoptimized
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}

                {/* Product Image */}
                <div className="relative h-52 mb-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>

                {/* Tag */}
                <span
                  className="self-start mb-2 text-xs font-semibold text-white px-3 py-1 rounded-full"
                  style={{ backgroundColor: "#BD9F37" }}
                >
                  {product.tag}
                </span>

                {/* Rating */}
                <div className="flex justify-center">
                  <StarRating rating={product.rating} />
                </div>

                {/* Name */}
                <h3 className="mt-2 text-sm font-medium text-gray-900 text-center leading-snug">
                  {product.name}
                </h3>

                {/* Subtitle */}
                <p className="text-xs text-gray-500 text-center mt-1">
                  {product.subtitle}
                </p>

                {/* Price */}
                <p className="text-sm font-semibold text-gray-900 text-center mt-2">
                  {product.price}
                </p>

                {/* CTA */}
                <a
                  href="#"
                  className="mt-3 text-sm underline text-center transition"
                  style={{ color: "#8C7033" }}
                >
                  Ver oferta ahora
                </a>
              </div>
            ))
          ) : (
            <p className="col-span-4 text-center text-gray-500 py-12">
              Próximamente productos en esta categoría.
            </p>
          )}
        </div>
      </div>
    </motion.section>
  );
}
