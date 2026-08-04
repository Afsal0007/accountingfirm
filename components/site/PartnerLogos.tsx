import type { SVGProps } from "react";

type LogoProps = SVGProps<SVGSVGElement>;

/** Official Xero mark — cyan circle wordmark. */
export function XeroLogo({ className, ...props }: LogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "h-12 w-12"}
      aria-label="Xero"
      role="img"
      {...props}
    >
      <circle cx="50" cy="50" r="46" fill="#13B5EA" />
      <text
        x="50"
        y="58"
        fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
        fontWeight="bold"
        fontSize="22"
        fill="#FFFFFF"
        textAnchor="middle"
        letterSpacing="-0.03em"
      >
        xero
      </text>
    </svg>
  );
}

/** Official SmartSearch mark — interlocking rings + wordmark. */
export function SmartSearchLogo({ className, ...props }: LogoProps) {
  return (
    <svg
      viewBox="0 0 200 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "h-12 w-auto"}
      aria-label="SmartSearch"
      role="img"
      {...props}
    >
      <g transform="translate(10, 5)">
        <path
          d="M15 5 C8 5 2 11 2 18 C2 25 8 31 15 31 C22 31 28 25 28 18 H22 C22 22 19 25 15 25 C11 25 8 22 8 18 C8 14 11 11 15 11 C19 11 22 14 22 18 H28 C28 11 22 5 15 5 Z"
          fill="#00b050"
        />
        <path
          d="M25 15 C32 15 38 21 38 28 C38 35 32 41 25 41 C18 41 12 35 12 28 H18 C18 32 21 35 25 35 C29 35 32 32 32 28 C32 24 29 21 25 21 C21 21 18 24 18 28 H12 C12 21 18 15 25 15 Z"
          fill="#002d62"
        />
      </g>
      <text x="60" y="34" fontFamily="'Inter', sans-serif" fontWeight="bold" fontSize="20" fill="#002d62">
        Smart
        <tspan fill="#00b050">Search</tspan>
      </text>
    </svg>
  );
}

/** Official AccountsIQ mark — dual rings + wordmark. */
export function AccountsIQLogo({ className, ...props }: LogoProps) {
  return (
    <svg
      viewBox="0 0 200 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "h-12 w-auto"}
      aria-label="AccountsIQ"
      role="img"
      {...props}
    >
      <g transform="translate(10, 8)" fill="none" strokeWidth="6">
        <circle cx="16" cy="16" r="12" stroke="#0056B3" strokeDasharray="60 20" />
        <circle
          cx="24"
          cy="16"
          r="12"
          stroke="#00B0F0"
          strokeDasharray="40 40"
          strokeDashoffset="20"
        />
      </g>
      <text x="50" y="32" fontFamily="'Inter', sans-serif" fontWeight="bold" fontSize="18" fill="#1E2A38">
        accounts
        <tspan fill="#00B0F0">iq</tspan>
      </text>
    </svg>
  );
}

/** Official Sage mark — wordmark with green accent. */
export function SageLogo({ className, ...props }: LogoProps) {
  return (
    <svg
      viewBox="0 0 120 45"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "h-10 w-auto"}
      aria-label="Sage"
      role="img"
      {...props}
    >
      <text
        x="10"
        y="32"
        fontFamily="'Inter', sans-serif"
        fontWeight="700"
        fontSize="32"
        fill="#007E44"
        letterSpacing="-0.03em"
      >
        sage
      </text>
      <circle cx="88" cy="22" r="5" fill="#00DC82" />
    </svg>
  );
}

export const partnerLogos = {
  Xero: XeroLogo,
  SmartSearch: SmartSearchLogo,
  AccountsIQ: AccountsIQLogo,
  Sage: SageLogo,
} as const;
