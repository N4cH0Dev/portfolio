import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "sm";

const baseClass =
  "inline-flex items-center justify-center gap-xs whitespace-nowrap rounded-control font-medium transition-[background-color,border-color,color,transform] duration-(--dur-micro) active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-55";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary:
    "border border-edge bg-paper text-ink hover:bg-paper-2 dark:bg-paper-2 dark:hover:bg-paper-3",
  ghost:
    "text-ink-2 underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-current",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-12 px-lg text-sm",
  sm: "min-h-11 px-md text-sm",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    baseClass,
    variantClasses[variant],
    variant === "ghost" ? "min-h-12 px-xs text-sm" : sizeClasses[size],
    className,
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  );
}
