import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "light" | "tertiary" | "ghost";
type ButtonSize = "md" | "sm";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  rounded?: boolean;
  className?: string;
  external?: boolean;
  arrow?: boolean;
  ariaLabel?: string;
};

function getButtonClass(variant: ButtonVariant, size: ButtonSize, rounded: boolean, extra = "") {
  let base = "button-primary w-inline-block";
  if (variant === "secondary") base = "button-secondary w-inline-block";
  if (variant === "light") base = "button-white w-inline-block";
  if (variant === "tertiary") base = "button-tertiary w-inline-block";
  if (variant === "ghost") base = "button-without-bg w-inline-block";

  const mods: string[] = [];
  if (variant === "primary" && rounded) mods.push("w-variant-f15877e3-7f4d-b64c-d764-29a7839a6840");
  else if (variant === "primary" && size === "sm") mods.push("w-variant-94730a8c-82ac-6f9d-2832-30b8fd8270a6");
  if ((variant === "secondary" || variant === "tertiary") && rounded) {
    mods.push("w-variant-0f5dead8-66d1-aba5-0495-13a341bb51c8");
  }
  if (variant === "light" && size === "sm") {
    mods.push("w-variant-48720dcc-676c-e39d-a494-ab4ef6b845d6");
  }

  return [base, ...mods, extra].filter(Boolean).join(" ");
}

function ArrowIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 10 10" fill="none" className={className} aria-hidden="true">
      <path
        d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  rounded = false,
  className = "",
  external = false,
  arrow = true,
  ariaLabel,
}: ButtonProps) {
  const classes = getButtonClass(variant, size, rounded, className);

  const content = (
    <div className="button-content">
      <div className="button-text-wrap">
        <div className="button-text">{children}</div>
        <div className="button-text" aria-hidden="true">
          {children}
        </div>
      </div>
      {arrow ? (
        <div className="button-icon-wrap">
          <ArrowIcon className="button-icon" />
          <ArrowIcon className="button-icon _02" />
        </div>
      ) : null}
    </div>
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer" aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
