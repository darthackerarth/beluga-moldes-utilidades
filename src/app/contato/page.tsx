import { Suspense } from "react";
import { PageIntro } from "@/components/ui/page-intro";
import { company } from "@/config/company";
import { emailUrl, whatsappUrl } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { QuoteForm } from "./quote-form";
export const metadata = pageMetadata(
  "Contato e solicitação de orçamento",
  "Prepare uma cotação industrial, consulte produtos ou solicite cadastro para revenda da linha Beluga.",
  "/contato/",
);
export default function Contact() {
  const email = emailUrl(),
    phone = whatsappUrl();
  return (
    <>
      <PageIntro
        eyebrow="Contato comercial"
        title="Solicitar orçamento"
        description="Escolha a área de interesse para cotar um projeto, consultar produtos ou iniciar seu cadastro de revenda."
      />
      <section className="section">
        <div className="container split quote-layout">
          <div id="orcamento">
            <Suspense fallback={<p>Preparando formulário…</p>}>
              <QuoteForm
                netlify={process.env.NEXT_PUBLIC_NETLIFY_FORMS === "true"}
              />
            </Suspense>
            <noscript>Ative o JavaScript para preparar seu pedido.</noscript>
          </div>
          <aside id="canais" className="panel">
            <h2>Atendimento comercial</h2>
            {phone && (
              <p>
                <a className="text-link" href={phone}>
                  WhatsApp comercial
                </a>
              </p>
            )}
            {email && (
              <p>
                <a className="text-link" href={email}>
                  {company.email}
                </a>
              </p>
            )}
            {!phone && (
              <p>
                O número comercial ainda não foi divulgado. No WhatsApp,
                selecione o destinatário somente se já conhecer o contato
                oficial da Beluga. Confira a mensagem antes de enviar.
              </p>
            )}
            {company.address && <p>{company.address}</p>}
            {company.businessHours && <p>{company.businessHours}</p>}
            <p>
              Para avaliar uma peça, descreva a aplicação sem incluir segredos
              industriais. Confirme o canal antes de compartilhar desenhos ou
              documentos.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
