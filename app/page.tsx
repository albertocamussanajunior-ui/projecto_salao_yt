import Hero from "@/components/home/Hero";
import Link from "next/link";

const categories = [
  {
    title: "Cabelos & Tranças",
    subtitle: "Estilo, Cuidado e transformação",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAkB_c650XDnpmPYYcU6tlVzfbAcwRr_OUHaCbvWCGjDU3Q31T9SIXT3xmH85iSBahsvLB0iFH6c_ZHgfKyVXaRzN_AUyFtdjhJyO-z6dtc4Iefz7zFMGJPGNctIWABEHfVZWKTNdVsZJ7Y-SflA-DHIapH3N1ffTY0ElsHszc6IomEgVjP6HNvj1UAZ4I2b93-z0TmyXLjQYDiv0EAyESHSKNmsmUmRMh2PpP8lRV11mjM--7qsjzPEGdqsy8QeHkjJ8NwybMhTY8",
  },
  {
    title: "Boutique",
    subtitle: "Peças elegantes com seu estilo",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBK0NNPDrEZUcXrSOLyh04-sF8fmaXEMpD_iMFyZO4GKAn1r38f7BaRUBeBsUVVgchGyDwahb3jdm1taZrTsE4nUlXSs29YKEhBadkK3Jz8R51_ae3QrF_3Q4UEHqT6zwqvCHM0mwfGu-48662EBo2MfvN-3tpLxyT_HAhX1zxhQipbP28bEGFpwm94MuhemYWegFBAGdkxJjgxQ8rLTuxjBI_cBSiQRDry0s9WZ-64auCetnAs3Det83lm0iSTDbRK3KHlDQ91VVY",
  },
  {
    title: "Cosméticos & Beleza",
    subtitle: "Cuidados que realçam sua essência",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuApyDzOZLpenju5AGIb7KatL7xElqhIe8OvgZloOshvfZJRm7e5EX0DW8Z5gYRBVteZS32dG2PkEvxTi60NsVgnOTnx3m8ieLqE6TfsFSGcPz4Dnr-5zzK9RC0sutrQMgE14bkXq9sN_pLZtrBQ-9M8MGLYmj2i0_SJf7Ce5ZCH0VahT2XP-Kq9zL4Ng2h-zPlvFpAcg7f-iRG1emT-FeW7_TzP5NtnExBkVWreeCq19OtFfp4WxDdurYcBsprhIiwMaCuEjUhTJZQ",
  },
];

