export const interests = {
  industrial: [
    "Injeção plástica",
    "Desenvolvimento de moldes",
    "Terceirização de produção",
    "Facção industrial",
    "Hora-máquina",
    "Manutenção preventiva de moldes",
    "Componentes sob encomenda",
  ],
  produtos: [
    "Compra de produtos",
    "Copos personalizados",
    "Linha religiosa",
    "Compra no atacado",
    "Pratos",
    "Garfinhos",
    "Potes com tampa",
    "Prendedores de roupa",
    "Porta-doces",
    "Lembrancinhas de festas",
    "Porta-copos",
    "Copos temáticos",
  ],
  revenda: [
    "Cadastro de revendedores",
    "Tabela de fábrica",
    "Condições de atacado",
    "Catálogo comercial",
    "Revenda de copos religiosos",
  ],
};
export type Kind = keyof typeof interests;
export function quote(kind: Kind, item = interests[kind][0]) {
  return (
    "/contato/?" +
    new URLSearchParams({ tipo: kind, interesse: item }).toString() +
    "#orcamento"
  );
}
