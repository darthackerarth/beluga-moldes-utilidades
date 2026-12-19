import Image from "next/image";
import Link from "next/link";
import { catalogService } from "@/features/catalog/services/catalog";
import { quote } from "@/lib/quote";

export async function CupGallery() {
  const collection = await catalogService.getProduct("copo-da-santa");
  if (!collection?.images?.length) return null;

  return (
    <section className="section section-pale" aria-labelledby="colecao-santa">
      <div className="container">
        <p className="eyebrow">COLEÇÃO RELIGIOSA</p>
        <h2 id="colecao-santa">{collection.title}</h2>
        <p>Escolha uma estampa para consultar a compra em quantidade.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {collection.images.map(({ src, alt, print, lid }) => (
            <article key={src} className="overflow-hidden rounded-xl bg-white">
              <Link
                href="/produtos/copo-da-santa/"
                className="relative block aspect-[5/4] bg-[#f7f7f5]"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  style={{ objectFit: "contain" }}
                  sizes="(min-width:1280px) 310px, (min-width:640px) 46vw, 94vw"
                />
              </Link>
              <div className="p-5">
                <h3>{print}</h3>
                <p>Tampa {lid}</p>
                <Link
                  className="text-link mt-4"
                  href={quote("produtos", "Copo da Santa — " + print)}
                >
                  Consultar estampa
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
