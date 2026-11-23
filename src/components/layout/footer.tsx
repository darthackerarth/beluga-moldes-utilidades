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
              Moldes, componentes plásticos e possibilidades para a indústria.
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
              <Link href="/contato/">Contato</Link>
            </nav>
          </div>
          <div>
            <h2>Vamos conversar</h2>
            {email ? (
              <a href={email}>{company.email}</a>
            ) : (
              <p>E-mail a confirmar</p>
            )}
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp comercial
              </a>
            ) : (
              <p>WhatsApp a confirmar</p>
            )}
            <p>{company.address ?? "Endereço a confirmar"}</p>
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
          Apresentação para validação. Fotografias ilustrativas de terceiros;
          não retratam instalações ou produtos da Beluga.
        </p>
      </div>
    </footer>
  );
}
