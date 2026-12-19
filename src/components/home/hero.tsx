import Image from "next/image";
import { Crosshair, Layers3, ScanLine } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-main">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            BELUGA MOLDES E UTILIDADES
          </p>
          <h1>
            Soluções em <span>injeção plástica</span>, ferramentaria e
            utilidades domésticas.
          </h1>
          <p className="hero-description">
            Da fabricação de moldes à produção de componentes plásticos e
            utilidades domésticas, a Beluga oferece soluções industriais para
            empresas, distribuidores e revendedores.
          </p>
          <div className="hero-actions">
            <ButtonLink href="/contato/?tipo=industrial#orcamento">
              Solicitar orçamento industrial
            </ButtonLink>
            <ButtonLink href="/produtos/" variant="outline">
              Conhecer nossos produtos
            </ButtonLink>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <Image
              src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/detail.webp"}
              alt="Molde de injeção plástica aberto com cavidades e elementos metálicos de precisão — fotografia ilustrativa"
              fill
              sizes="(max-width: 899px) 100vw, 50vw"
              priority
            />
            <div className="hero-photo-shade" />
            <span className="photo-overline">FERRAMENTARIA E INJEÇÃO</span>
            <div className="photo-caption">
              <span className="crosshair-frame">
                <Crosshair size={28} strokeWidth={1.3} aria-hidden="true" />
              </span>
              <div>
                <strong>Do molde à produção em série</strong>
                <p>Projetos novos ou moldes da sua empresa.</p>
              </div>
            </div>
          </div>
          <div className="hero-photo-label">
            FOTOGRAFIA DE REFERÊNCIA INDUSTRIAL
          </div>
          <div className="hero-corner" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-principles">
        <div className="container principles-inner">
          <div>
            <Crosshair size={23} strokeWidth={1.4} aria-hidden="true" />
            <span>Ferramentaria própria</span>
          </div>
          <div>
            <Layers3 size={23} strokeWidth={1.4} aria-hidden="true" />
            <span>5 injetoras de 60 a 200 t</span>
          </div>
          <div>
            <ScanLine size={23} strokeWidth={1.4} aria-hidden="true" />
            <span>Venda direta para revenda</span>
          </div>
        </div>
      </div>
    </section>
  );
}
