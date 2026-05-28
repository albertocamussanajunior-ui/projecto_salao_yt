"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Profile() {
  const router = useRouter();
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      title: "Residência Principal",
      street: "Av. Eduardo Mondlane, n.º 1234",
      city: "Maputo, Moçambique"
    }
  ]);
  const [notifications, setNotifications] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleAddAddress = () => {
    const newAddr = {
      id: Date.now(),
      title: "Endereço Secundário",
      street: "Av. Julius Nyerere, n.º 567",
      city: "Maputo, Moçambique"
    };
    setAddresses([...addresses, newAddr]);
    triggerToast("Novo endereço adicionado com sucesso!");
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-8 bg-primary text-on-primary px-6 py-4 rounded-xl shadow-lg z-50 flex items-center gap-3">
          <span className="material-symbols-outlined">info</span>
          <span className="font-label-md">{toastMessage}</span>
        </div>
      )}

      {/* Header Section */}
      <header className="mb-16">
        <h1 className="font-display-lg text-display-lg md:text-display-lg mb-2">Bem-vinda, Elena</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl opacity-70">
          Gerencie sua jornada de beleza refinada, desde seus rituais favoritos até tratamentos programados.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Personal Data & Settings */}
        <div className="lg:col-span-5 space-y-12">
          {/* Profile Card */}
          <section className="glass-card p-8 rounded-xl shadow-[0_10px_40px_rgba(121,85,86,0.05)] border border-outline-variant/10">
            <div className="flex justify-between items-center mb-8">
              <h2 className="font-headline-md text-headline-md">Perfil Pessoal</h2>
              <button onClick={() => triggerToast("Função de edição de dados em desenvolvimento.")} className="text-primary font-label-md text-label-md underline tracking-wider uppercase cursor-pointer">Editar</button>
            </div>
            <div className="space-y-6">
              <div className="border-b border-outline-variant/20 pb-4">
                <label className="font-label-md text-label-md text-on-surface-variant block uppercase opacity-60 mb-1">Nome Completo</label>
                <p className="font-body-lg text-body-lg">Elena Montgomery</p>
              </div>
              <div className="border-b border-outline-variant/20 pb-4">
                <label className="font-label-md text-label-md text-on-surface-variant block uppercase opacity-60 mb-1">E-mail</label>
                <p className="font-body-lg text-body-lg">elena.m@sophisticate.com</p>
              </div>
              <div>
                <label className="font-label-md text-label-md text-on-surface-variant block uppercase opacity-60 mb-1">Telefone</label>
                <p className="font-body-lg text-body-lg">+258 8X XXX XXXX</p>
              </div>
            </div>
          </section>

          {/* Addresses */}
          <section>
            <h2 className="font-headline-md text-headline-md mb-8">Endereços Salvos</h2>
            <div className="space-y-4">
              {addresses.map((addr) => (
                <div key={addr.id} className="p-6 rounded-xl border border-outline-variant/30 hover:border-primary/40 transition-colors group cursor-pointer bg-white/50">
                  <div className="flex justify-between items-start">
                    <div className="flex space-x-4">
                      <span className="material-symbols-outlined text-primary-container">home</span>
                      <div>
                        <p className="font-label-md text-label-md mb-1 uppercase tracking-widest text-primary">{addr.title}</p>
                        <p className="text-on-surface-variant text-sm">{addr.street}<br />{addr.city}</p>
                      </div>
                    </div>
                    <span onClick={() => triggerToast("Edição de endereço ativa.")} className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">edit</span>
                  </div>
                </div>
              ))}
              <button 
                onClick={handleAddAddress}
                className="w-full py-4 border-2 border-dashed border-outline-variant/40 rounded-xl font-label-md text-label-md text-on-surface-variant hover:border-primary/40 hover:text-primary transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span className="material-symbols-outlined">add</span>
                <span>ADICIONAR NOVO ENDEREÇO</span>
              </button>
            </div>
          </section>

          {/* Settings Section (New Configs Requirement) */}
          <section className="glass-card p-8 rounded-xl border border-outline-variant/20 shadow-sm space-y-6">
            <h2 className="font-headline-md text-headline-md">Configurações</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-body-md text-on-surface">Notificações por SMS & E-mail</span>
                <input 
                  type="checkbox" 
                  checked={notifications} 
                  onChange={() => setNotifications(!notifications)}
                  className="rounded border-outline-variant text-primary focus:ring-primary" 
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-body-md text-on-surface">Ofertas e Novidades da Boutique</span>
                <input 
                  type="checkbox" 
                  checked={marketing} 
                  onChange={() => setMarketing(!marketing)}
                  className="rounded border-outline-variant text-primary focus:ring-primary" 
                />
              </label>
            </div>
          </section>
        </div>

        {/* Right Column: History & Favorites */}
        <div className="lg:col-span-7 space-y-12">
          {/* Booking History */}
          <section>
            <h2 className="font-headline-md text-headline-md mb-8">Agenda de Rituais</h2>
            <div className="space-y-4">
              {/* Scheduled */}
              <div className="glass-card p-6 rounded-xl border-l-4 border-primary shadow-sm hover:translate-x-2 transition-transform duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex space-x-4">
                    <div className="h-12 w-12 bg-primary-container/20 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">spa</span>
                    </div>
                    <div>
                      <h3 className="font-body-lg text-body-lg font-medium">Tratamento Facial Luminosidade</h3>
                      <p className="text-on-surface-variant font-label-md text-label-md opacity-70">22 Dez, 2024 • 14:00</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-label-md text-label-md uppercase tracking-wider text-[10px]">Agendado</span>
                </div>
                <div className="flex space-x-4 pt-4 border-t border-outline-variant/10">
                  <button onClick={() => triggerToast("Reagendamento solicitado. Entraremos em contato.")} className="text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors uppercase tracking-widest text-[11px] cursor-pointer">Reagendar</button>
                  <button onClick={() => triggerToast("Agendamento cancelado.")} className="text-on-surface-variant font-label-md text-label-md hover:text-error transition-colors uppercase tracking-widest text-[11px] cursor-pointer">Cancelar</button>
                </div>
              </div>
              {/* Completed */}
              <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 opacity-80 hover:opacity-100 transition-opacity">
                <div className="flex justify-between items-start">
                  <div className="flex space-x-4">
                    <div className="h-12 w-12 bg-surface-container-high rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant">content_cut</span>
                    </div>
                    <div>
                      <h3 className="font-body-lg text-body-lg font-medium">Corte & Alinhamento Editorial</h3>
                      <p className="text-on-surface-variant font-label-md text-label-md opacity-70">15 Nov, 2024 • 10:30</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded-full font-label-md text-label-md uppercase tracking-wider text-[10px]">Concluído</span>
                </div>
              </div>
            </div>
          </section>

          {/* Quick acquisitions history */}
          <section>
            <div className="flex justify-between items-center mb-8">
              <h2 className="font-headline-md text-headline-md">Aquisições Recentes</h2>
              <Link href="/encomendas" className="text-primary font-label-md text-label-md underline tracking-wider uppercase">Ver Todas</Link>
            </div>
            <div className="bg-white/40 rounded-xl overflow-hidden border border-outline-variant/20">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low border-b border-outline-variant/20">
                  <tr>
                    <th className="px-6 py-4 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Pedido</th>
                    <th className="px-6 py-4 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Data</th>
                    <th className="px-6 py-4 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  <tr onClick={() => router.push("/encomendas")} className="hover:bg-primary/5 transition-colors cursor-pointer group">
                    <td className="px-6 py-4">
                      <p className="font-medium text-primary group-hover:underline">#MB-29011</p>
                      <p className="text-on-surface-variant text-sm">2 Itens</p>
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant font-label-md text-label-md">02 Dez, 2024</td>
                    <td className="px-6 py-4 text-right font-medium">145,00 MT</td>
                  </tr>
                  <tr onClick={() => router.push("/encomendas")} className="hover:bg-primary/5 transition-colors cursor-pointer group">
                    <td className="px-6 py-4">
                      <p className="font-medium text-primary group-hover:underline">#MB-28842</p>
                      <p className="text-on-surface-variant text-sm">1 Item</p>
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant font-label-md text-label-md">28 Nov, 2024</td>
                    <td className="px-6 py-4 text-right font-medium">89,00 MT</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Favorites (Bento Grid) */}
          <section>
            <h2 className="font-headline-md text-headline-md mb-8">Favoritos Curados</h2>
            <div className="grid grid-cols-2 gap-4">
              <div onClick={() => router.push("/produto")} className="aspect-square relative rounded-xl overflow-hidden group cursor-pointer shadow-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwRow1PO5msbY7QBposnzZDGsmTpJMLuxWSAm5iRvzFXHCDtJ6FA-A8GfghLsTxJwHdKSSG4iruiLMJyyjuhGljiL1rubf1_sMz3pCdTCJO2P4zLIQydvPBpCIvRGXt0km5203gqdr6vS3qBsgU1qD7cc9-BKqE1VSjGUYUllBH165rmGDtLSjea10TZpLdqDBhhhsYphofJfCFmI_l7hixHzUrvCkGT38hZGFtUN5MTfz59eOxwo_uxUJ6Dfe2eOqxveax-d1s" 
                  alt="Midnight Serum" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white font-label-md text-label-md">Midnight Serum</p>
                </div>
              </div>
              <div onClick={() => router.push("/produto")} className="aspect-square relative rounded-xl overflow-hidden group cursor-pointer shadow-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuQyoI4i3-lIFjE3GWEJZqki00SsOg5pOeM7Wjedcd2HCSA31qwRt0gr1yyjnyG0j9E9Mxxu0Dg7ZGMIAnc50T39JpCjZuldSXWq35GuqyuHM4JpkI71NJuaFgz10oNvIaki7aQEMugNFdndGclEWRULhDV3zY4leIYjAHKwX2GaL6wRn3xrQQssT9Ttq6CiYbDDbXKbPtAKE5GVnSGm-acwSoTKcNHx48dBM80brt4HcaQHTgbvCEhWQMQJ7bKeasNEs3sBaMciQ" 
                  alt="Floral Hydration" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white font-label-md text-label-md">Floral Hydration</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
