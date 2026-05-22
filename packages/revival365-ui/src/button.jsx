import Link from "next/link";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  light: "btn-light",
  onDark: "btn-on-dark"
};

export function Button({ as: Component = "button", children, className = "", variant = "primary", ...props }) {
  return (
    <Component className={`btn ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </Component>
  );
}

export function ButtonLink({ children, className = "", href, variant = "primary", ...props }) {
  return (
    <Button as={Link} className={className} href={href} variant={variant} {...props}>
      {children}
    </Button>
  );
}
