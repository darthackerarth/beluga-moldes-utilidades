import Link from "next/link";
import { company, navigation } from "@/config/company";
import { emailUrl, whatsappUrl } from "@/lib/contact";
import { Brand } from "./brand";

export function Footer() {
  const email = emailUrl();
  const whatsapp = whatsappUrl();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand light />
            <p>
              Ferramentaria, injeção plástica e utilidades domésticas para
              revenda.
            </p>
            <span className="footer-signature">Precisão em cada detalhe.</span>
          </div>
          <div>
            <h2>Explore</h2>
            <nav aria-label="Navegação do rodapé">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/solucoes/#moldes">Ferramentaria e moldes</Link>
              <Link href="/solucoes/#injecao">Injeção plástica</Link>
              <Link href="/produtos/#personalizados">Personalizados</Link>
            </nav>
          </div>
          <div>
            <h2>Vamos conversar</h2>
            {email ? (
              <a href={email}>{company.email}</a>
            ) : (
              <Link href="/contato/">Preparar orçamento</Link>
            )}
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp comercial
              </a>
            ) : (
              <Link href="/revendedores/">Atendimento para revenda</Link>
            )}
            <p>{company.address}</p>
            {company.socialLinks.length > 0 && (
              <nav aria-label="Redes sociais">
                {company.socialLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {company.name}.
          </p>
          <div>
            <Link href="/privacidade/">Privacidade</Link>
            <Link href="/creditos/">Créditos das imagens</Link>
          </div>
        </div>
        <p className="footer-demo">
          As fotografias industriais são ilustrativas e não retratam instalações
          ou produtos da Beluga.
        </p>
      </div>
    </footer>
  );
}
