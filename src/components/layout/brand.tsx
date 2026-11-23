import Image from "next/image";
import Link from "next/link";
import { company } from "@/config/company";

export function Brand({
  light = false,
  onClick,
}: {
  light?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label={`${company.name} — início`}
    >
      {company.wordmark.logoPath ? (
        <Image src={company.wordmark.logoPath} alt="" width={44} height={44} />
      ) : (
        <svg
          className="brand-symbol"
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
        >
          <path d="M4 5h22l10 10v7H22V15H12v22H4V5Z" fill="currentColor" />
          <path d="M18 23h18v10L26 43H14v-8h8l6-6H18v-6Z" fill="#8DD8F3" />
          <path d="M28 5h12v13h-7v-6h-5V5Z" fill="#8DD8F3" />
        </svg>
      )}
      <span>
        <span className="brand-title">
          {company.wordmark.title}
          <span className="brand-period">.</span>
        </span>
        <span className="brand-subtitle">{company.wordmark.subtitle}</span>
      </span>
    </Link>
  );
}
