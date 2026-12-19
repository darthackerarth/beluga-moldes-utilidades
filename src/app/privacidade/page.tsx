import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { ReferenceNote } from "@/components/ui/reference-note";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Informações de privacidade",
  "Informações sobre o funcionamento desta apresentação da Beluga e os pontos de privacidade que aguardam confirmação pela empresa.",
  "/privacidade/",
);
export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Privacidade"
        title="Transparência também faz parte."
        description="Informações sobre esta versão do site e os pontos que precisam ser definidos para a política de privacidade definitiva."
      />
      <section className="section">
        <div className="container prose">
          <ReferenceNote>
            Texto preliminar para revisão pela empresa. Este conteúdo não
            constitui declaração de conformidade legal nem substitui a política
            definitiva.
          </ReferenceNote>
          <h2>Orçamentos e revenda</h2>
          <p>
            Preparar uma mensagem usa os dados no seu navegador. Ao abrir o
            WhatsApp, o texto é compartilhado com esse serviço pela URL e pode
            ficar no histórico do navegador. Você escolhe se deseja enviar a
            mensagem. Quando a opção de envio pelo site estiver ativa, o botão
            “Enviar pelo site” encaminha o formulário à Netlify para atendimento
            comercial pela Beluga. Não inclua dados sensíveis.
          </p>
          <h2>Cookies e recursos do site</h2>
          <p>
            O código desta apresentação não instala ferramentas de análise de
            audiência, publicidade ou cookies de rastreamento. As fontes e
            imagens são servidas pelo próprio site. A preferência de filtro de
            produtos e o estado do menu existem apenas enquanto a página está
            aberta, sem armazenamento persistente implementado.
          </p>
          <h2>Hospedagem e registros técnicos</h2>
          <p>
            O provedor de hospedagem poderá processar dados técnicos de acesso,
            como endereço IP, data, horário e informações da requisição. As
            práticas efetivas, os prazos de retenção, os operadores e eventuais
            transferências precisam ser confirmados conforme o ambiente de
            publicação escolhido.
          </p>
          <h2>Contato por serviços externos</h2>
          <p>
            Quando configurados, os links de e-mail e WhatsApp direcionarão você
            para os aplicativos ou serviços correspondentes. O tratamento de
            informações nesses canais depende das práticas da empresa e dos
            respectivos provedores. Antes de compartilhar documentos, confirme o
            canal e envie apenas o necessário ao atendimento.
          </p>
          <h2>Informações a confirmar pela empresa</h2>
          <ul>
            <li>
              Identificação do responsável pelo tratamento e canal para
              solicitações sobre dados pessoais.
            </li>
            <li>
              Finalidades e fundamentos do tratamento em cada canal de
              atendimento.
            </li>
            <li>Dados coletados, compartilhamentos e períodos de retenção.</li>
            <li>
              Procedimentos para acesso, correção, eliminação e demais
              solicitações aplicáveis.
            </li>
            <li>
              Medidas adotadas, fornecedores envolvidos e data de atualização da
              política.
            </li>
          </ul>
          <h2>Solicitações sobre privacidade</h2>
          <p>
            O canal responsável por estas solicitações será publicado após
            confirmação. Consulte a{" "}
            <Link href="/contato/">página de contato</Link> para verificar as
            informações disponíveis.
          </p>
        </div>
      </section>
    </>
  );
}
