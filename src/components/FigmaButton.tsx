import * as React from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "neutral" | "subtle" | "danger";
type ButtonSize = "medium" | "small";

export interface FigmaButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  label?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
}

const variantClassName: Record<ButtonVariant, string> = {
  primary: "figma-btn-variant-primary",
  neutral: "figma-btn-variant-neutral",
  subtle: "figma-btn-variant-subtle",
  danger: "figma-btn-variant-danger",
};

const sizeClassName: Record<ButtonSize, string> = {
  medium: "figma-btn-size-medium",
  small: "figma-btn-size-small",
};

export const FigmaButton = React.forwardRef<HTMLButtonElement, FigmaButtonProps>(
  (
    {
      label,
      icon,
      iconPosition = "left",
      variant = "primary",
      size = "medium",
      disabled = false,
      className,
      ...rest
    },
    ref,
  ) => {
    const hasIconOnly = !!icon && !label;

    const classes = [
      "figma-btn-root",
      variantClassName[variant],
      sizeClassName[size],
      hasIconOnly ? "figma-btn-icon-only" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        type={rest.type ?? "button"}
        className={classes}
        data-variant={variant}
        data-size={size}
        data-disabled={disabled ? "true" : "false"}
        disabled={disabled}
        {...rest}
      >
        {icon && iconPosition === "left" && (
          <span className="figma-btn-icon figma-btn-icon-left">{icon}</span>
        )}
        {label && <span className="figma-btn-label">{label}</span>}
        {icon && iconPosition === "right" && (
          <span className="figma-btn-icon figma-btn-icon-right">{icon}</span>
        )}
      </button>
    );
  },
);

FigmaButton.displayName = "FigmaButton";

