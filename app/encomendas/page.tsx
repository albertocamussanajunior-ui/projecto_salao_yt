"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Encomendas() {
  const router = useRouter();
  const [toastMessage, setToastMessage] = useState("");

  const triggerConcierge = () => {
    setToastMessage("Concierge notificado. Entraremos em contato via SMS.");
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-8 bg-primary text-on-primary px-6 py-4 rounded-xl shadow-lg z-50 flex items-center gap-3">
          <span className="material-symbols-outlined">support_agent</span>
          <span className="font-label-md">{toastMessage}</span>
        </div>
      )}

      {/* Header Section */}
      <header className="mb-12 text-center md:text-left">
        <h1 className="font-display-lg text-display-lg mb-2">Suas Encomendas</h1>
        <p className="text-on-surface-variant font-body-md opacity-80">Acompanhe suas compras exclusivas e agendamentos integrados.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Column: Active Order Details & Tracker */}
        <div className="lg:col-span-8 space-y-8">
          {/* Active Order Box */}
          <section className="glass-card p-8 rounded-xl border border-outline-variant/20 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-outline-variant/30 pb-6 mb-8 gap-4">
              <div>
                <span className="font-label-md text-xs text-primary uppercase tracking-widest">Encomenda Ativa</span>
                <h2 className="font-headline-md text-headline-md text-on-surface mt-1">Pedido #MB-39501</h2>
              </div>
              <div className="text-left md:text-right">
                <p className="font-label-md text-label-md text-on-surface-variant">Entrega Prevista</p>
                <p className="font-body-lg text-body-lg text-primary font-medium">28 de Maio, 2026</p>
              </div>
            </div>

            {/* Shipping Progress Tracker */}
            <div className="mb-10">
              <div className="relative flex justify-between items-center w-full">
                {/* Progress Line */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-surface-container-high z-0">
                  <div className="h-full bg-primary" style={{ width: "66%" }}></div>
                </div>

                {/* Step 1 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold shadow-md shadow-primary/20">
                    <span className="material-symbols-outlined text-sm font-bold">check</span>
                  </div>
                  <span className="font-label-md text-[11px] text-primary uppercase tracking-wider mt-2">Recebido</span>
                </div>

                {/* Step 2 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold shadow-md shadow-primary/20">
                    <span className="material-symbols-outlined text-sm font-bold">check</span>
                  </div>
                  <span className="font-label-md text-[11px] text-primary uppercase tracking-wider mt-2">Em Processamento</span>
                </div>

                {/* Step 3 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold shadow-md shadow-primary/20">
                    <span className="material-symbols-outlined text-sm font-bold">local_shipping</span>
                  </div>
                  <span className="font-label-md text-[11px] text-primary uppercase tracking-wider mt-2">Em Trânsito</span>
                </div>

                {/* Step 4 */}
                <div className="relative z-10 flex flex-col items-center opacity-40">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center text-xs font-bold">
                    <span className="material-symbols-outlined text-sm">done_all</span>
                  </div>
                  <span className="font-label-md text-[11px] text-on-surface-variant uppercase tracking-wider mt-2">Entregue</span>
                </div>
              </div>
            </div>

            {/* Product Details list in current order */}
            <div className="space-y-6">
              <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Itens da Encomenda</h3>
              <div className="flex items-center gap-4 py-4 border-b border-outline-variant/20">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-surface-container-high flex-shrink-0">
                  <img
                    alt="Trama de Seda"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBics7XJSC_3i1LOZtJvfU6cdGDy9jnIQR2JqUij7CEXADDQsKrfP_-b8i6jHb-veE48V6iiP8SbRyVMhu9NtXnISm-Zy2LZqRNxExSvc0veOn43ACdSHeFiRBFvPNk29N7qXd6pc6ZklwELI29JSIR2Bj66JpbGFoby4RKvYSP3hKqcR9FH8DaeMaS9LCdkXxCoRZZwwa9oPwX3cXeN17bvNr4r9TRQbUqISgt473mqV9TNgInyjMrRn1VdK1tTQ9CTpX6p3Hk2KU"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="font-body-lg text-body-lg font-medium text-on-surface">Trama de Seda Virgem Elite</h4>
                  <p className="text-xs text-on-surface-variant opacity-70">18" • Liso de Seda • Preto Natural</p>
                  <span className="text-sm font-label-md text-primary mt-1 block">Qtd: 1 • 280,00 MT</span>
                </div>
              </div>
            </div>

            {/* Integrated Ritual Scheduling Alert */}
            <div className="mt-8 p-6 bg-primary-container/10 border border-primary/20 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary text-2xl mt-0.5">calendar_month</span>
                <div>
                  <h4 className="font-label-md text-label-md font-bold text-on-surface uppercase tracking-wider">Integração com Agenda</h4>
                  <p className="text-sm text-on-surface-variant mt-1">Este produto possui uma **Instalação Capilar** agendada para aplicação no dia da entrega.</p>
                  <p className="text-xs text-primary font-medium mt-1">Agendamento: 28 de Maio, às 14:30 com Elena Vance.</p>
                </div>
              </div>
              <button 
                onClick={() => router.push("/agendamento")}
                className="bg-primary text-on-primary px-5 py-2.5 rounded-full text-xs font-label-md tracking-wider uppercase hover:opacity-90 active:scale-95 duration-200 cursor-pointer"
              >
                Ver Detalhes
              </button>
            </div>
          </section>

          {/* Complete Order History List */}
          <section>
            <h2 className="font-headline-md text-headline-md mb-6">Histórico de Encomendas</h2>
            <div className="bg-white/40 rounded-xl border border-outline-variant/20 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low border-b border-outline-variant/20">
                  <tr>
                    <th className="px-6 py-4 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Pedido</th>
                    <th className="px-6 py-4 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Data</th>
                    <th className="px-6 py-4 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Estado</th>
                    <th className="px-6 py-4 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  <tr className="hover:bg-primary/5 transition-colors cursor-pointer group">
                    <td className="px-6 py-4">
                      <p className="font-medium text-primary group-hover:underline">#MB-29011</p>
                      <p className="text-on-surface-variant text-sm">Rose Quartz Serum + 1 item</p>
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant font-label-md text-label-md">02 Dez, 2024</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded-full text-[10px] font-label-md uppercase tracking-wider">Entregue</span>
                    </td>
                    <td className="px-6 py-4 text-right font-medium">145,00 MT</td>
                  </tr>
                  <tr className="hover:bg-primary/5 transition-colors cursor-pointer group">
                    <td className="px-6 py-4">
                      <p className="font-medium text-primary group-hover:underline">#MB-28842</p>
                      <p className="text-on-surface-variant text-sm">Óleo Elixir Radiante</p>
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant font-label-md text-label-md">28 Nov, 2024</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded-full text-[10px] font-label-md uppercase tracking-wider">Entregue</span>
                    </td>
                    <td className="px-6 py-4 text-right font-medium">89,00 MT</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column: Shipping Info & Quick Stats */}
        <aside className="lg:col-span-4 sticky top-28 space-y-6">
          <div className="bg-surface-container-high p-8 rounded-2xl shadow-sm border border-outline-variant/20">
            <h3 className="font-headline-md text-headline-md mb-6 border-b border-outline-variant/30 pb-4">Endereço de Envio</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary mt-1">location_on</span>
                <div>
                  <p className="font-label-md text-on-surface font-bold">Residência Principal</p>
                  <p className="text-sm text-on-surface-variant mt-1">Av. Eduardo Mondlane, n.º 1234<br />Maputo, Moçambique</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary text-on-primary p-8 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 0.5px, transparent 0.5px)", backgroundSize: "15px 15px" }}></div>
            <h3 className="font-headline-md text-headline-md text-on-primary mb-4 relative z-10">Suporte Premium</h3>
            <p className="text-sm text-on-primary/80 leading-relaxed mb-6 relative z-10">Precisa de assistência com sua encomenda ou agendamento? Nosso concierge exclusivo está disponível.</p>
            <button 
              onClick={triggerConcierge}
              className="bg-white text-primary w-full py-3 rounded-full font-label-md text-label-md uppercase tracking-wider hover:bg-secondary-container transition-all active:scale-95 relative z-10 shadow-md cursor-pointer"
            >
              Contatar Concierge
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
