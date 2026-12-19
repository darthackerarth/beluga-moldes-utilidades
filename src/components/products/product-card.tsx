import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/features/catalog/types/product";
import { quote } from "@/lib/quote";
export function ProductCard({
  product,
  category,
}: {
  product: Product;
  category: string;
}) {
  const href = "/produtos/" + product.slug + "/";
  return (
    <article className={"product-card " + product.categoryId}>
      {product.images?.[0] && (
        <Link className="product-image-link" href={href}>
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            sizes="(max-width:650px) 100vw, 33vw"
          />
        </Link>
      )}
      <div className="product-card-body">
        <p className="card-category">{category}</p>
        <h3>
          <Link href={href}>{product.title}</Link>
        </h3>
        <p>{product.description}</p>
        <p>{product.details}</p>
        <p>{product.highlights.join(" · ")}</p>
        <div className="actions">
          <Link className="text-link" href={href}>
            Ver detalhes
          </Link>
          <Link className="text-link" href={quote("produtos", product.title)}>
            Consultar produto
          </Link>
        </div>
      </div>
    </article>
  );
}
