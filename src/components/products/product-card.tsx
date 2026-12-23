import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/features/catalog/types/product";

export function ProductCard({
  product,
  category,
}: {
  product: Product;
  category: string;
}) {
  return (
    <article className="product-card">
      <Link
        href={`/produtos/${product.slug}/`}
        className="product-image-link"
        aria-label={`Conhecer ${product.title.toLowerCase()}`}
      >
        <Image
          className={product.demonstrative ? undefined : "catalog-photo"}
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
        />
        {product.demonstrative && <span className="image-label">Referência ilustrativa</span>}
      </Link>
      <div className="product-card-body">
        <p className="card-category">{category}</p>
        <h3>
          <Link href={`/produtos/${product.slug}/`}>{product.title}</Link>
        </h3>
        <p>{product.description}</p>
        <Link href={`/produtos/${product.slug}/`} className="text-link">
          {product.demonstrative ? "Conhecer aplicação" : "Ver produto"}
        </Link>
      </div>
    </article>
  );
}
