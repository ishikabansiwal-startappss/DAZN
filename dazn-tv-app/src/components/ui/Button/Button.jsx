import "./Button.css";

const variants = {
  primary: "btn--primary",
  secondary: "btn--secondary",
  ghost: "btn--ghost",
  danger: "btn--danger",
};

const sizes = {
  sm: "btn--sm",
  md: "btn--md",
  lg: "btn--lg",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  onClick,
  type = "button",
  ariaLabel,
  className = "",
  ...props
}) => {
  const classes = [
    "btn",
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth ? "btn--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;