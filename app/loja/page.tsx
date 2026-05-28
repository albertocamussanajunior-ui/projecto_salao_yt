"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const initialProducts = [
  {
    id: 1,
    name: "Silk Weft Extensions",
    price: 349.00,
    category: "Luxury Hair",
    rating: 5,
    reviewsCount: 42,
    availability: "In Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBics7XJSC_3i1LOZtJvfU6cdGDy9jnIQR2JqUij7CEXADDQsKrfP_-b8i6jHb-veE48V6iiP8SbRyVMhu9NtXnISm-Zy2LZqRNxExSvc0veOn43ACdSHeFiRBFvPNk29N7qXd6pc6ZklwELI29JSIR2Bj66JpbGFoby4RKvYSP3hKqcR9FH8DaeMaS9LCdkXxCoRZZwwa9oPwX3cXeN17bvNr4r9TRQbUqISgt473mqV9TNgInyjMrRn1VdK1tTQ9CTpX6p3Hk2KU"
  },
  {
    id: 2,
    name: "Signature Silk Blazer",
    price: 185.00,
    category: "Premium Clothing",
    rating: 4,
    reviewsCount: 18,
    availability: "In Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCF0KOd-dP6Uq277Ig2KGTAsw4cZp2LWXtI1a3nOmy9w20c9keB3yL8nJm_oO08UaMBKtAXTOag4eJRlFARo-JcXxkfQCWGZaii82iiRUw0WfOXs0pefVIWRDc3L8bmhfYVYEDw4_h30FjQ5oHFADSsxu9mrKImk_fqRy7hAi74NYvuaA6G1Ngwb55ZJ-Nen6xcSbfpCSWfHq9dBD9TU4T28D10AgBdyd61iwQOTq0FlcyZZ0OSKsbL_HM4uDP1KkjiWLtojCfluuA"
  },
  {
    id: 3,
    name: "Botanical Hair Elixir",
    price: 68.00,
    category: "Salon Products",
    rating: 5,
    reviewsCount: 124,
    availability: "In Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDR--kfyciL4WxYibWrz0FOnu88xTaXNGo5hu5ntF7XNIP_dvGxtUL-nSyYnALyWZNmGu_5LSOA0QJ2V1Ozwl_2HdASFiPPE2mHaXcaEtNGzkV3a1p1zonTN0nS_k2rLfEFbY227bgW6Uga5HSbwlvQSIm46I-agrPHjJjUksxpL92ZslP6h4B40ufIHpPDCQ8eRKf6lslKSqSlO3945dwUhxnEZqzGz1kZoVms1YOY0oBNGn7nboIDDKoDxZ7nJ4AWaS2sN9nwiyw"
  },
  {
    id: 4,
    name: "Velvet Smoothing Mist",
    price: 42.00,
    category: "Salon Products",
    rating: 4,
    reviewsCount: 56,
    availability: "In Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYGA9-d5SxFZkJhoARmazTq5AOJC686x9qDjasfRPw6oD29vi0nS-qhyjwe-O1XrXFF-sVejGB9zj3B6DpLUkNA4v9hzyxULsb5gf6DBm8ZselOOI2TLQjIdTznUKfKXoKdlHOaBjgNcGkdhYb868AkYOgvWnBVTKoH0viGr8_zpnQIys46qTI3Y9SXmgrodAMXGPB8eMPbQ-lm95OHXoAdafb_z1Cu32qcGK0PuIKHHzUwmTK5edyx_1hzY8XsC8W_aaHsdCiV6I"
  },
  {
    id: 5,
    name: "Luxe Lounge Set",
    price: 120.00,
    category: "Premium Clothing",
    rating: 5,
    reviewsCount: 31,
    availability: "In Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_Au6VBFLmmL8a5r-YxdVz96ymyYe0a1NYdvF1QmHR6Dr3RqKCW1hI8mUyFXTeJr7ZgCoFxGl21dIDUyg8YR_QRbI65hh_9U2YsdvwZVK1uG7BiNbvbxu70xFv_PvQvN5YT5ZQAn_GqiuFNVYgGOraBe6x36kSD1RiK2UglsyNoq79dQWjPLkNx1g_NR_xOKRR0uobhAF9q8tyW2IAvVVsIVdFtUBw3kB_gVo4jgi-4EFTQb2EuDLQ78kcuPFwNBshjxgb5GhXYhI"
  },
  {
    id: 6,
    name: "Ceramic Styling Iron",
    price: 210.00,
    category: "Accessories",
    rating: 5,
    reviewsCount: 89,
    availability: "In Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFeAsLsjstfa3OAbJ3iJ9INd6WH3bry30hQg3twBIzRtkTqLp3pXFI_SxLS0i1axNCQpFwt57iES9QiPI0_mbq5etmgXJBnoN8hLj-0aKUtzvbVJX98PeLpcBjEAvmX-LINIs-voYK3DK2Ks9ANGxKRhVmDn0ukd42sMdXOVbgxunNmuxhVKb6WEReq6pqf2ySoKtgig7ldnFTrE_KfiuNictt30Uz4BPLYFf0-VTL7D9OyfsfYGWquqIKKueft6IV1XZQ0gIp9o4"
  }
];

