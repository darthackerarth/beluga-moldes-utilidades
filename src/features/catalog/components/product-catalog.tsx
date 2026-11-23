"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import type { CategoryId, Product, ProductCategory } from "../types/product";

export function ProductCatalog({
  products,
  categories,
}: {
  products: readonly Product[];
  categories: readonly ProductCategory[];
}) {
  const [selected, setSelected] = useState<CategoryId | "all">("all");
  const visible =
    selected === "all"
      ? products
      : products.filter((product) => product.categoryId === selected);
  return (
    <>
      <div className="catalog-toolbar">
        <div
          className="catalog-filters"
          role="group"
          aria-label="Filtrar produtos por categoria"
        >
          <SlidersHorizontal size={18} aria-hidden="true" />
          <button
            type="button"
            aria-pressed={selected === "all"}
            onClick={() => setSelected("all")}
          >
            Todos
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category.id}
              aria-pressed={selected === category.id}
              onClick={() => setSelected(category.id)}
            >
              {category.shortTitle}
            </button>
          ))}
        </div>
        <p className="catalog-count" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? "referência" : "referências"}
        </p>
      </div>
      <div className="product-grid">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            category={
              categories.find((category) => category.id === product.categoryId)
                ?.shortTitle ?? ""
            }
          />
        ))}
      </div>
      <noscript>
        <p className="reference-note">
          Todas as referências estão visíveis. Ative o JavaScript para filtrar
          por categoria.
        </p>
      </noscript>
    </>
  );
}
