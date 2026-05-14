import { cn } from "@/lib/utils";
import React from "react";

interface TypographyProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export const H1 = ({ children, className, ...props }: TypographyProps) => (
  <h1
    className={cn(
      "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl font-serif",
      className
    )}
    {...props}
  >
    {children}
  </h1>
);

export const H2 = ({ children, className, ...props }: TypographyProps) => (
  <h2
    className={cn(
      "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0 font-serif mb-4",
      className
    )}
    {...props}
  >
    {children}
  </h2>
);

export const H3 = ({ children, className, ...props }: TypographyProps) => (
  <h3
    className={cn(
      "scroll-m-20 text-2xl font-semibold tracking-tight font-serif",
      className
    )}
    {...props}
  >
    {children}
  </h3>
);

export const Lead = ({ children, className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p
    className={cn("text-xl text-muted-foreground", className)}
    {...props}
  >
    {children}
  </p>
);

export const Large = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("text-lg font-semibold", className)} {...props}>
    {children}
  </div>
);

export const Small = ({ children, className, ...props }: React.HTMLAttributes<HTMLElement>) => (
  <small className={cn("text-sm font-medium leading-none", className)} {...props}>
    {children}
  </small>
);

export const Muted = ({ children, className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-sm text-muted-foreground", className)} {...props}>
    {children}
  </p>
);
