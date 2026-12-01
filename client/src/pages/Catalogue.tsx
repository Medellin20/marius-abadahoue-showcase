import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products, type Category } from "@/data/products";

export default function Catalogue() {
  const [category, setCategory] = useState<Category>("Tous");
  const [query, setQuery] = useState("");
  const search = query.trim().toLocaleLowerCase("fr");
  const shown = products.filter(
    (product) =>
      (category === "Tous" || product.category === category) &&
      `${product.name} ${product.detail}`
        .toLocaleLowerCase("fr")
        .includes(search),
  );
  return (
    <section className="container py-14 sm:py-20">
      <nav
        aria-label="Fil d’Ariane"
        className="mb-10 flex items-center gap-3 text-sm text-[#b7aba1]"
      >
        <a href="/" className="hover:text-[#f4c660]">
          Accueil
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-[#f4eee5]">
          Catalogue
        </span>
      </nav>
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#f4c660]">
        La sélection Patati
      </p>
      <h1 className="font-display text-[clamp(2rem,7vw,6rem)] uppercase leading-[1.05]">
        Tout pour
        <br />
        <span className="text-[#9b2d35]">votre entraînement.</span>
      </h1>
      <p className="mt-7 max-w-2xl text-base leading-7 text-[#c9bfb7]">
        Retrouvez tous nos produits de nutrition et accessoires d’entraînement.
        Choisissez une catégorie pour explorer la sélection.
      </p>
      <p className="mt-5 max-w-2xl border-l-2 border-[#f4c660] pl-4 text-sm leading-6 text-[#c9bfb7]">
        Catalogue en préparation. Contactez l’équipe sur Instagram pour
        confirmer les prix, la disponibilité et les modalités de réservation.
      </p>
      <label className="mt-10 block max-w-md text-sm font-semibold">
        Rechercher un produit
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder="Nom ou description"
          className="mt-2 w-full border border-white/25 bg-[#171619] px-4 py-3 text-base focus-visible:outline-[#f4c660]"
        />
      </label>
      <div className="mb-8 mt-6 flex flex-wrap items-center justify-between gap-5 border-b border-white/15 pb-5">
        <div
          role="group"
          aria-label="Filtrer les produits par catégorie"
          className="flex flex-wrap gap-2"
        >
          {(["Tous", "Nutrition", "Training"] as Category[]).map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`px-4 py-3 font-mono text-xs uppercase tracking-wider ${category === item ? "bg-[#f4eee5] font-bold text-[#171619]" : "border border-white/20 text-[#c9bfb7] hover:border-[#f4c660]"}`}
            >
              {item === "Training" ? "Entraînement" : item}
            </button>
          ))}
        </div>
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-[#b7aba1]"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          {shown.length} produit{shown.length !== 1 ? "s" : ""}
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
      {shown.length === 0 && (
        <p className="text-[#c9bfb7]">
          Aucun produit ne correspond à votre recherche.
        </p>
      )}
    </section>
  );
}
