import { MessageSquare } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export function ContactBanner() {
  return (
    <section className="contact-banner">
      <div className="container contact-banner-inner">
        <div>
          <p className="eyebrow">CADA PROJETO COMEÇA COM UMA CONVERSA</p>
          <h2>Vamos dar forma à sua ideia?</h2>
          <p>
            Conte o que você precisa e conheça as possibilidades com a Beluga.
          </p>
        </div>
        <ButtonLink href="/contato/" variant="light">
          <MessageSquare size={18} aria-hidden="true" />
          Entre em contato
        </ButtonLink>
      </div>
    </section>
  );
}
