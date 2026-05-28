"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Hero = () => {
  const router = useRouter();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const heroImg = document.querySelector(".hero-image") as HTMLElement;
      if (heroImg) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        heroImg.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/fundo.jpg"
          alt="Hero Background"
          fill
          priority
          className="hero-image object-cover brightness-[0.9] transition-transform duration-300 ease-out"
          style={{ transform: "scale(1.05)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-background/20 to-transparent"></div>
      </div>
      <div className="relative z-10 px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto">
        <div className="max-w-2xl space-y-6">
          <span className="inline-block px-4 py-1 bg-secondary-container/30 text-secondary border border-secondary/20 rounded-full font-label-md text-label-md tracking-widest uppercase">
            Oferta Limitada
          </span>
          <h1 className="font-display-lg text-display-lg text-on-surface leading-tight">
            Realce Sua <br />
            Essência.

          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
           Encontre tudo o que precisa para realçar sua beleza e estilo em um só lugar. 
           Trabalhamos com cosméticos de qualidade, roupas modernas e serviços especializados 
           de cabelos e tranças, oferecendo cuidado, elegância e autoestima para transformar 
           o seu visual.

          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => router.push("/loja")}
              className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-md text-label-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              Explorar Coleções
            </button>
            <button
              onClick={() => router.push("/#servicos")}
              className="border border-secondary text-secondary px-8 py-4 rounded-full font-label-md text-label-md hover:bg-secondary/5 transition-all tracking-[0.1em] cursor-pointer"
            >
              VER SERVIÇOS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
