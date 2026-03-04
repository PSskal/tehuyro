"use client";

import { useState, useEffect } from "react";
import { Search, User, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
          isScrolled || isOpen
            ? "bg-white shadow-md border-b border-[#BD9F37]/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Navbar */}
          <div className="hidden md:flex items-center justify-between h-20">
            {/* Logo */}
            <div className="shrink-0">
              <Link href="/" className="text-center">
                <Image
                  src="/logo-tehuyro.png"
                  alt="Tétique Logo"
                  width={120}
                  height={64}
                  className="h-16 w-auto mx-auto"
                />
              </Link>
            </div>

            {/* Center Navigation */}
            <div className="flex items-center gap-8">
              <Link
                href="#"
                className="text-sm text-gray-700 hover:text-gray-900 font-medium transition"
              >
                Tés e Infusiones
              </Link>
              <Link
                href="#"
                className="text-sm text-gray-700 hover:text-gray-900 font-medium transition"
              >
                Sobre nosotros
              </Link>
              <Link
                href="#"
                className="text-sm text-gray-700 hover:text-gray-900 font-medium transition"
              >
                Blog
              </Link>
              <Link
                href="#"
                className="text-sm text-gray-700 hover:text-gray-900 font-medium transition"
              >
                Contáctanos
              </Link>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-6">
              {/* Country/Language Selector */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <button
                    onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                    className="flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900 font-medium transition"
                  >
                    Español
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {isLanguageOpen && (
                    <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow-lg z-50">
                      <Link
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Español
                      </Link>
                      <Link
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        English{" "}
                      </Link>
                      <Link
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Français
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              {/* Icons */}
              <div className="flex items-center gap-4">
                <button className="p-2 text-gray-700 hover:text-gray-900 transition">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-700 hover:text-gray-900 transition">
                  <User className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-700 hover:text-gray-900 transition">
                  <ShoppingBag className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navbar */}
          <div className="md:hidden flex items-center justify-between h-16">
            <div>
              <Link href="/" className="text-center">
                <Image
                  src="/logo-tehuyro.png"
                  alt="Tétique Logo"
                  width={96}
                  height={48}
                  className="h-12 w-auto mx-auto"
                />
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-700 hover:text-gray-900">
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-700 hover:text-gray-900"
              >
                {isOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden pb-4 border-t border-gray-200">
              <Link
                href="#"
                className="block py-2 px-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
              >
                Tés e Infusiones
              </Link>
              <Link
                href="#"
                className="block py-2 px-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
              >
                Sobre nosotros
              </Link>
              <Link
                href="#"
                className="block py-2 px-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
              >
                Blog
              </Link>
              <Link
                href="#"
                className="block py-2 px-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
              >
                Contáctanos
              </Link>
              <div className="border-t border-gray-200 mt-2 pt-2">
                <button className="block w-full text-left py-2 px-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                  Español
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.nav>

      {/* Decorative Line */}
      <div className="w-full h-px bg-linear-to-r from-transparent via-[#F3BF38] to-transparent"></div>
    </>
  );
}
