import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { cn } from "../lib/class-names";
import {
  menuIndicatorClassName,
  menuItemClassName,
  menuLabelClassName,
  menuSeparatorClassName,
  menuSurfaceClassName,
} from "../lib/menu-class-names";
import { CHECKED_INDICATOR, MenuShortcut, MnemonicText, type MenuItemProps } from "./menu-parts";

export const ContextMenu = ContextMenuPrimitive.Root;
export const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
export const ContextMenuGroup = ContextMenuPrimitive.Group;

export const ContextMenuContent = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Content>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>
>(function ContextMenuContent({ className, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content ref={ref} className={cn(menuSurfaceClassName, "min-w-48 p-1", className)} {...props} />
    </ContextMenuPrimitive.Portal>
  );
});

export const ContextMenuItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Item>,
  MenuItemProps<typeof ContextMenuPrimitive.Item>
>(function ContextMenuItem({ className, children, shortcut, ...props }, ref) {
  return (
    <ContextMenuPrimitive.Item ref={ref} className={cn(menuItemClassName, className)} {...props}>
      <MnemonicText>{children}</MnemonicText>
      {shortcut && <MenuShortcut>{shortcut}</MenuShortcut>}
    </ContextMenuPrimitive.Item>
  );
});

export const ContextMenuCheckboxItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.CheckboxItem>,
  MenuItemProps<typeof ContextMenuPrimitive.CheckboxItem>
>(function ContextMenuCheckboxItem({ className, children, shortcut, ...props }, ref) {
  return (
    <ContextMenuPrimitive.CheckboxItem ref={ref} className={cn(menuItemClassName, className)} {...props}>
      <ContextMenuPrimitive.ItemIndicator className={menuIndicatorClassName} aria-hidden="true">
        {CHECKED_INDICATOR}
      </ContextMenuPrimitive.ItemIndicator>
      <MnemonicText>{children}</MnemonicText>
      {shortcut && <MenuShortcut>{shortcut}</MenuShortcut>}
    </ContextMenuPrimitive.CheckboxItem>
  );
});

export const ContextMenuLabel = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Label>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label>
>(function ContextMenuLabel({ className, ...props }, ref) {
  return <ContextMenuPrimitive.Label ref={ref} className={cn(menuLabelClassName, className)} {...props} />;
});

export const ContextMenuSeparator = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>
>(function ContextMenuSeparator({ className, ...props }, ref) {
  return <ContextMenuPrimitive.Separator ref={ref} className={cn(menuSeparatorClassName, className)} {...props} />;
});
