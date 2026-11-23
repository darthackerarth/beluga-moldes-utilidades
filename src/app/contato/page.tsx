import { Clock3, Mail, MapPin, MessageSquare } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";
import { ReferenceNote } from "@/components/ui/reference-note";
import { company } from "@/config/company";
import { emailUrl, whatsappUrl } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contato",
  "Saiba como conversar com a Beluga Moldes e Utilidades sobre moldes, componentes plásticos e seu próximo projeto industrial.",
  "/contato/",
);
export default function ContactPage() {
  const email = emailUrl();
  const whatsapp = whatsappUrl();
  return (
    <>
      <PageIntro
        eyebrow="Contato"
        title="Seu próximo projeto começa aqui."
        description="Uma necessidade, uma ideia ou uma dúvida técnica. Vamos abrir espaço para uma boa conversa sobre moldes e soluções em plástico."
      />
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-main" id="canais">
              <p className="eyebrow">ATENDIMENTO COMERCIAL</p>
              <h2>Vamos conversar?</h2>
              <p>
                Escolha um dos canais abaixo para solicitar informações. Se já
                tiver um projeto, reúna as referências que ajudam a explicar sua
                necessidade.
              </p>
              <div className="contact-channels">
                <article className="contact-channel">
                  <MessageSquare
                    size={28}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <h3>WhatsApp</h3>
                  <p>
                    {company.whatsapp
                      ? "Uma conversa direta sobre o que você precisa."
                      : "O número comercial será informado após confirmação pela Beluga."}
                  </p>
                  {whatsapp ? (
                    <a
                      href={whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button button-primary"
                    >
                      Conversar pelo WhatsApp
                    </a>
                  ) : (
                    <span className="pending-label">Número a confirmar</span>
                  )}
                </article>
                <article className="contact-channel">
                  <Mail size={28} strokeWidth={1.4} aria-hidden="true" />
                  <h3>E-mail</h3>
                  <p>
                    {company.email ??
                      "O e-mail comercial será informado após confirmação pela Beluga."}
                  </p>
                  {email ? (
                    <a href={email} className="button button-primary">
                      Enviar e-mail
                    </a>
                  ) : (
                    <span className="pending-label">E-mail a confirmar</span>
                  )}
                </article>
              </div>
              {!email && !whatsapp && (
                <ReferenceNote>
                  Esta é uma versão de apresentação. Os canais de contato
                  aguardam validação pela empresa e ainda não recebem
                  solicitações por este site.
                </ReferenceNote>
              )}
            </div>
            <aside
              className="contact-aside"
              aria-label="Informações de atendimento"
            >
              <h2>Onde nos encontrar</h2>
              <div className="contact-info-row">
                <MapPin size={22} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>Endereço</h3>
                  <p>{company.address ?? "Endereço comercial a confirmar."}</p>
                </div>
              </div>
              <div className="contact-info-row">
                <Clock3 size={22} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>Horário de atendimento</h3>
                  <p>
                    {company.businessHours ?? "Dias e horários a confirmar."}
                  </p>
                </div>
              </div>
              <p>
                Informações comerciais, escopo e disponibilidade são confirmados
                em cada atendimento.
              </p>
            </aside>
          </div>
          <div className="contact-checklist">
            <h2>O que ajuda a entender seu projeto</h2>
            <ul>
              <li>
                <strong>A aplicação</strong>Conte como a peça ou o produto será
                utilizado.
              </li>
              <li>
                <strong>As referências</strong>Reúna desenhos, dimensões ou
                imagens que expliquem a ideia.
              </li>
              <li>
                <strong>A necessidade</strong>Indique materiais desejados,
                quantidade e prazo previsto, quando houver.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
