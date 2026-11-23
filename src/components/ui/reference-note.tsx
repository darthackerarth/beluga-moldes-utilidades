import { Info } from "lucide-react";

export function ReferenceNote({
  children = "Conteúdo demonstrativo. Categorias, produtos e aplicações sujeitos à confirmação pela Beluga.",
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="reference-note">
      <Info size={18} aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
