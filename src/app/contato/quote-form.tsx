"use client";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { products, prints } from "@/features/catalog/data/products";
import { interests, type Kind } from "@/lib/quote";
import { whatsappUrl } from "@/lib/contact";
const labels = {
  industrial: "Industrial",
  produtos: "Produtos",
  revenda: "Revenda",
};
const topics = {
  ...interests,
  produtos: [
    ...interests.produtos,
    ...products.map((p) => p.title),
    ...prints.slice(1).map((p) => "Copo da Santa — " + p),
  ],
};
const kinds = Object.keys(labels) as Kind[];
function Field({
  label,
  name,
  type = "text",
  optional = false,
  pattern,
}: {
  label: string;
  name: string;
  type?: string;
  optional?: boolean;
  pattern?: string;
}) {
  return (
    <label>
      {label}
      {optional ? " (opcional)" : ""}
      <input
        name={name}
        required={!optional}
        type={type}
        maxLength={type === "tel" ? 22 : 100}
        pattern={pattern ?? (type === "text" ? ".*\\S.*" : undefined)}
        min={type === "number" ? 1 : undefined}
        max={type === "number" ? 999999999 : undefined}
      />
    </label>
  );
}
export function QuoteForm({ netlify }: { netlify: boolean }) {
  const params = useSearchParams();
  return (
    <Request
      key={params.toString()}
      initial={kinds.find((k) => k === params.get("tipo")) ?? "industrial"}
      item={params.get("interesse") ?? ""}
      netlify={netlify}
    />
  );
}
function Request({
  initial,
  item,
  netlify,
}: {
  initial: Kind;
  item: string;
  netlify: boolean;
}) {
  const [kind, setKind] = useState(initial);
  const [message, setMessage] = useState("");
  const industrial = kind === "industrial",
    resale = kind === "revenda";
  function prepare(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    if (netlify && (event.nativeEvent as SubmitEvent).submitter?.id === "send")
      return;
    event.preventDefault();
    const data = new FormData(form);
    const lines = Array.from(form.querySelectorAll("label")).flatMap(
      (label) => {
        const field = label.control as HTMLInputElement;
        const value = String(data.get(field.name) ?? "").trim();
        return value ? [`${label.firstChild?.textContent}: ${value}`] : [];
      },
    );
    setMessage(
      [
        "Olá, Beluga! Tenho interesse em " + data.get("assunto") + ".",
        ...lines,
      ].join("\n"),
    );
  }
  return (
    <>
      <h2>
        {resale
          ? "Cadastro de revendedores"
          : industrial
            ? "Orçamento industrial"
            : "Orçamento de produtos"}
      </h2>
      <div className="actions" role="group" aria-label="Tipo de interesse">
        {kinds.map((k) => (
          <button
            type="button"
            key={k}
            aria-pressed={kind === k}
            className={
              "button " + (kind === k ? "button-primary" : "button-outline")
            }
            onClick={() => {
              setKind(k);
              setMessage("");
            }}
          >
            {labels[k]}
          </button>
        ))}
      </div>
      <form
        method="post"
        action="/"
        name="comercial"
        onSubmit={prepare}
        onChange={() => setMessage("")}
      >
        <input type="hidden" name="form-name" value="comercial" />
        <input type="hidden" name="tipo" value={kind} />
        <input hidden name="bot-field" tabIndex={-1} autoComplete="off" />
        <div key={kind} className="fields">
          <Field label="Nome" name="nome" />
          <Field label="Empresa" name="empresa" optional={!industrial} />
          <Field label="E-mail" name="email" type="email" />
          <Field
            label="Telefone com DDD"
            name="telefone"
            type="tel"
            pattern={String.raw`(?=(?:\D*\d){10,15}\D*$)[0-9+\(\) .\-]+`}
          />
          <label className="wide">
            {industrial
              ? "Serviço desejado"
              : resale
                ? "Solicitação"
                : "Produto desejado"}
            <select
              key={kind}
              name="assunto"
              defaultValue={
                kind === initial && topics[kind].includes(item)
                  ? item
                  : topics[kind][0]
              }
            >
              {topics[kind].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          {!industrial && <Field name="local" label="Cidade e estado" />}
          {!resale && (
            <Field
              name="quantidade"
              type="number"
              label={industrial ? "Quantidade estimada" : "Quantidade"}
            />
          )}
          {industrial ? (
            <>
              <Field name="segmento" label="Segmento industrial" />
              <Field name="material" label="Material desejado" optional />
              <Field name="prazo" label="Prazo desejado" />
              <label>
                Possui molde próprio?
                <select name="molde" required>
                  <option value="">Selecione</option>
                  <option>Sim</option>
                  <option>Não</option>
                  <option>A definir</option>
                </select>
              </label>
            </>
          ) : resale ? (
            <>
              <Field
                name="cnpj"
                label="CNPJ"
                optional
                pattern={String.raw`[a-zA-Z0-9]{2}\.?[a-zA-Z0-9]{3}\.?[a-zA-Z0-9]{3}\/?[a-zA-Z0-9]{4}\-?[0-9]{2}`}
              />
              <Field name="estabelecimento" label="Tipo de estabelecimento" />
            </>
          ) : (
            <>
              <Field name="cor" label="Cor ou estampa" optional />
              <label>
                Interesse em personalização
                <select
                  name="personalizacao"
                  defaultValue={
                    item === "Copos personalizados" ? "Sim" : "A definir"
                  }
                >
                  <option>A definir</option>
                  <option>Sim</option>
                  <option>Não</option>
                </select>
              </label>
            </>
          )}
          <label className="wide">
            {industrial
              ? "Descrição do projeto"
              : resale
                ? "Produtos de interesse"
                : "Observações (opcional)"}
            <textarea
              key={kind}
              rows={4}
              maxLength={600}
              name="descricao"
              required={industrial || resale}
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.required && !e.target.value.trim()
                    ? "Descreva seu pedido."
                    : "",
                )
              }
            />
          </label>
        </div>
        <p>
          Use apenas os dados necessários para receber uma resposta.{" "}
          <Link className="text-link" href="/privacidade/">
            Privacidade
          </Link>
        </p>
        <div className="actions">
          <button type="submit" className="button button-primary">
            Preparar mensagem
          </button>
          {netlify && (
            <button id="send" type="submit" className="button button-outline">
              Enviar pelo site
            </button>
          )}
        </div>
        {message && (
          <div className="panel" role="status">
            <h3>Revise seu pedido</h3>
            <p>A mensagem ainda não foi enviada.</p>
            <textarea
              readOnly
              aria-label="Mensagem para copiar"
              rows={8}
              value={message}
              onFocus={(e) => e.target.select()}
            />
            <a
              className="button button-primary"
              rel="noopener noreferrer"
              target="_blank"
              href={
                whatsappUrl(message) ??
                "https://wa.me/?text=" + encodeURIComponent(message)
              }
            >
              {whatsappUrl()
                ? "Abrir WhatsApp comercial"
                : "Escolher contato no WhatsApp"}
            </a>
          </div>
        )}
      </form>
    </>
  );
}
