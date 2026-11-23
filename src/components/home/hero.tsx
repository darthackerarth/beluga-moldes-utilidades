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
            MOLDES E SOLUÇÕES PARA A INDÚSTRIA
          </p>
          <h1>
            Precisão que
            <br />
            transforma projetos
            <br />
            em <span>soluções.</span>
          </h1>
          <p className="hero-description">
            Do molde à peça plástica, cada detalhe importa. Conheça a Beluga e
            um universo de possibilidades para o seu projeto.
          </p>
          <div className="hero-actions">
            <ButtonLink href="/solucoes/">Conheça nossas soluções</ButtonLink>
            <ButtonLink href="/contato/" variant="outline">
              Entre em contato
            </ButtonLink>
          </div>
          <div className="hero-footnote">
            <span className="hero-footnote-line" />
            <p>
              O cuidado está na forma.
              <br />
              <strong>A diferença está nos detalhes.</strong>
            </p>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <Image
              src="/images/detail.webp"
              alt="Molde de injeção plástica aberto com cavidades e elementos metálicos de precisão — fotografia ilustrativa"
              fill
              sizes="(max-width: 899px) 100vw, 50vw"
              priority
            />
            <div className="hero-photo-shade" />
            <span className="photo-overline">FORMA. FUNÇÃO. PRECISÃO.</span>
            <div className="photo-caption">
              <span className="crosshair-frame">
                <Crosshair size={28} strokeWidth={1.3} aria-hidden="true" />
              </span>
              <div>
                <strong>O início de grandes possibilidades.</strong>
                <p>Moldes para a transformação do plástico.</p>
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
            <span>Precisão em cada detalhe</span>
          </div>
          <div>
            <Layers3 size={23} strokeWidth={1.4} aria-hidden="true" />
            <span>Forma a serviço da função</span>
          </div>
          <div>
            <ScanLine size={23} strokeWidth={1.4} aria-hidden="true" />
            <span>Um olhar para o seu projeto</span>
          </div>
        </div>
      </div>
    </section>
  );
}
