import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./Button.css";

type Variant = "primary" | "navy" | "secondary" | "light" | "ghost-light";

type Props = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  external?: boolean;
  arrow?: boolean;
  icon?: React.ReactNode;
  size?: "md" | "lg" | "sm";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export default function Button({
  children, href, variant = "primary", external, arrow = true, icon, size = "md", className = "", type = "button", onClick, disabled, ...rest
}: Props) {
  const cls = `btn btn--${variant} btn--${size} ${className}`.trim();
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight className="btn__arrow" size={18} aria-hidden="true" />}
    </>
  );
  if (href) {
    if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a className={cls} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
          {inner}
        </a>
      );
    }
    return <Link className={cls} href={href} {...rest}>{inner}</Link>;
  }
  return <button className={cls} type={type} onClick={onClick} disabled={disabled} {...rest}>{inner}</button>;
}

export const PrimaryButton = (p: Omit<Props, "variant">) => <Button {...p} variant="primary" />;
export const SecondaryButton = (p: Omit<Props, "variant">) => <Button {...p} variant="secondary" />;

