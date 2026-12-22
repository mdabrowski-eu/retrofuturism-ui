import type { ComponentPropsWithoutRef, ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/class-names";
import { mnemonicTextClassName } from "../lib/menu-class-names";

export type MenuItemProps<Primitive extends ElementType> = ComponentPropsWithoutRef<Primitive> & {
  /** Key hint shown on the right, e.g. "Ctrl+S". Display only; bind the key yourself. */
  shortcut?: string;
};

export function MenuShortcut({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("ml-auto pl-4 text-[10px] tracking-widest opacity-60", className)} {...props} />;
}

export function MnemonicText({ children }: { children: ReactNode }) {
  return <span className={mnemonicTextClassName}>{children}</span>;
}

export const CHECKED_INDICATOR = "■";
