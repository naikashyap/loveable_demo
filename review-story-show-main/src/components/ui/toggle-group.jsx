// toggle-group.jsx

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
// Removed: import { type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils"; // Adjusted path
import { toggleVariants } from "./toggle"; // Assuming toggle.jsx is available

// Converted to simple JS context (no type generics)
const ToggleGroupContext = React.createContext({
  size: "default",
  variant: "default",
});

// Removed TypeScript type annotations
const ToggleGroup = React.forwardRef(
  ({ className, variant, size, children, ...props }, ref) => (
    <ToggleGroupPrimitive.Root ref={ref} className={cn("flex items-center justify-center gap-1", className)} {...props}>
      <ToggleGroupContext.Provider value={{ variant, size }}>{children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
);

ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;

// Removed TypeScript type annotations
const ToggleGroupItem = React.forwardRef(
  ({ className, children, variant, size, ...props }, ref) => {
    const context = React.useContext(ToggleGroupContext);

    return (
      <ToggleGroupPrimitive.Item
        ref={ref}
        className={cn(
          toggleVariants({
            variant: context.variant || variant,
            size: context.size || size,
          }),
          className,
        )}
        {...props}
      >
        {children}
      </ToggleGroupPrimitive.Item>
    );
  }
);

ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;

export { ToggleGroup, ToggleGroupItem };