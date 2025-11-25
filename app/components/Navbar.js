"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full flex items-center justify-between px-6 md:px-16 py-6 text-[13px] tracking-widest uppercase font-light relative">
      {/* LEFT LINKS - desktop */}
      <div className="hidden md:flex gap-10">
        <Link href="/" className="hover:opacity-60 transition-opacity">
          Projets
        </Link>
        <Link
          href="/pages/univers"
          className="hover:opacity-60 transition-opacity"
        >
          Univers
        </Link>
      </div>

      {/* LOGO / TITLE */}
      <div className="text-xl tracking-[0.2em] font-light">
        <Link href="/">
          <img src="/logo.png" alt="Meandtek Logo" className="h-10 w-auto" />
        </Link>
      </div>

      {/* RIGHT LINKS - desktop */}
      <div className="hidden md:flex gap-10">
        <Link href="/presse" className="hover:opacity-60 transition-opacity">
          Presse
        </Link>
        <Link href="/carrieres" className="hover:opacity-60 transition-opacity">
          Carrières
        </Link>
        <Link href="/contact" className="hover:opacity-60 transition-opacity">
          Contact
        </Link>
      </div>

      {/* Hamburger menu - mobile */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col w-6 h-5 justify-between"
          aria-label="Toggle menu"
        >
          <span
            className={`h-[2px] w-full bg-black transition-transform duration-300 ${
              isOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`h-[2px] w-full bg-black transition-opacity duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`h-[2px] w-full bg-black transition-transform duration-300 ${
              isOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white flex flex-col justify-center items-center gap-8 z-50 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Link href="/" onClick={() => setIsOpen(false)} className="text-xl">
          Projets
        </Link>
        <Link
          href="/pages/univers"
          onClick={() => setIsOpen(false)}
          className="text-xl"
        >
          Univers
        </Link>
        <Link
          href="/presse"
          onClick={() => setIsOpen(false)}
          className="text-xl"
        >
          Presse
        </Link>
        <Link
          href="/carrieres"
          onClick={() => setIsOpen(false)}
          className="text-xl"
        >
          Carrières
        </Link>
        <Link
          href="/contact"
          onClick={() => setIsOpen(false)}
          className="text-xl"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}