export default function Shop() {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [showNotification, setShowNotification] = useState(false);

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchesPrice = product.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const triggerNotification = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <main className="pt-24 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative">
      {/* Toast Notification */}
      {showNotification && (
        <div className="fixed top-24 right-8 bg-primary text-on-primary px-6 py-4 rounded-xl shadow-lg z-50 flex items-center gap-3 animate-bounce">
          <span className="material-symbols-outlined">check_circle</span>
          <span className="font-label-md">Item adicionado à sacola de compras!</span>
        </div>
      )}

      {/* Page Header */}
      <section className="mb-16 text-center md:text-left">
        <h1 className="font-display-lg text-display-lg mb-4 text-on-surface">The Boutique</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl opacity-80">
          Curated luxury essentials for your beauty ritual. From premium hair extensions to artisanal skincare and exclusive apparel.
        </p>
      </section>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-10">
          {/* Search */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              type="text"
              placeholder="Pesquisar boutique..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-transparent border-b border-outline-variant focus:border-primary outline-none transition-colors font-label-md text-label-md focus:ring-0"
            />
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="font-label-md text-label-md uppercase tracking-widest mb-6 text-on-surface-variant">Categorias</h3>
            <ul className="space-y-4">
              {["Luxury Hair", "Premium Clothing", "Salon Products", "Accessories"].map(cat => (
                <li key={cat}>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => handleCategoryChange(cat)}
                      className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary transition-all"
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">
                      {cat === "Luxury Hair" ? "Cabelos de Luxo" : cat === "Premium Clothing" ? "Roupas Premium" : cat === "Salon Products" ? "Produtos de Salão" : "Acessórios"}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-label-md text-label-md uppercase tracking-widest mb-6 text-on-surface-variant">Faixa de Preço</h3>
            <input
              type="range"
              min="0"
              max="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between mt-4 font-label-md text-label-md text-on-surface-variant">
              <span>0 MT</span>
              <span>Até {maxPrice} MT</span>
            </div>
          </div>

          {/* Quick info */}
          <div>
            <h3 className="font-label-md text-label-md uppercase tracking-widest mb-6 text-on-surface-variant">Disponibilidade</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 rounded-full border border-primary text-primary font-label-md text-label-md bg-primary-container/10">Em Estoque</span>
              <span className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-md text-label-md">Lançamentos</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-outline-variant/30">
            <span className="font-label-md text-label-md text-on-surface-variant">
              Exibindo {filteredProducts.length} produtos
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-4xl text-outline-variant mb-4">search_off</span>
              <p className="font-headline-md text-on-surface-variant">Nenhum produto correspondente encontrado.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-gutter gap-y-12">
              {filteredProducts.map(product => (
                <div key={product.id} className="group cursor-pointer">
                  <div className="aspect-[4/5] mb-6 overflow-hidden relative rounded-lg bg-surface-container-low shadow-[0_15px_40px_rgba(121,85,86,0.05)] transition-transform duration-500 hover:-translate-y-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={() => router.push("/produto")}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerNotification();
                      }}
                      className="absolute bottom-4 left-4 right-4 bg-surface/90 backdrop-blur-md text-on-surface py-3 rounded-md opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 font-label-md text-label-md uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                      Adicionar à Sacola
                    </button>
                  </div>
                  <div className="space-y-2" onClick={() => router.push("/produto")}>
                    <div className="flex justify-between items-start">
                      <h3 className="font-headline-md text-[20px] text-on-surface group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <span className="font-label-md text-label-md text-primary">{product.price.toFixed(2)} MT</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex text-secondary">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span 
                            key={i} 
                            className={`material-symbols-outlined text-[16px] ${i < product.rating ? "fill-icon" : ""}`}
                            style={{ fontVariationSettings: i < product.rating ? "'FILL' 1" : "'FILL' 0" }}
                          >
                            star
                          </span>
                        ))}
                      </div>
                      <span className="font-label-md text-label-md text-on-surface-variant opacity-60">
                        ({product.reviewsCount})
                      </span>
                    </div>
                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest text-[11px]">
                      {product.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
