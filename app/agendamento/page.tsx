"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Service {
  id: string;
  name: string;
  duration: string;
  price: number;
  icon: string;
}

interface Stylist {
  id: string;
  name: string;
  specialty: string;
  fee: number;
  avatar: string;
}

interface BookingDate {
  day: string;
  label: string;
  active?: boolean;
}

const services: Service[] = [
  { id: "Braids", name: "Tranças", duration: "3h", price: 120, icon: "style" },
  { id: "Hair Installation", name: "Instalação Capilar", duration: "4h", price: 250, icon: "content_cut" },
  { id: "Wash & Blow", name: "Lavagem & Secagem", duration: "45m", price: 45, icon: "water_drop" },
  { id: "Treatment", name: "Tratamento Capilar", duration: "1h", price: 80, icon: "spa" },
  { id: "Makeup", name: "Maquiagem", duration: "1.5h", price: 150, icon: "face" },
  { id: "Nails", name: "Unhas", duration: "1h", price: 65, icon: "pan_tool" },
];

const stylists: Stylist[] = [
  { id: "Elena Vance", name: "Elena Vance", specialty: "Tranças & Extensões", fee: 15, avatar: "EV" },
  {
    id: "Marcus Sterling",
    name: "Marcus Sterling",
    specialty: "Cortes de Precisão",
    fee: 25,
    avatar: "MS",
  },
  { id: "Sophia Laurent", name: "Sophia Laurent", specialty: "Colorista Expert", fee: 20, avatar: "SL" },
];

const dates: BookingDate[] = [
  { day: "1", label: "01 Out" },
  { day: "2", label: "02 Out" },
  { day: "3", label: "03 Out" },
  { day: "4", label: "04 Out" },
  { day: "5", label: "05 Out", active: true },
  { day: "6", label: "06 Out" },
  { day: "7", label: "07 Out" },
];

const slots = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"];

