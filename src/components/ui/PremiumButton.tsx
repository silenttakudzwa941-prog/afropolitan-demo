import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "outline" | "ivory";

type SharedProps = {
  children: ReactNode;
  variant?: Variant;
  showArrow?: boolean;
  className?: string;
};

type LinkProps = SharedProps & {
  href: string;
};

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: never;
  };

type PremiumButtonProps = LinkProps | ButtonProps;

export function PremiumButton(props: PremiumButtonProps) {
  const {
    children,
    variant = "primary",
    showArrow = true,
    className = "",
  } = props;

  const classes = [
    "btn-premium",
    `btn-${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          size={17}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (typeof props.href === "string") {
    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  const {
    children: _children,
    variant: _variant,
    showArrow: _showArrow,
    className: _className,
    href: _href,
    type = "button",
    ...buttonProps
  } = props as ButtonProps;

  void _children;
  void _variant;
  void _showArrow;
  void _className;
  void _href;

  return (
    <button
      {...buttonProps}
      type={type}
      className={classes}
    >
      {content}
    </button>
  );
}