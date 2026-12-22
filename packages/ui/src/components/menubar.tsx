import { Menubar as MenubarPrimitive } from "radix-ui";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { cn, focusRingClassName } from "../lib/class-names";
import {
  menuIndicatorClassName,
  menuItemClassName,
  menuLabelClassName,
  menuSeparatorClassName,
  menuSurfaceClassName,
  mnemonicTextClassName,
} from "../lib/menu-class-names";
import { CHECKED_INDICATOR, MenuShortcut, MnemonicText, type MenuItemProps } from "./menu-parts";

export const MenubarMenu: typeof MenubarPrimitive.Menu = MenubarPrimitive.Menu;
export const MenubarGroup: typeof MenubarPrimitive.Group = MenubarPrimitive.Group;

export const Menubar = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Root>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Root>
>(function Menubar({ className, ...props }, ref) {
  return (
    <MenubarPrimitive.Root
      ref={ref}
      className={cn("flex h-9 items-center gap-0.5 border border-crt-dim bg-crt-surface px-1 font-crt text-crt-primary", className)}
      {...props}
    />
  );
});

export const MenubarTrigger = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Trigger>
>(function MenubarTrigger({ className, children, ...props }, ref) {
  return (
    <MenubarPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex cursor-pointer select-none items-center px-3 py-1 text-xs uppercase tracking-widest outline-hidden",
        "data-highlighted:bg-crt-primary/15 data-[state=open]:bg-crt-primary data-[state=open]:text-crt-background",
        focusRingClassName,
        className,
      )}
      {...props}
    >
      <span className={mnemonicTextClassName}>{children}</span>
    </MenubarPrimitive.Trigger>
  );
});

export const MenubarContent = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Content>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Content>
>(function MenubarContent({ className, align = "start", sideOffset = 4, ...props }, ref) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(menuSurfaceClassName, "min-w-48 p-1", className)}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
});

export const MenubarItem = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Item>,
  MenuItemProps<typeof MenubarPrimitive.Item>
>(function MenubarItem({ className, children, shortcut, ...props }, ref) {
  return (
    <MenubarPrimitive.Item ref={ref} className={cn(menuItemClassName, className)} {...props}>
      <MnemonicText>{children}</MnemonicText>
      {shortcut && <MenuShortcut>{shortcut}</MenuShortcut>}
    </MenubarPrimitive.Item>
  );
});

export const MenubarCheckboxItem = forwardRef<
  ComponentRef<typeof MenubarPrimitive.CheckboxItem>,
  MenuItemProps<typeof MenubarPrimitive.CheckboxItem>
>(function MenubarCheckboxItem({ className, children, shortcut, ...props }, ref) {
  return (
    <MenubarPrimitive.CheckboxItem ref={ref} className={cn(menuItemClassName, className)} {...props}>
      <MenubarPrimitive.ItemIndicator className={menuIndicatorClassName} aria-hidden="true">
        {CHECKED_INDICATOR}
      </MenubarPrimitive.ItemIndicator>
      <MnemonicText>{children}</MnemonicText>
      {shortcut && <MenuShortcut>{shortcut}</MenuShortcut>}
    </MenubarPrimitive.CheckboxItem>
  );
});

export const MenubarLabel = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Label>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Label>
>(function MenubarLabel({ className, ...props }, ref) {
  return <MenubarPrimitive.Label ref={ref} className={cn(menuLabelClassName, className)} {...props} />;
});

export const MenubarSeparator = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Separator>
>(function MenubarSeparator({ className, ...props }, ref) {
  return <MenubarPrimitive.Separator ref={ref} className={cn(menuSeparatorClassName, className)} {...props} />;
});