export default function BookingPage() {
  const router = useRouter();
  const [selectedService, setSelectedService] = useState<Service>(services[1]); // Default: Hair Installation
  const [selectedStylist, setSelectedStylist] = useState<Stylist>(stylists[0]); // Default: Elena Vance
  const [selectedDate, setSelectedDate] = useState("05 Out");
  const [selectedTime, setSelectedTime] = useState("02:00 PM");

  const total = selectedService.price + selectedStylist.fee;

  return (
    <main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      {/* Hero Header */}
      <section className="mb-16 text-center md:text-left">
        <h1 className="font-display-lg text-display-lg mb-4 text-on-surface">
          Curadoria da Sua <span className="italic text-primary">Beleza</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Entre em um mundo de elegância selecionada. Escolha seus serviços e deixe nossos mestres
          criarem seu visual exclusivo.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Booking Column */}
        <div className="lg:col-span-8 space-y-16">
          {/* Step 1: Services */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                01
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Selecione o Serviço
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  onClick={() => setSelectedService(svc)}
                  className={`service-card group cursor-pointer p-6 rounded-xl border transition-all duration-300 shadow-sm ${
                    selectedService.id === svc.id
                      ? "border-primary bg-primary/5 shadow-primary/10"
                      : "border-transparent bg-surface-container-low hover:border-primary/20"
                  }`}
                >
                  <div className="flex flex-col h-full justify-between">
                    <span
                      className={`material-symbols-outlined text-3xl mb-4 group-hover:scale-110 transition-transform ${
                        selectedService.id === svc.id ? "text-primary" : "text-on-surface-variant"
                      }`}
                    >
                      {svc.icon}
                    </span>
                    <div>
                      <h3 className="font-label-md text-label-md font-bold text-on-surface">
                        {svc.name}
                      </h3>
                      <p className="text-on-surface-variant text-sm mt-1">
                        {svc.duration} • {svc.price} MT
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Stylist Selection */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                02
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Selecione o Profissional
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stylists.map((sty) => (
                <div
                  key={sty.id}
                  onClick={() => setSelectedStylist(sty)}
                  className={`cursor-pointer p-6 rounded-xl border transition-all duration-300 flex items-center gap-4 shadow-sm ${
                    selectedStylist.id === sty.id
                      ? "border-primary bg-primary/5"
                      : "border-transparent bg-surface-container-low hover:border-primary/20"
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-lg flex-shrink-0">
                    {sty.avatar}
                  </div>
                  <div>
                    <h3 className="font-label-md text-label-md font-bold text-on-surface">
                      {sty.name}
                    </h3>
                    <p className="text-xs text-on-surface-variant">{sty.specialty}</p>
                    <span className="text-xs text-primary font-medium mt-1 block">
                      Taxa: +{sty.fee} MT
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3: Date & Time */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                03
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Selecione Data e Hora
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-surface-container-low p-8 rounded-2xl">
              {/* Calendar Grid */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h4 className="font-headline-md text-headline-md">Outubro 2024</h4>
                  <div className="flex gap-2">
                    <span className="material-symbols-outlined cursor-pointer hover:text-primary">
                      chevron_left
                    </span>
                    <span className="material-symbols-outlined cursor-pointer hover:text-primary">
                      chevron_right
                    </span>
                  </div>
                </div>
                <div className="calendar-grid text-center text-sm font-label-md text-on-surface-variant mb-4 grid grid-cols-7 gap-y-2">
                  <div>D</div>
                  <div>S</div>
                  <div>T</div>
                  <div>Q</div>
                  <div>Q</div>
                  <div>S</div>
                  <div>S</div>
                </div>
                <div className="calendar-grid text-center gap-2 grid grid-cols-7">
                  <div className="p-2 opacity-20">29</div>
                  <div className="p-2 opacity-20">30</div>
                  {dates.map((d) => (
                    <button
                      key={d.day}
                      onClick={() => setSelectedDate(d.label)}
                      className={`p-2 rounded-full text-sm font-label-md transition-all cursor-pointer ${
                        selectedDate === d.label
                          ? "bg-primary text-on-primary font-bold shadow-md shadow-primary/20"
                          : "hover:bg-primary-container/20 text-on-surface"
                      }`}
                    >
                      {d.day}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-6">
                <h4 className="font-label-md text-label-md text-primary tracking-widest uppercase">
                  Horários Disponíveis
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {slots.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`py-3 px-4 rounded-xl border transition-all text-sm font-label-md cursor-pointer ${
                        selectedTime === t
                          ? "bg-primary text-on-primary border-primary shadow-lg shadow-primary/20"
                          : "border-outline-variant hover:border-primary text-on-surface"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Receipt summary Column */}
        <aside className="lg:col-span-4 sticky top-28">
          <div className="bg-surface-container-high p-8 rounded-2xl shadow-xl shadow-primary/5">
            <h3 className="font-headline-md text-headline-md mb-8 border-b border-outline-variant/30 pb-4">
              Resumo do Agendamento
            </h3>
            <div className="space-y-6 mb-12">
              <div>
                <p className="text-xs font-label-md text-primary uppercase tracking-wider mb-1">
                  Serviço
                </p>
                <p className="font-label-md text-on-surface">{selectedService.name}</p>
                <span className="text-xs text-on-surface-variant">
                  {selectedService.duration} de sessão
                </span>
              </div>
              <div>
                <p className="text-xs font-label-md text-primary uppercase tracking-wider mb-1">
                  Profissional
                </p>
                <p className="font-label-md text-on-surface">{selectedStylist.name}</p>
                <span className="text-xs text-on-surface-variant">{selectedStylist.specialty}</span>
              </div>
              <div>
                <p className="text-xs font-label-md text-primary uppercase tracking-wider mb-1">
                  Data e Hora
                </p>
                <p className="font-label-md text-on-surface">
                  {selectedDate}, {selectedTime}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/50 space-y-4">
              <div className="flex justify-between text-on-surface-variant">
                <span>Preço do Serviço</span>
                <span>{selectedService.price.toFixed(2)} MT</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Taxa do Profissional</span>
                <span>{selectedStylist.fee.toFixed(2)} MT</span>
              </div>
              <div className="flex justify-between font-bold text-lg text-on-surface pt-4">
                <span>Total Estimado</span>
                <span>{total.toFixed(2)} MT</span>
              </div>
            </div>

            <button
              onClick={() => router.push("/checkout")}
              className="w-full mt-10 bg-on-surface text-background py-4 rounded-xl font-label-md uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              Confirmar Agendamento
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
            <p className="text-center text-[11px] text-on-surface-variant mt-4 opacity-70">
              Cancelamentos devem ser feitos com 24 horas de antecedência.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
