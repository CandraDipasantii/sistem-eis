import React, { createContext, useContext, useState, useCallback, useMemo, useEffect, forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { PanelLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

// ======================
// Sidebar Context
// ======================
const SIDEBAR_COOKIE_NAME = "sidebar";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

const SidebarContext = createContext(null);

function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used within SidebarProvider");
  return context;
}

// ======================
// Sidebar Provider
// ======================
export const SidebarProvider = forwardRef(({ defaultOpen = true, children, className, ...props }, ref) => {
  const [open, setOpen] = useState(defaultOpen);
  const [openMobile, setOpenMobile] = useState(false);
  const isMobile = window.innerWidth < 768;

  const toggleSidebar = useCallback(() => {
    if (isMobile) {
      setOpenMobile((prev) => !prev);
    } else {
      setOpen((prev) => {
        document.cookie = `${SIDEBAR_COOKIE_NAME}=${!prev}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
        return !prev;
      });
    }
  }, [isMobile]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === SIDEBAR_KEYBOARD_SHORTCUT) {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  const state = open ? "expanded" : "collapsed";

  const value = useMemo(
    () => ({ open, setOpen, openMobile, setOpenMobile, toggleSidebar, state, isMobile }),
    [open, setOpen, openMobile, setOpenMobile, toggleSidebar, state, isMobile]
  );

  return (
    <SidebarContext.Provider value={value}>
      <TooltipProvider delayDuration={0}>
        <div ref={ref} className={cn("group/sidebar-wrapper flex min-h-screen w-full", className)} {...props}>
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
});

// ======================
// Sidebar Component
// ======================
export const Sidebar = forwardRef(
  ({ side = "left", variant = "sidebar", collapsible = "offcanvas", children, className, ...props }, ref) => {
    const { open, state, isMobile, openMobile, setOpenMobile } = useSidebar();

    // Mobile sidebar
    if (isMobile) {
      return (
        <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
          <SheetContent side={side} className="w-64 bg-sidebar p-0 text-sidebar-foreground">
            <div className="flex flex-col h-full w-full">{children}</div>
          </SheetContent>
        </Sheet>
      );
    }

    // Desktop sidebar
    if (collapsible === "none") {
      return (
        <div ref={ref} className={cn("flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground", className)} {...props}>
          {children}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className="group peer hidden md:flex flex-col text-sidebar-foreground"
        data-state={state}
        data-collapsible={state === "collapsed" ? collapsible : ""}
        data-variant={variant}
        data-side={side}
      >
        <div className={cn("fixed inset-y-0 z-10 h-full w-64 transition-all", side === "left" ? "left-0" : "right-0")}>
          <div data-sidebar="sidebar" className="flex flex-col h-full w-full bg-sidebar">
            {children}
          </div>
        </div>
      </div>
    );
  }
);

// ======================
// Sidebar Trigger
// ======================
export const SidebarTrigger = forwardRef(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      className={cn("h-7 w-7", className)}
      onClick={(e) => {
        onClick?.(e);
        toggleSidebar();
      }}
      {...props}
    >
      <PanelLeft />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
});

// ======================
// Sidebar Sections
// ======================
export const SidebarContent = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} data-sidebar="content" className={cn("flex-1 flex-col gap-2 overflow-auto", className)} {...props} />
));

export const SidebarHeader = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} data-sidebar="header" className={cn("flex flex-col gap-2 p-2", className)} {...props} />
));

export const SidebarFooter = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} data-sidebar="footer" className={cn("flex flex-col gap-2 p-2", className)} {...props} />
));

export const SidebarInput = forwardRef(({ className, ...props }, ref) => (
  <Input
    ref={ref}
    data-sidebar="input"
    className={cn("h-8 w-full shadow-none focus-visible:ring-2", className)}
    {...props}
  />
));

export const SidebarSeparator = forwardRef(({ className, ...props }, ref) => (
  <Separator ref={ref} data-sidebar="separator" className={cn("mx-2 w-auto bg-sidebar-border", className)} {...props} />
));

export const SidebarGroup = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} data-sidebar="group" className={cn("flex flex-col p-2", className)} {...props} />
));

export const SidebarGroupLabel = forwardRef(({ asChild = false, className, children, ...props }, ref) => {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      ref={ref}
      data-sidebar="group-label"
      className={cn("text-xs font-medium text-sidebar-foreground/70 px-2", className)}
      {...props}
    >
      {children}
    </Comp>
  );
});

// ======================
// Sidebar Menu
// ======================
export const SidebarMenu = forwardRef(({ className, ...props }, ref) => (
  <ul ref={ref} data-sidebar="menu" className={cn("flex flex-col gap-1", className)} {...props} />
));

export const SidebarMenuItem = forwardRef(({ className, ...props }, ref) => (
  <li ref={ref} data-sidebar="menu-item" className={cn("relative", className)} {...props} />
));

export const SidebarMenuButton = forwardRef(({ asChild = false, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} data-sidebar="menu-button" className={cn("flex w-full items-center gap-2 px-2 py-1 text-left rounded-md", className)} {...props} />;
});

export const SidebarMenuAction = forwardRef(({ asChild = false, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} data-sidebar="menu-action" className={cn("absolute right-1 top-1.5 flex items-center justify-center p-0 text-sidebar-foreground", className)} {...props} />;
});

export const SidebarMenuBadge = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} data-sidebar="menu-badge" className={cn("absolute right-1 flex h-5 items-center justify-center text-xs font-medium text-sidebar-foreground", className)} {...props} />
));

export const SidebarMenuSkeleton = forwardRef(({ className, showIcon = false, ...props }, ref) => {
  const width = `${Math.floor(Math.random() * 40) + 50}%`;
  return (
    <div ref={ref} data-sidebar="menu-skeleton" className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)} {...props}>
      {showIcon && <Skeleton className="w-4 h-4 rounded-md" />}
      <Skeleton className="h-4" style={{ width }} />
    </div>
  );
});
