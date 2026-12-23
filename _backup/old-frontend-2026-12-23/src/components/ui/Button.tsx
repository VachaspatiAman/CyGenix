import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  children: ReactNode;
};

export function Button({variant="primary",children,className="",...props}:ButtonProps){
  return <button {...props} className={`btn-${variant} ${className}`}>{children}</button>;
}
