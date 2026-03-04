"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PartnersSection() {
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
      className="py-16"
      style={{ backgroundColor: "#F3BF3815" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <h2
          className="text-4xl font-serif mb-12 text-center"
          style={{ color: "#2E2E1A" }}
        >
          Nuestros Aliados Comerciales
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/super-sol-cusco.png"
            alt="Super Sol Cusco"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/teocas-e1683318615411.png"
            alt="Teocas"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/descarga.png"
            alt="Descarga"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/descarga-2.png"
            alt="Descarga 2"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/images-3.png"
            alt="Images 3"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/Mass_2006.png"
            alt="Mass 2006"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/orion-logo-cusco.jpg"
            alt="Orion Logo Cusco"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/descarga-1.png"
            alt="Descarga 1"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/images-1.png"
            alt="Images 1"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/Kosto.jpg"
            alt="Kosto"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/Logo_Tottus.png"
            alt="Tottus"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/pacifico.png"
            alt="Pacifico"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
          <Image
            src="https://tehuyro.com.pe/wp-content/uploads/2025/03/super.png"
            alt="Super"
            width={160}
            height={64}
            unoptimized
            className="mx-auto h-16 w-auto object-contain"
          />
        </div>
      </div>
    </motion.section>
  );
}
