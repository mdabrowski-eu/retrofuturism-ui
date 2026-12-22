import { forwardRef, type InputHTMLAttributes } from "react";
import { cn, fieldClassName } from "../lib/class-names";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, type = "text", ...props },
  ref,
) {
  return <input ref={ref} type={type} className={cn(fieldClassName, "h-9", className)} {...props} />;
});
