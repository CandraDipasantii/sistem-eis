import React from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import { cn } from "@/lib/utils";

// Root container
const HoverCard = HoverCardPrimitive.Root;

// Trigger untuk menampilkan HoverCard
const HoverCardTrigger = HoverCardPrimitive.Trigger;

// Konten HoverCard
const HoverCardContent = React.forwardRef(
  ({ className, align = "center", sideOffset = 4, showArrow = true, children, ...props }, ref) => (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none " +
            "data-[state=open]:animate-hover-card-in data-[state=closed]:animate-hover-card-out",
          className
        )}
        {...props}
      >
        {children}
        {showArrow && <HoverCardPrimitive.Arrow className="fill-popover" />}
      </HoverCardPrimitive.Content>
    </HoverCardPrimitive.Portal>
  )
);

HoverCardContent.displayName = "HoverCardContent";

export { HoverCard, HoverCardTrigger, HoverCardContent };
