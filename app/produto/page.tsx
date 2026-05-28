"use client";

import { useState } from "react";
import Link from "next/link";

export default function ProductDetail() {
  const [texture, setTexture] = useState("Liso de Seda");
  const [color, setColor] = useState("Natural Black");
  const [length, setLength] = useState("18\"");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("detalhes");

  const colorsList = [
    { name: "Natural Black", code: "#1b1c1b" },
    { name: "Mocha Brown", code: "#3d2b1f" },
    { name: "Honey Blonde", code: "#d4a76a" },
    { name: "Iced Platinum", code: "#e8e4e1" }
  ];

  const handleQuantityChange = (type) => {
    if (type === "dec" && quantity > 1) {
      setQuantity(quantity - 1);
    } else if (type === "inc") {
      setQuantity(quantity + 1);
    }
  };

  const handleAddToBag = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="pt-24 pb-section-gap">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Breadcrumbs */}
        <nav className="mb-8 opacity-60">
          <ol className="flex items-center gap-2 font-label-md text-label-md uppercase tracking-widest">
            <li><Link href="/" className="hover:text-primary">Início</Link></li>
            <li><span className="material-symbols-outlined text-[12px]">chevron_right</span></li>
            <li><Link href="/loja" className="hover:text-primary">Loja</Link></li>
            <li><span className="material-symbols-outlined text-[12px]">chevron_right</span></li>
            <li className="text-on-surface">Cabelo Virgem de Luxo</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-16 items-start">
          {/* Gallery Section */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2 aspect-[4/5] overflow-hidden rounded-xl shadow-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwmpawNLyHpEHLUFzpuO5SAzJ7GllWyKN3mzRTbaw9PMxrTKobNBcoMO_niNUxS9KyhpHH2K3OTeFKdYgwtch6gnUrg7Se-xnV65UQGqAB_ltrJfuYzdC9LktQU7bl6NGxx4Fz_f1nwFqWYcyPuDeNbvyY3FqlSZ8gfnhNGKrCPPQMFsXAw7N98zPNmYdM-6xFhbb9mEk2uMV0HewbJbZD7rNZFObW79lP95iMAZuFoQRJeykR-yz9C3ZeUAqdKjaMKEORXOJYpqs"
                alt="Product Showcase 1"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-zoom-in"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP0cR4Ly0go5X9vxMR4vkIpOppTcvcr8j8Wgf64Sdi-YfHEmWbe7kxIBl2EvpmuUHud8RT844BpZNH5p0YoNAT19mo4BlcFtR34x8gc1q1YhOndE0W-PB5lGeMssJbT7onSgERxFc8ShypC88NwJ9ov9FAE1tlLYKOLeVBKBYhAb01vVi05sdgbwPUxUC9rLGoPFiT9YZBHfQ1gAP91OJGai5dhz_6ep4POaG8jfojYD1KL2Q-VDT5B_Xbn8MhH6V9tar5_8v5GF8"
                alt="Product Showcase 2"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-zoom-in"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQFSKdrK9vAevXa8FcaTLElOdTi3PJh7CbgllWBT_ta2VV9lrAYcvGfavcFbTDnwZKSVyvribEcRGjs_UQeiTA9VcqCQgKo51xiQDd_1piMVZ767J-WNvI8Nhrus0Rn4ZsYcVolxuKh8lHzDpScNR2kcz0KQ4stydPD4ks6BuZHchc-jCmhe2uvcQllYxdV3nefQuVvcPN_k17k2uS2zEMsRSrA-HYG70wF-CEa_nTajMujOWjVIV-efmannKsOX-f2efvQcwywaE"
                alt="Product Showcase 3"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-zoom-in"
              />
            </div>
          </div>

          {/* Details & Selectors */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-3 py-1 rounded-full uppercase tracking-tighter">
                  Em estoque
                </span>
                <div className="flex items-center text-secondary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span 
                      key={i} 
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: i < 4 ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      star
                    </span>
                  ))}
                  <span className="ml-2 font-label-md text-label-md opacity-60">(48 Avaliações)</span>
                </div>
              </div>
              <h1 className="font-display-lg text-display-lg text-on-surface mb-2">Trama de Seda Virgem Elite</h1>
              <p className="text-primary font-headline-md text-headline-md">280,00 MT — 450,00 MT</p>
            </div>

            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Nossas exclusivas Tramas de Seda Virgem são obtidas de forma ética e meticulosamente processadas para manter o alinhamento natural das cutículas. Experimente uma suavidade inigualável, movimento natural e um acabamento brilhante que dura mais de 24 meses com os cuidados adequados.
            </p>

            {/* Selectors */}
            <div className="space-y-6">
              {/* Texture Selection */}
              <div>
                <label className="font-label-md text-label-md uppercase mb-3 block opacity-60">Textura</label>
                <div className="flex flex-wrap gap-2">
                  {["Liso de Seda", "Ondas Naturais", "Cachos Profundos"].map((tex) => (
                    <button
                      key={tex}
                      onClick={() => setTexture(tex)}
                      className={`px-5 py-2 border font-label-md text-label-md rounded-full transition-all cursor-pointer ${
                        texture === tex
                          ? "border-primary text-primary bg-primary-container/10"
                          : "border-outline-variant text-on-surface-variant hover:border-primary"
                      }`}
                    >
                      {tex}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <label className="font-label-md text-label-md uppercase mb-3 block opacity-60">Cor: {color}</label>
                <div className="flex gap-4">
                  {colorsList.map((col) => (
                    <button
                      key={col.name}
                      onClick={() => setColor(col.name)}
                      className={`w-10 h-10 rounded-full p-0.5 transition-transform duration-200 ${
                        color === col.name ? "border-2 border-primary scale-110" : "border border-outline-variant"
                      }`}
                      title={col.name}
                    >
                      <div className="w-full h-full rounded-full" style={{ backgroundColor: col.code }}></div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <label className="font-label-md text-label-md uppercase mb-3 block opacity-60">Comprimento (Polegadas)</label>
                <div className="grid grid-cols-4 gap-2">
                  {["16\"", "18\"", "20\"", "22\"", "24\"", "26\""].map((len) => (
                    <button
                      key={len}
                      onClick={() => setLength(len)}
                      className={`py-3 border rounded-lg font-label-md transition-all cursor-pointer ${
                        length === len
                          ? "border-primary bg-primary/5 text-primary font-bold"
                          : "border-outline-variant hover:border-primary"
                      }`}
                    >
                      {len}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-outline-variant rounded-full px-4 py-2">
                  <button onClick={() => handleQuantityChange("dec")} className="p-1 hover:text-primary transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-md">remove</span>
                  </button>
                  <span className="w-8 text-center font-label-md">{quantity}</span>
                  <button onClick={() => handleQuantityChange("inc")} className="p-1 hover:text-primary transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-md">add</span>
                  </button>
                </div>
                <button
                  onClick={handleAddToBag}
                  className={`flex-1 text-on-primary py-4 rounded-full font-label-md text-label-md uppercase tracking-widest transition-all active:scale-95 cursor-pointer ${
                    added ? "bg-secondary shadow-lg" : "bg-primary hover:shadow-lg hover:shadow-primary/20"
                  }`}
                >
                  {added ? "Adicionado!" : "Adicionar ao Carrinho"}
                </button>
              </div>
              <button className="w-full border border-primary text-primary py-4 rounded-full font-label-md text-label-md uppercase tracking-widest hover:bg-primary/5 transition-all cursor-pointer">
                Lista de Desejos
              </button>
            </div>

            {/* Care details / Shipping */}
            <div className="border-t border-outline-variant/30 mt-8">
              <details className="group border-b border-outline-variant/30 py-4 cursor-pointer" open={activeTab === "detalhes"}>
                <summary className="flex items-center justify-between font-label-md text-label-md uppercase tracking-tight list-none">
                  Envio e Devoluções
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="pt-4 font-body-md text-body-md opacity-70 leading-relaxed">
                  Frete expresso gratuito em todos os pedidos acima de 300,00 MT. Devoluções aceitas em até 14 dias para produtos não abertos e em condições originais.
                </div>
              </details>
              <details className="group border-b border-outline-variant/30 py-4 cursor-pointer">
                <summary className="flex items-center justify-between font-label-md text-label-md uppercase tracking-tight list-none">
                  Guia de Cuidados
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <div className="pt-4 font-body-md text-body-md opacity-70 leading-relaxed">
                  Lave a cada 2-3 semanas com shampoo sem sulfato. Hidratação profunda regular e minimize a exposição ao calor para prolongar a longevidade.
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-section-gap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-xl">
              <h2 className="font-headline-lg text-headline-lg mb-4">Depoimentos de Clientes</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Experiências reais da nossa comunidade exigente. Cada mecha conta uma história de confiança e luxo.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-headline-md text-headline-md text-primary">4.8</p>
                <p className="font-label-md text-label-md opacity-60">Avaliação Global</p>
              </div>
              <button className="bg-surface-container-high px-8 py-4 rounded-full font-label-md text-label-md hover:bg-surface-variant transition-colors cursor-pointer">
                Escrever Avaliação
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            <div className="bg-surface-container-low p-8 rounded-xl shadow-[0_30px_50px_rgba(121,85,86,0.05)] hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center gap-1 text-secondary mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-sm font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="font-body-md text-body-md italic mb-6">
                "A qualidade mais incrível que já experimentei. A trama de seda se mistura perfeitamente com meu cabelo natural. Com certeza vale o investimento."
              </p>
              <div className="flex items-center gap-4 border-t border-outline-variant/20 pt-6">
                <div className="w-10 h-10 rounded-full bg-primary-container/30 flex items-center justify-center font-bold text-primary">EJ</div>
                <div>
                  <p className="font-label-md text-label-md font-bold">Elena J.</p>
                  <p className="text-[12px] opacity-50 uppercase tracking-widest">Comprador Verificado</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-8 rounded-xl shadow-[0_30px_50px_rgba(121,85,86,0.05)] hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center gap-1 text-secondary mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-sm font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="font-body-md text-body-md italic mb-6">
                "Como estilista profissional, só recomendo Mercy Beauty aos meus clientes VIP. A longevidade e o brilho são inigualáveis na indústria."
              </p>
              <div className="flex items-center gap-4 border-t border-outline-variant/20 pt-6">
                <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center font-bold text-secondary">MS</div>
                <div>
                  <p className="font-label-md text-label-md font-bold">Marcus S.</p>
                  <p className="text-[12px] opacity-50 uppercase tracking-widest">Estilista Master</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-8 rounded-xl shadow-[0_30px_50px_rgba(121,85,86,0.05)] hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center gap-1 text-secondary mb-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-sm font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
                <span className="material-symbols-outlined text-sm font-bold" style={{ fontVariationSettings: "'FILL' 0" }}>star</span>
              </div>
              <p className="font-body-md text-body-md italic mb-6">
                "Obcecada com a textura Body Wave. Mantém o cacho lindamente mesmo com umidade. A entrega foi rápida e a embalagem é deslumbrante."
              </p>
              <div className="flex items-center gap-4 border-t border-outline-variant/20 pt-6">
                <div className="w-10 h-10 rounded-full bg-tertiary-container/30 flex items-center justify-center font-bold text-tertiary">LV</div>
                <div>
                  <p className="font-label-md text-label-md font-bold">Leila V.</p>
                  <p className="text-[12px] opacity-50 uppercase tracking-widest">Compradora Verificada</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
