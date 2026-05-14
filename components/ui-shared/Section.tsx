import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  container?: boolean;
  background?: "default" | "muted" | "accent";
}

export const Section = ({
  children,
  container = true,
  background = "default",
  className,
  ...props
}: SectionProps) => {
  const bgStyles = {
    default: "bg-background",
    muted: "bg-muted/30",
    accent: "bg-accent/10",
  };

  return (
    <section
      className={cn("py-16 md:py-24", bgStyles[background], className)}
      {...props}
    >
      {container ? (
        <div className="container mx-auto px-4">{children}</div>
      ) : (
        children
      )}
    </section>
  );
};
