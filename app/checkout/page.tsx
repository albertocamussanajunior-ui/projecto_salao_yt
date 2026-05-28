"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Checkout() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("card"); // card, pix, apple
  const [success, setSuccess] = useState(false);

  const handleCheckout = () => {
    setSuccess(true);
  };

  return (
    <main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative">
      
      {/* Success Modal Overlay */}
      {success && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-background max-w-md w-full rounded-[2rem] p-10 text-center shadow-2xl border border-outline-variant/30 space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <span className="material-symbols-outlined text-5xl font-bold animate-pulse">verified</span>
            </div>
            <h2 className="font-display-lg text-headline-lg text-on-surface">Pedido Confirmado!</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Sua transação foi processada com sucesso por meio de criptografia SSL segura. Obrigado por escolher a Mercy Beauty.
            </p>
            <div className="pt-4 space-y-3">
              <button 
                onClick={() => {
                  setSuccess(false);
                  router.push("/encomendas");
                }}
                className="w-full bg-primary text-on-primary py-4 rounded-full font-label-md text-label-md uppercase tracking-wider hover:opacity-90 transition-all cursor-pointer"
              >
                Acompanhar Encomenda
              </button>
              <button 
                onClick={() => {
                  setSuccess(false);
                  router.push("/");
                }}
                className="w-full border border-primary text-primary py-4 rounded-full font-label-md text-label-md uppercase tracking-wider hover:bg-primary/5 transition-all cursor-pointer"
              >
                Voltar ao Início
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <header className="mb-12 text-center md:text-left">
        <h1 className="font-headline-lg text-headline-lg mb-2">Finalizar Compra</h1>
        <p className="text-on-surface-variant font-body-md opacity-80">Pagamento seguro e detalhes de entrega.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Shipping and Form details Column */}
        <div className="lg:col-span-7 space-y-12">
          {/* Section: Shipping Information */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">1</span>
              <h2 className="font-headline-md text-headline-md">Dados de Entrega</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
              <div className="flex flex-col gap-1 border-b border-outline-variant pb-2">
                <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">Nome Completo</label>
                <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none" placeholder="Julianne Moore" type="text" />
              </div>
              <div className="flex flex-col gap-1 border-b border-outline-variant pb-2">
                <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">Telefone</label>
                <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none" placeholder="+258 8X XXX XXXX" type="tel" />
              </div>
              <div className="md:col-span-2 flex flex-col gap-1 border-b border-outline-variant pb-2">
                <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">Endereço de Entrega</label>
                <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none" placeholder="Av. Eduardo Mondlane, Maputo" type="text" />
              </div>
              <div className="flex flex-col gap-1 border-b border-outline-variant pb-2">
                <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">Cidade</label>
                <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none" placeholder="Maputo" type="text" />
              </div>
              <div className="flex flex-col gap-1 border-b border-outline-variant pb-2">
                <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">Bairro</label>
                <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none" placeholder="Polana" type="text" />
              </div>
            </div>
          </section>

          {/* Section: Payment Method */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">2</span>
              <h2 className="font-headline-md text-headline-md">Forma de Pagamento</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              <button
                onClick={() => setPaymentMethod("card")}
                className={`flex flex-col items-center justify-center p-6 rounded-xl border transition-all cursor-pointer ${
                  paymentMethod === "card" ? "border-primary bg-primary/5 text-primary" : "border-outline-variant hover:border-primary"
                }`}
              >
                <span className="material-symbols-outlined mb-2">credit_card</span>
                <span className="font-label-md text-label-md">Cartão de Crédito</span>
              </button>
              <button
                onClick={() => setPaymentMethod("pix")}
                className={`flex flex-col items-center justify-center p-6 rounded-xl border transition-all cursor-pointer ${
                  paymentMethod === "pix" ? "border-primary bg-primary/5 text-primary" : "border-outline-variant hover:border-primary"
                }`}
              >
                <span className="material-symbols-outlined mb-2">phone_iphone</span>
                <span className="font-label-md text-label-md">M-Pesa / e-Mola</span>
              </button>
              <button
                onClick={() => setPaymentMethod("apple")}
                className={`flex flex-col items-center justify-center p-6 rounded-xl border transition-all cursor-pointer ${
                  paymentMethod === "apple" ? "border-primary bg-primary/5 text-primary" : "border-outline-variant hover:border-primary"
                }`}
              >
                <span className="material-symbols-outlined mb-2">account_balance_wallet</span>
                <span className="font-label-md text-label-md">Apple Pay</span>
              </button>
            </div>

            {paymentMethod === "card" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex flex-col gap-1 border-b border-outline-variant pb-2">
                  <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">Nome no Cartão</label>
                  <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none uppercase" placeholder="JULIANNE MOORE" type="text" />
                </div>
                <div className="flex flex-col gap-1 border-b border-outline-variant pb-2 relative">
                  <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">Número do Cartão</label>
                  <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none" placeholder="0000 0000 0000 0000" type="text" />
                  <div className="absolute right-0 bottom-2 flex gap-2">
                    <span className="material-symbols-outlined text-outline-variant">contactless</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1 border-b border-outline-variant pb-2">
                    <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">Data de Validade</label>
                    <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none" placeholder="MM/YY" type="text" />
                  </div>
                  <div className="flex flex-col gap-1 border-b border-outline-variant pb-2">
                    <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[10px]">CVV</label>
                    <input className="bg-transparent border-none p-0 text-on-surface placeholder:text-outline-variant/60 focus:ring-0 focus:outline-none" placeholder="***" type="password" />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "pix" && (
              <div className="p-8 bg-surface-container-low rounded-2xl border border-outline-variant/30 text-center space-y-4 animate-in fade-in duration-300">
                <span className="material-symbols-outlined text-primary text-5xl">phone_iphone</span>
                <h4 className="font-headline-md text-on-surface">Pague via M-Pesa ou e-Mola</h4>
                <p className="text-sm text-on-surface-variant">As instruções de pagamento serão enviadas para o seu telemóvel após clicar em finalizar compra.</p>
              </div>
            )}

            {paymentMethod === "apple" && (
              <div className="p-8 bg-surface-container-low rounded-2xl border border-outline-variant/30 text-center space-y-4 animate-in fade-in duration-300">
                <span className="material-symbols-outlined text-primary text-5xl">account_balance_wallet</span>
                <h4 className="font-headline-md text-on-surface">Apple Pay Integrado</h4>
                <p className="text-sm text-on-surface-variant">Você será direcionado para o gateway seguro da Apple Pay após clicar em finalizar compra.</p>
              </div>
            )}
          </section>
        </div>

        {/* Right Summary Column */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-6">
            <div className="bg-surface-container-low rounded-3xl p-8 shadow-sm shadow-primary/5 border border-outline-variant/20">
              <h3 className="font-headline-md text-headline-md mb-8">Resumo do Pedido</h3>
              <div className="space-y-6 mb-10">
                {/* Item 1 */}
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container-high">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTCMq5PE7lOiL8sTds_VD5aVlcELd7wLg4PMMsb8tFkCLqiRdD13xLznhHNzIibDEJrcKHq5cJwC3PNQiWm8lE9KGxkL2Gby1bqyBRXSq41SzX_k3oCnWRWMQeoR5MLTeYysO5eJZOiOde7PeqhdCWyI7wrsNdpZQEPtJhaOwr66gEf6Capx9X2R8qVrsKReXZWiE3pMgwpqWUw8pwOuT6GADDwcTLBygyXT3G7xVAihCymP8ZUjTkufRlkk_sd6UwMUQlRsFM5O0" alt="Rose Quartz Serum" />
                  </div>
                  <div className="flex-grow flex flex-col justify-center">
                    <h4 className="font-body-md text-on-surface">Rose Quartz Serum</h4>
                    <p className="text-[12px] text-on-surface-variant opacity-70">30ml • Anti-Idade</p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="font-label-md text-label-md">1x</span>
                      <span className="font-body-md text-primary">85,00 MT</span>
                    </div>
                  </div>
                </div>
                {/* Item 2 */}
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container-high">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBxQ7EOXMs9Vp8QfMHm9snbtafhh_AtQga9Bri1VnzM8HwA3PAO4VE34RE2ttlsCGvTyEb3sn51tMubLejXF5buHbDp_z3GvWVba2EbVaBcbDgfUXucvHay6vqWKtNXHx8jdbTvwSXIypNcshQrpCLjIqe4oWhNmtRXbKP8AoYQyo1rFxmoJAyG69E6lGt5iwRmwn-i0rDYwShb1w61l0PROpAGz0KH8PXeQXuAvZ261MIK19gJpIeJZVZHjRvHUWGWOiIW2btEV4" alt="Gold Elixir Facial" />
                  </div>
                  <div className="flex-grow flex flex-col justify-center">
                    <h4 className="font-body-md text-on-surface">Gold Elixir Facial</h4>
                    <p className="text-[12px] text-on-surface-variant opacity-70">Agendamento • 60 min</p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="font-label-md text-label-md">1x</span>
                      <span className="font-body-md text-primary">120,00 MT</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price calculation */}
              <div className="border-t border-outline-variant/30 pt-6 space-y-3">
                <div className="flex justify-between font-label-md text-label-md text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>205,00 MT</span>
                </div>
                <div className="flex justify-between font-label-md text-label-md text-on-surface-variant">
                  <span>Frete</span>
                  <span>12,00 MT</span>
                </div>
                <div className="flex justify-between font-label-md text-label-md text-on-surface-variant">
                  <span>Impostos</span>
                  <span>16,40 MT</span>
                </div>
                <div className="flex justify-between font-headline-md text-headline-md pt-4 text-on-surface">
                  <span>Total</span>
                  <span>233,40 MT</span>
                </div>
              </div>

              {/* Finalize Button */}
              <button 
                onClick={handleCheckout}
                className="w-full mt-10 bg-primary text-on-primary py-5 rounded-full font-label-md text-label-md uppercase tracking-widest hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Finalizar Compra</span>
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">lock</span>
              </button>
              <p className="mt-4 text-[11px] text-center text-on-surface-variant opacity-60">Sua transação é protegida por criptografia SSL de 256 bits.</p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-surface-container-highest/40 rounded-2xl flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">verified</span>
                <span className="text-[11px] font-label-md uppercase tracking-tighter">Autenticidade Garantida</span>
              </div>
              <div className="p-4 bg-surface-container-highest/40 rounded-2xl flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">local_shipping</span>
                <span className="text-[11px] font-label-md uppercase tracking-tighter">Embalagem de Luxo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
