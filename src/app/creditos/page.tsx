import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Créditos das imagens",
  "Fontes e licenças das fotografias industriais ilustrativas usadas na apresentação da Beluga Moldes e Utilidades.",
  "/creditos/",
);
const sources = [
  {
    title: "Detalhe de molde de injeção",
    file: "Injection_mold_-_(6).jpg",
    local: "detail.webp",
    author: "Bricetofly",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    title: "Elementos de um molde de injeção",
    file: "Injection_mold_-_(1).jpg",
    local: "mold.webp",
    author: "Bricetofly",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    title: "Molde de duas cavidades",
    file: "Mold_for_injection_plastic_with_two_cavites.jpg",
    local: "cavities.webp",
    author: "Bricetofly",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    title: "Molde em máquina de injeção",
    file: "Machine_injection_platique_Engel_(2).jpg",
    local: "machine.webp",
    author: "Bricetofly",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    title: "Peças plásticas injetadas",
    file: "2_cavities_injection_molding.jpg",
    local: "components.webp",
    author: "Topworks plastic mold / Stevenchengcn1",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
];
export default function CreditsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Créditos"
        title="Imagens e suas origens."
        description="As fotos das utilidades de mesa foram fornecidas pela Beluga. As fotografias industriais listadas aqui são referências externas. Elas não representam instalações, equipamentos ou produtos próprios da Beluga."
      />
      <section className="section">
        <div className="container prose">
          <p>
            Fotografias obtidas no Wikimedia Commons e armazenadas localmente.
            As versões utilizadas foram redimensionadas, convertidas para WebP e
            podem ser recortadas ou receber sobreposição azul na composição
            visual. A imagem derivada de peças plásticas permanece sob CC BY-SA
            4.0.
          </p>
          <div className="credits-list">
            {sources.map((source) => (
              <article className="credit-item" key={source.local}>
                <h2>{source.title}</h2>
                <p>
                  Autor: {source.author}. Fonte:{" "}
                  <a
                    href={`https://commons.wikimedia.org/wiki/File:${source.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Wikimedia Commons
                  </a>
                  . Licença:{" "}
                  <a
                    href={source.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.license}
                  </a>
                  .
                </p>
                <p>
                  <a href={`/images/${source.local}`}>Ver arquivo utilizado</a>.
                  Alterações: redimensionamento, compressão e conversão para
                  WebP; recorte visual na página.
                </p>
              </article>
            ))}
          </div>
          <h2>Tipografia e identidade</h2>
          <p>
            Inter e Manrope, distribuídas sob SIL Open Font License 1.1, com
            licenças incluídas nos arquivos do site. O símbolo e a composição da
            marca são uma proposta visual desenvolvida para esta apresentação e
            aguardam aprovação pela empresa.
          </p>
        </div>
      </section>
    </>
  );
}
