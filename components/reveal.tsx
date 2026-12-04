import type { CSSProperties } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Direction the content travels in from. */
  from?: "bottom" | "left" | "right";
  delay?: number;
  duration?: number;
  as?: "div" | "section" | "article" | "li";
};

/**
 * Server-render the content. The site observer applies the entrance animation
 * when the section approaches the viewport.
 */
export function Reveal({
  children,
  className,
  from = "bottom",
  delay = 0,
  duration = 0.6,
  as = "div",
}: RevealProps) {
  const Component = as;
  const timing = {
    "--gp-reveal-delay": `${delay}s`,
    "--gp-reveal-duration": `${duration}s`,
  } as CSSProperties;

  return (
    <Component data-gp-reveal={from} className={className} style={timing}>
      {children}
    </Component>
  );
}
