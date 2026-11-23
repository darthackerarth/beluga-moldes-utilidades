import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow justify-center">PÁGINA NÃO ENCONTRADA</p>
      <h1>Vamos encontrar o caminho.</h1>
      <p>
        O endereço que você acessou não está disponível. Continue conhecendo a
        Beluga pela página inicial.
      </p>
      <ButtonLink href="/">Voltar ao início</ButtonLink>
    </section>
  );
}
