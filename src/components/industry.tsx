import { ButtonLink } from "@/components/ui/button-link";
import { quote } from "@/lib/quote";
export function Industry() {
  return (
    <section className="section section-pale">
      <div className="container split">
        <div>
          <p className="eyebrow">PARQUE INDUSTRIAL</p>
          <h2>Cinco injetoras de 60 a 200 toneladas</h2>
          <p>
            Já tem um molde? Consulte a equipe para injetar um lote ou absorver
            um pico de demanda. Para uma peça nova, a ferramentaria própria
            trabalha junto à produção desde o desenvolvimento do molde.
          </p>
          <p>
            Consulte a disponibilidade de máquinas e turnos para o seu prazo.
          </p>
          <ButtonLink href={quote("industrial", "Terceirização de produção")}>
            Terceirizar minha produção
          </ButtonLink>
        </div>
        <table className="machines">
          <thead>
            <tr>
              <th>Equipamento</th>
              <th>Capacidade nominal</th>
            </tr>
          </thead>
          <tbody>
            {[60, 80, 110, 110, 200].map((v, i) => (
              <tr key={i}>
                <th scope="row">Injetora 0{i + 1}</th>
                <td>
                  <span style={{ width: v / 2 + "%" }} />
                  {v} t
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