const products = [
  {
    id: 1,
    name: "Óleo Elixir Radiante",
    category: "Skincare",
    price: "85,00 MT",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDmZtLECjJFw8OdPd4B7dL5wCg0AZPDDVcEw0DXf9IBC9f5cVK4ysBBDkvTKq297UVbk4QgQsT4yRRm1xULKXQwNgm3n7ZE0YHfZdgSjE7bBn8yIUyLHMnjzkRZTjthY0pNn6DV9V_mKrv8FoFXN0jJPH157Mh6REXuof8lk9qly26ef1OaRC8REvVeENpHUU3601TlzaKvF1qwwdCzlujmj9-I6pNZFIlYQG2raQGWpqFgMWeOIkEB34uydnueEI0BfnqAZcpRREw",
  },
  {
    id: 2,
    name: "Paleta Terra Cota",
    category: "Maquiagem",
    price: "64,00 MT",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDuNOlDCTGgfVZHIb5o_Rgr9Pz-kfxYHyugOl7VHVnj1UjoAtWI9dLtA5JMfnWtKtrlD9fIntB1FL_LcXK8Eu0diIfpCGZwLm3wBMbIwX1DurOZHQwtTpmnR_PVOHL9vwv7D0kASOayy1-aBzVtR-jdFw77-Yk_0e20rF27un2CemLiscrPwuS1UPUSbhXQFBe-DLl4vZioN01whyh2hv9pbz254o8opznvv9TNyCEY7stkseb9kWMPWkSQ7QUav5RNX-kjNAX-658",
  },
  {
    id: 3,
    name: "Bálsamo de Seda Hidratante",
    category: "Corpo",
    price: "72,00 MT",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCvQlstxkuch_lfibBfMq10BPcNCHT46rQkuTMOCFvNTJ41bO-78UWFU_uk56IF3qU8shSRRYsrdhzexFJZnlriSe_MSQED_m7bG4kzlGven9XH807mlBc1i50c6wAHZBkQhtnUatGzh0tJoek6VvJQNKPpG6bTfJIvMR1BdvFU7Y7R4m7-xjiD3aX__Ld5ZzuKW4NS4jbReMUeRklqfbgJjHLD6VDXA0dWvb1WfWf54jP_nmUI03dcruyCNNAsg0ThysvEGN7Ehq4",
  },
  {
    id: 4,
    name: "Pétala e Oud Nº 5",
    category: "Fragrância",
    price: "110,00 MT",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnZU5EaHd8z5Brk0wnr_dBQLJelYkh78BTvI-8QFNmxN7EnSWeK8nklvwSb_uAtxpQWhcipNS20evLUdM-6a0nDDsxDkPfcN9M_ePOIRabXU-22PJlwyGRnTwwqUDbRliI_Et66k_KJA_xdz3_j5XsoKdGiph36MGUuT383K8FPApXFaY2PJpAhhsvYEhX4wHMMepeW2DbFt8GpYXaYfX_rEizpjkXQvYfgXGvxkJxA1qwrwbGdcYiBe7EXJD5FHrOb8ljmg3-DPo",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Hero />

      {/* Quick Category Bento */}
      <section
        id="sobre"
        className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {categories.map((cat, i) => (
            <Link
              key={i}
              href="/loja"
              className="group relative aspect-[4/5] md:aspect-square overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-all"></div>
              <div className="absolute bottom-8 left-8">
                <h3 className="font-headline-md text-headline-md text-white">{cat.title}</h3>
                <p className="font-label-md text-label-md text-white mt-2 uppercase tracking-wider">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-section-gap bg-surface-container-low px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-4">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Essência da Beleza
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                Uma seleção refinada de produtos que celebram o cuidado e a arte de se transformar.
              </p>
            </div>
            <Link
              href="/loja"
              className="hidden md:block font-label-md text-label-md text-primary border-b border-primary pb-1 tracking-widest uppercase hover:opacity-70 transition-all cursor-pointer"
            >
              Ver Todos os Produtos
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {products.map((prod) => (
              <Link
                key={prod.id}
                href="/produto"
                className="bg-surface p-4 rounded-xl card-shadow transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-lg mb-6">
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-2">
                  <span className="font-label-md text-label-md text-secondary tracking-widest uppercase text-xs">
                    {prod.category}
                  </span>
                  <h3 className="font-body-lg text-body-lg font-medium">{prod.name}</h3>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    {prod.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="servicos"
        className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5] card-shadow">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhdFi58D1Vn3ict5RhseAUy1_XWHT0YEQ-oD3abGNNxEip72pt0Qkh3GNG_WIXovT5-RlrYAmdks8m53uh-oW9AsR67kBIFLJ_YR_HkKIU4YhlEMCprfAbeouNBAdk9hUYU6bje3Jt7p8bEGeKnJfU0Wml4iMVQ7ROI_IhP6qiGLKpBzjHsdzrMgWRL_kVba4OHKBC2tmIA721j8v6gSAaBRkamZ1o5TlQgF0xrn3IIP0fEn6kED9a3otzhrefw_JiVsSF8Ttq2cc"
                alt="Spa Treatment"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 hidden md:block w-64 h-64 bg-primary-container/20 rounded-2xl -z-0"></div>
            <div className="absolute top-10 -left-10 hidden md:block w-32 h-32 border border-secondary/30 rounded-full -z-0"></div>
          </div>
          <div className="lg:w-1/2 space-y-12">
            <div className="space-y-4">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                A Experiência no Salão
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Um refúgio de beleza e bem-estar, onde cada detalhe é pensado para 
                oferecer cuidado exclusivo e momentos de pura transformação.
              </p>
            </div>
            <div className="space-y-6">
              <Link
                href="/agendamento"
                className="flex justify-between items-center py-6 border-b border-outline-variant/30 hover:bg-surface-container-low/50 transition-all px-4 rounded-lg group cursor-pointer"
              >
                <div className="space-y-1">
                  <h4 className="font-headline-md text-headline-md group-hover:text-primary transition-colors">
                    Arte Capilar Sob Medida
                  </h4>
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
                    90 Mins • Consulta Incluída
                  </p>
                </div>
                <span className="font-body-lg text-body-lg text-primary">120 MT+</span>
              </Link>
              <Link
                href="/agendamento"
                className="flex justify-between items-center py-6 border-b border-outline-variant/30 hover:bg-surface-container-low/50 transition-all px-4 rounded-lg group cursor-pointer"
              >
                <div className="space-y-1">
                  <h4 className="font-headline-md text-headline-md group-hover:text-primary transition-colors">
                    Ritual Facial Luminoso
                  </h4>
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
                    60 Mins • Hidratação Profunda
                  </p>
                </div>
                <span className="font-body-lg text-body-lg text-primary">150 MT</span>
              </Link>
              <Link
                href="/agendamento"
                className="flex justify-between items-center py-6 border-b border-outline-variant/30 hover:bg-surface-container-low/50 transition-all px-4 rounded-lg group cursor-pointer"
              >
                <div className="space-y-1">
                  <h4 className="font-headline-md text-headline-md group-hover:text-primary transition-colors">
                    Manicure de Precisão
                  </h4>
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
                    45 Mins • Acabamento em Gel
                  </p>
                </div>
                <span className="font-body-lg text-body-lg text-primary">65 MT</span>
              </Link>
            </div>
            <Link
              href="/agendamento"
              className="inline-block bg-primary text-on-primary px-10 py-5 rounded-full font-label-md text-label-md hover:shadow-xl transition-all active:scale-95 cursor-pointer"
            >
              Agende seu Horário
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Booking CTA */}
      <section className="py-section-gap px-margin-mobile">
        <div className="max-w-container-max mx-auto bg-primary py-20 px-8 md:px-20 rounded-[2rem] text-center space-y-8 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#ffffff 0.5px, transparent 0.5px)",
              backgroundSize: "20px 20px",
            }}
          ></div>
          <h2 className="relative z-10 font-display-lg text-headline-lg md:text-display-lg text-on-primary">
            Pronta para a Transformação?
          </h2>
          <p className="relative z-10 font-body-lg text-body-lg text-on-primary/80 max-w-2xl mx-auto">
            Pule a espera e garanta seu horário preferido com nossos artistas especialistas hoje.
          </p>
          <div className="relative z-10 flex flex-col md:flex-row justify-center items-center gap-4 pt-4">
            <input
              type="text"
              placeholder="Seu Número de Telefone"
              className="w-full md:w-64 bg-white/10 border-b border-white/30 text-white placeholder:text-white/60 py-4 px-6 focus:outline-none focus:border-white transition-all text-label-md"
            />
            <Link
              href="/agendamento"
              className="w-full md:w-auto bg-white text-primary px-10 py-4 rounded-full font-label-md text-label-md hover:bg-secondary-container transition-all active:scale-95 shadow-xl cursor-pointer"
            >
              Reserva Rápida
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
