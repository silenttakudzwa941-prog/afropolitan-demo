import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  narrow?: boolean;
  className?: string;
};

export function Container({
  children,
  narrow = false,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={[
        narrow ? "narrow-container" : "site-container",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}