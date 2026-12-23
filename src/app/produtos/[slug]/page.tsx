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
        product.description,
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
  const related = products.filter((item) => item.id !== product.id && item.demonstrative === product.demonstrative).slice(0, 3);
  return (
    <>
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
              <div className="detail-photo">
                <Image
                  className={product.demonstrative ? undefined : "catalog-photo"}
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 650px) 100vw, 55vw"
                  priority
                />
              </div>
              {product.secondPhoto && (
                <div className="detail-photo">
                  <Image className="catalog-photo" src={product.secondPhoto.image}
                    alt={product.secondPhoto.imageAlt} fill sizes="(max-width: 650px) 100vw, 55vw" />
                </div>
              )}
              {product.demonstrative && <p className="image-credit-caption">
                Fotografia externa de referência. Não representa produto próprio
                da Beluga.
              </p>}
            </div>
            <div className="detail-copy">
              <p className="eyebrow">
                {category?.shortTitle}{product.reference && ` · ${product.reference}`}
              </p>
              <h1>{product.title}</h1>
              <p className="lead">{product.description}</p>
              <p>{product.details}</p>
              {product.highlights.length > 0 && <ul className="detail-highlights">
                {product.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Check size={16} aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>}
              <ReferenceNote>
                {product.demonstrative
                  ? "Referência demonstrativa. A apresentação não confirma disponibilidade, especificações ou capacidade de produção."
                  : "As cores nas fotos são aproximadas. Consulte a Beluga para confirmar os nomes e a disponibilidade."}
              </ReferenceNote>
              <ButtonLink href="/contato/#canais">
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
              title="Outras possibilidades."
            />
            <ButtonLink href="/produtos/" variant="outline">
              Ver todas as referências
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
