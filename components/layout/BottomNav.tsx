"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 md:hidden px-4 pb-safe bg-surface/80 backdrop-blur-lg border-t border-outline-variant/20 shadow-[0_-10px_40px_rgba(121,85,86,0.08)] rounded-t-xl">
      <Link
        className={`flex flex-col items-center justify-center ${
          pathname === "/" ? "text-primary" : "text-on-surface-variant opacity-60"
        }`}
        href="/"
      >
        <span className="material-symbols-outlined">home</span>
        <span className="font-label-md text-[10px]">Início</span>
      </Link>
      <Link
        className={`flex flex-col items-center justify-center ${
          pathname === "/loja" ? "text-primary" : "text-on-surface-variant opacity-60"
        }`}
        href="/loja"
      >
        <span className="material-symbols-outlined">storefront</span>
        <span className="font-label-md text-[10px]">Loja</span>
      </Link>
      <Link
        className={`flex flex-col items-center justify-center ${
          pathname === "/encomendas" ? "text-primary" : "text-on-surface-variant opacity-60"
        }`}
        href="/encomendas"
      >
        <span className="material-symbols-outlined">local_shipping</span>
        <span className="font-label-md text-[10px]">Encomendas</span>
      </Link>
      <Link
        className={`flex flex-col items-center justify-center ${
          pathname === "/perfil" ? "text-primary" : "text-on-surface-variant opacity-60"
        }`}
        href="/perfil"
      >
        <span className="material-symbols-outlined">person</span>
        <span className="font-label-md text-[10px]">Conta</span>
      </Link>
    </nav>
  );
};

export default BottomNav;
