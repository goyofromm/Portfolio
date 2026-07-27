import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}

interface ButtonAsButton extends ButtonBaseProps {
  as?: "button";
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}

interface ButtonAsLink extends ButtonBaseProps {
  as: "a";
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
  ariaLabel?: string;
  external?: boolean;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-hover border border-transparent shadow-sm",
  secondary:
    "bg-transparent text-text-primary border border-border-strong hover:border-accent hover:text-accent",
  ghost: "bg-transparent text-text-secondary hover:text-accent border border-transparent",
};

const baseStyles =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

export function Button(props: ButtonProps) {
  const { variant = "primary", children, className, ariaLabel } = props;
  const styles = cn(baseStyles, variants[variant], className);

  if (props.as === "a") {
    const external = props.external ?? props.href.startsWith("http");

    return (
      <a
        href={props.href}
        className={styles}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={styles}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
