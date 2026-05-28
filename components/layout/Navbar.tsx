"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-surface/95 shadow-md border-outline-variant/50"
          : "bg-surface/70 backdrop-blur-xl border-outline-variant/30 shadow-sm shadow-primary/5"
      }`}
    >
      <div className="max-w-container-max mx-auto flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="font-headline-md text-headline-md text-on-surface tracking-tight hover:opacity-80 transition-opacity"
          >
            Mercy Beauty
          </Link>
          <nav className="hidden md:flex gap-8">
            <Link
              className={`font-label-md text-label-md transition-colors duration-300 ${
                pathname === "/loja"
                  ? "text-primary font-bold border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
              href="/loja"
            >
              Loja
            </Link>
            <Link
              className={`font-label-md text-label-md transition-colors duration-300 ${
                pathname === "/encomendas"
                  ? "text-primary font-bold border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
              href="/encomendas"
            >
              Encomendas
            </Link>
            <Link
              className="text-on-surface-variant hover:text-primary transition-colors duration-300 font-label-md text-label-md"
              href="/#servicos"
            >
              Serviços
            </Link>
            <Link
              className="text-on-surface-variant hover:text-primary transition-colors duration-300 font-label-md text-label-md"
              href="/#sobre"
            >
              Sobre
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-4">
            <Link
              href="/checkout"
              className="material-symbols-outlined text-on-surface cursor-pointer hover:text-primary transition-colors"
            >
              shopping_bag
            </Link>
            <Link
              href="/perfil"
              className="material-symbols-outlined text-on-surface cursor-pointer hover:text-primary transition-colors"
            >
              person
            </Link>
          </div>
          <Link
            href="/agendamento"
            className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-md text-label-md hover:opacity-90 active:scale-95 duration-200 transition-all"
          >
            Agendar Agora
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
