import { quote } from "@/lib/quote";
import Image from "next/image";
import Link from "next/link";
import { Check, MessageSquare } from "lucide-react";
import { notFound } from "next/navigation";
import { catalogService } from "@/features/catalog/services/catalog";
import { ButtonLink } from "@/components/ui/button-link";
import { ReferenceNote } from "@/components/ui/reference-note";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export async function generateStaticParams() {
  return (await catalogService.listProducts()).map((product) => ({
    slug: product.slug,
  }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await catalogService.getProduct(slug);
  return product
    ? pageMetadata(
        product.title,
        `${product.description} Consulte a Beluga para pedidos em quantidade.`,
        `/produtos/${slug}/`,
      )
    : {};
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await catalogService.getProduct(slug);
  if (!product) notFound();
  const [categories, products] = await Promise.all([
    catalogService.listCategories(),
    catalogService.listProducts(),
  ]);
  const category = categories.find((item) => item.id === product.categoryId);
  const related = products.filter((item) => item.id !== product.id).slice(0, 3);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.title,
            description: product.description,
            brand: { "@type": "Brand", name: "Beluga" },
            category: category?.shortTitle,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="section">
        <div className="container">
          <nav
            className="breadcrumb detail-back"
            aria-label="Navegação estrutural"
          >
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <Link href="/produtos/">Produtos</Link>
            <span aria-hidden="true">/</span>
            <span>{product.title}</span>
          </nav>
          <div className="product-detail">
            <div>
              <p className="eyebrow">{category?.shortTitle}</p>
              <h1>{product.title}</h1>
              {product.images?.map(({ src, alt }, i) => (
                <div key={src} className="detail-photo">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    loading={i === 0 ? "eager" : "lazy"}
                    sizes="(max-width:650px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
            <div className="detail-copy">
              <p className="lead">{product.description}</p>
              <p>{product.details}</p>
              <ul className="detail-highlights">
                {product.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Check size={16} aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <ReferenceNote>
                Consulte disponibilidade e condições comerciais antes de fazer
                seu pedido.
              </ReferenceNote>
              <ButtonLink href={quote("produtos", product.title)}>
                <MessageSquare size={17} aria-hidden="true" />
                Solicitar informações
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-pale">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="CONTINUE EXPLORANDO"
              title="Outros produtos"
            />
            <ButtonLink href="/produtos/" variant="outline">
              Ver catálogo
            </ButtonLink>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                category={
                  categories.find((category) => category.id === item.categoryId)
                    ?.shortTitle ?? ""
                }
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
