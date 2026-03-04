"use client";

import { Heart, Leaf, Globe, Coffee, Hourglass } from "lucide-react";
import { motion } from "framer-motion";

export default function BenefitsSection() {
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
          transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.1 },
        },
      }}
      className="py-16"
      style={{ backgroundColor: "#F3BF3820" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <p
          className="text-center text-sm font-semibold uppercase tracking-widest mb-2"
          style={{ color: "#A51719" }}
        >
          Industrias Té Huyro S.A.C
        </p>
        <h2
          className="text-4xl font-serif mb-4 text-center"
          style={{ color: "#2E2E1A" }}
        >
          Beneficios de Nuestros Productos
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Lo mejor de la naturaleza, directamente para ti: infusiones
          filtrantes, café, chocolate y miel.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Health and well-being */}
          <div className="flex flex-col items-start">
            <Heart
              className="w-14 h-14 mb-4 stroke-2"
              style={{ color: "#A51719" }}
            />
            <h3
              className="text-2xl font-serif mb-2"
              style={{ color: "#8C7033" }}
            >
              Ingredientes 100% naturales
            </h3>
            <p className="text-gray-700">
              Todos nuestros productos son seleccionados cuidadosamente, sin
              aditivos ni conservantes, para ofrecerte lo mejor de la naturaleza
              en cada taza.
            </p>
          </div>
          {/* High quality and flavor */}
          <div className="flex flex-col items-start">
            <Leaf
              className="w-14 h-14 mb-4 stroke-2"
              style={{ color: "#A51719" }}
            />
            <h3
              className="text-2xl font-serif mb-2"
              style={{ color: "#8C7033" }}
            >
              Aumenta tu bienestar
            </h3>
            <p className="text-gray-700">
              Nuestras infusiones y café tienen propiedades que favorecen la
              digestión, te ayudan a relajarte o a recargar energías, según la
              variedad que elijas.
            </p>
          </div>
          {/* Sustainability */}
          <div className="flex flex-col items-start">
            <Globe
              className="w-14 h-14 mb-4 stroke-2"
              style={{ color: "#A51719" }}
            />
            <h3
              className="text-2xl font-serif mb-2"
              style={{ color: "#8C7033" }}
            >
              Miel pura y orgánica
            </h3>
            <p className="text-gray-700">
              Nuestra miel de abeja es de la más alta calidad, rica en
              antioxidantes y nutrientes esenciales, ideal para endulzar
              naturalmente tus bebidas y postres.
            </p>
          </div>
          {/* Family tradition */}
          <div className="flex flex-col items-start">
            <Heart
              className="w-14 h-14 mb-4 stroke-2"
              style={{ color: "#A51719" }}
            />
            <h3
              className="text-2xl font-serif mb-2"
              style={{ color: "#8C7033" }}
            >
              Tradición desde 1913
            </h3>
            <p className="text-gray-700">
              Originario de Asia y cultivado en Huyro desde 1913, nuestro té es
              fruto de décadas de experiencia y pasión por la agricultura
              natural.
            </p>
          </div>
          {/* Variety of products */}
          <div className="flex flex-col items-start">
            <Coffee
              className="w-14 h-14 mb-4 stroke-2"
              style={{ color: "#A51719" }}
            />
            <h3
              className="text-2xl font-serif mb-2"
              style={{ color: "#8C7033" }}
            >
              Variedad de productos
            </h3>
            <p className="text-gray-700">
              Infusiones filtrantes aromáticas, café suave, chocolate y miel de
              abeja pura. Ideales para brindarte una experiencia única en cada
              sorbo.
            </p>
          </div>
          {/* Conscious experience */}
          <div className="flex flex-col items-start">
            <Hourglass
              className="w-14 h-14 mb-4 stroke-2"
              style={{ color: "#A51719" }}
            />
            <h3
              className="text-2xl font-serif mb-2"
              style={{ color: "#8C7033" }}
            >
              Sustancias bioactivas
            </h3>
            <p className="text-gray-700">
              Las hierbas de nuestros filtrantes contienen proteínas,
              aminoácidos y flavonoides que interactúan con tu organismo
              mejorando el sistema circulatorio y depurativo.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
