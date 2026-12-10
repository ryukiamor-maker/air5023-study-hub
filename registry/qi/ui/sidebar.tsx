import * as React from 'react';
import {
  Dialog as DialogPrimitive,
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@ui-sdk/react/dialog';
import { SidebarIcon } from '@/registry/qi/lib/icons';
import { cn } from '@/registry/qi/lib/cn';
import { useIsMobile } from '@/registry/qi/hooks/use-mobile';

const SIDEBAR_WIDTH = '15.5rem';
const SIDEBAR_WIDTH_MOBILE = '17.5rem';

interface SidebarContextValue {
  state: 'expanded' | 'collapsed';
  open: boolean;
  setOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  isMobile: boolean;
  openMobile: boolean;
  setOpenMobile: (value: boolean | ((prev: boolean) => boolean)) => void;
  toggleSidebar: () => void;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error('useSidebar must be used within a SidebarProvider.');
  return ctx;
}

export function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  className,
  style,
  children,
  ...props
}: React.ComponentPropsWithoutRef<'div'> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const open = openProp ?? internalOpen;

  const setOpen = React.useCallback(
    (value: boolean | ((prev: boolean) => boolean)) => {
      const next = typeof value === 'function' ? value(open) : value;
      if (onOpenChange) onOpenChange(next);
      else setInternalOpen(next);
    },
    [onOpenChange, open],
  );

  const toggleSidebar = React.useCallback(() => {
    if (isMobile) setOpenMobile((prev) => !prev);
    else setOpen((prev) => !prev);
  }, [isMobile, setOpen]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'b' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleSidebar]);

  const state: 'expanded' | 'collapsed' = open ? 'expanded' : 'collapsed';

  const value = React.useMemo(
    () => ({ state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar }),
    [state, open, setOpen, isMobile, openMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            '--sidebar-width': SIDEBAR_WIDTH,
            ...style,
          } as React.CSSProperties
        }
        className={cn('group/sidebar-wrapper flex min-h-svh w-full', className)}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

export function Sidebar({
  className,
  children,
  mobileTitle = 'Navigation',
  mobileDescription = 'QìωíQ Design System navigation sidebar.',
  ...props
}: React.ComponentPropsWithoutRef<'div'> & {
  mobileTitle?: string;
  mobileDescription?: string;
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (isMobile) {
    return (
      <DialogPrimitive open={openMobile} onOpenChange={(next) => setOpenMobile(next)}>
        <DialogBackdrop
          data-glass-skip=""
          className="fixed inset-0 z-40 bg-(--qi-scrim) transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"
        />
        <DialogContent
          data-slot="sidebar"
          data-mobile="true"
          data-glass-skip=""
          className="fixed inset-y-0 left-0 z-50 m-0 flex h-dvh w-(--sidebar-width) max-w-[85vw] flex-col border-0 bg-sidebar p-0 text-sidebar-foreground shade-4 outline-none transition-[transform,opacity] duration-(--qi-dur-fast) ease-(--qi-ease-sheet) data-[ending-style]:-translate-x-full data-[starting-style]:-translate-x-full motion-reduce:translate-x-0!"
          style={{ '--sidebar-width': SIDEBAR_WIDTH_MOBILE } as React.CSSProperties}
        >
          <DialogTitle className="sr-only">{mobileTitle}</DialogTitle>
          <DialogDescription className="sr-only">{mobileDescription}</DialogDescription>
          <div className="flex h-full w-full flex-col">{children}</div>
        </DialogContent>
      </DialogPrimitive>
    );
  }

  return (
    <div
      className="group peer hidden text-sidebar-foreground md:block"
      data-state={state}
      data-collapsible={state === 'collapsed' ? 'offcanvas' : ''}
      data-side="left"
      data-slot="sidebar"
    >
      <div
        data-slot="sidebar-gap"
        className="relative w-(--sidebar-width) bg-transparent transition-[width] duration-(--qi-dur-fast) ease-(--qi-ease-out) group-data-[collapsible=offcanvas]:w-0"
      />
      <div
        data-slot="sidebar-container"
        data-side="left"
        className={cn(
          'fixed inset-y-0 left-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,width] duration-(--qi-dur-fast) ease-(--qi-ease-out) group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] md:flex',
          className,
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="flex size-full flex-col bg-sidebar"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function SidebarTrigger({
  className,
  onClick,
  label = 'Toggle Sidebar',
  ...props
}: React.ComponentPropsWithoutRef<'button'> & { label?: string }) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      aria-label={label}
      className={cn(
        'inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none transition-[color,background-color,scale] duration-(--qi-dur-instant) hover:bg-foreground/6 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--qi-focus) active:scale-(--qi-press-scale)',
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      <SidebarIcon className="size-icon-sm" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </button>
  );
}

export function SidebarInset({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="sidebar-inset"
      className={cn('relative flex min-w-0 flex-1 flex-col bg-background', className)}
      {...props}
    />
  );
}

export function SidebarHeader({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn('flex flex-col gap-2 px-3 pt-9 pb-0', className)}
      {...props}
    />
  );
}

export function SidebarContent({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        'no-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-3 pt-3 pb-10',
        className,
      )}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn('flex flex-col gap-1 px-3 pb-4', className)}
      {...props}
    />
  );
}

export function SidebarGroup({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn('relative flex w-full min-w-0 flex-col p-0', className)}
      {...props}
    />
  );
}

export function SidebarGroupLabel({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        'flex h-4 shrink-0 items-center px-3 text-[12px] leading-4 font-normal tracking-normal text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}

export function SidebarGroupContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn('w-full text-sm', className)}
      {...props}
    />
  );
}

export function SidebarMenu({ className, ...props }: React.ComponentPropsWithoutRef<'ul'>) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn('mt-1.5 flex w-full min-w-0 flex-col gap-px', className)}
      {...props}
    />
  );
}

export function SidebarMenuItem({ className, ...props }: React.ComponentPropsWithoutRef<'li'>) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn('group/menu-item relative', className)}
      {...props}
    />
  );
}

export interface SidebarMenuButtonProps extends React.ComponentPropsWithoutRef<'button'> {
  isActive?: boolean;
  render?: React.ReactElement<{ className?: string }>;
}

export function SidebarMenuButton({
  className,
  isActive = false,
  render,
  children,
  ...props
}: SidebarMenuButtonProps) {
  const classes = cn(
    "peer/menu-button flex h-auto w-full items-center gap-2 overflow-hidden rounded-xl px-3 py-1.5 text-left text-body text-muted-foreground outline-none transition-colors duration-(--qi-dur-instant) hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--qi-focus) data-[active]:bg-foreground/8 data-[active]:font-medium data-[active]:text-foreground [&_svg]:size-4 [&_svg]:shrink-0",
    className,
  );

  if (render) {
    return React.cloneElement(render, {
      ...props,
      'data-slot': 'sidebar-menu-button',
      'data-sidebar': 'menu-button',
      'data-active': isActive ? '' : undefined,
      'aria-current': isActive ? 'page' : undefined,
      className: cn(classes, render.props.className),
    } as Record<string, unknown>, children);
  }

  return (
    <button
      type="button"
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-active={isActive ? '' : undefined}
      aria-current={isActive ? 'page' : undefined}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}
