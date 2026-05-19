"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Rocket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "/#features" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Use Cases", href: "/use-cases" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-brand-bg/80 backdrop-blur-xl py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-emerald to-brand-cyan rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <Image
              src="/logo.png"
              alt="OmniRAG AI"
              width={40}
              height={40}
              className="relative rounded-xl border border-white/10"
            />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 group-hover:from-brand-emerald group-hover:to-brand-cyan transition-all duration-300">
            OmniRAG AI
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-zinc-400 hover:text-brand-emerald transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/workspace"
            className="relative group px-5 py-2.5 flex items-center gap-2 overflow-hidden rounded-xl font-semibold text-sm transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-emerald to-brand-cyan opacity-90 group-hover:opacity-100 transition-opacity"></div>
            <span className="relative text-brand-bg flex items-center gap-2">
              Launch Workspace
              <Rocket size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-brand-bg/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-zinc-300 hover:text-brand-emerald"
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/workspace"
                onClick={() => setOpen(false)}
                className="w-full bg-gradient-to-r from-brand-emerald to-brand-cyan text-brand-bg py-4 rounded-xl font-bold text-center flex items-center justify-center gap-2"
              >
                Launch Workspace
                <Rocket size={18} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}