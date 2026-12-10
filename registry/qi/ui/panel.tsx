import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/registry/qi/lib/cn';

const panelVariants = cva('group/panel flex flex-col text-foreground', {
  variants: {
    material: {
      solid: 'bg-(--qi-panel)',
      raised: 'bg-(--qi-raised)',
      muted: 'bg-muted',
      'frost-thin': 'frost-thin',
      frost: 'frost',
      'frost-thick': 'frost-thick',
      tint: 'frost-tint',
    },
    elevation: {
      '0': 'shade-0',
      '1': 'shade-1',
      '2': 'shade-2',
      '3': 'shade-3',
      '4': 'shade-4',
      '5': 'shade-5',
    },
    size: {
      sm: 'gap-2 rounded-xl p-2',
      default: 'gap-3 rounded-2xl p-3',
      lg: 'gap-4 rounded-3xl p-4',
    },
  },
  defaultVariants: {
    material: 'solid',
    elevation: '2',
    size: 'default',
  },
});

const frostedMaterials = new Set(['frost-thin', 'frost', 'frost-thick', 'tint']);

export interface PanelProps
  extends React.ComponentPropsWithoutRef<'div'>,
    VariantProps<typeof panelVariants> {}

/** Plain architectural container panel — holds Liquid Glass controls without competing with them. */
export function Panel({
  className,
  material = 'solid',
  elevation = '2',
  size = 'default',
  style,
  ...props
}: PanelProps) {
  const isFrosted = material ? frostedMaterials.has(material) : false;
  const shadowStyle =
    isFrosted && elevation && elevation !== '0'
      ? {
          boxShadow: `var(--qi-highlight), var(--qi-edge), var(--qi-shade-${elevation})`,
          ...style,
        }
      : style;

  return (
    <div
      data-slot="panel"
      data-material={material ?? 'solid'}
      data-elevation={elevation ?? '2'}
      data-size={size ?? 'default'}
      style={shadowStyle}
      className={cn(panelVariants({ material, elevation, size }), className)}
      {...props}
    />
  );
}

export function PanelHeader({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="panel-header"
      className={cn('grid auto-rows-min grid-cols-[1fr_auto] items-start gap-0.5 px-2 pt-1', className)}
      {...props}
    />
  );
}

export function PanelTitle({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="panel-title"
      className={cn(
        'text-(length:--qi-type-title-size) leading-(--qi-type-title-leading) font-semibold tracking-(--qi-type-title-tracking)',
        className,
      )}
      {...props}
    />
  );
}

export function PanelDescription({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="panel-description"
      className={cn('col-start-1 text-body text-muted-foreground', className)}
      {...props}
    />
  );
}

export function PanelAction({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="panel-action"
      className={cn('col-start-2 row-span-2 row-start-1 self-start', className)}
      {...props}
    />
  );
}

export function PanelContent({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return <div data-slot="panel-content" className={cn('px-2', className)} {...props} />;
}

export function PanelFooter({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="panel-footer"
      className={cn('flex items-center gap-2 px-2 pb-1', className)}
      {...props}
    />
  );
}

export function PanelGroup({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      role="group"
      data-slot="panel-group"
      className={cn('flex flex-col gap-0.5', className)}
      {...props}
    />
  );
}

export function PanelLabel({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="panel-label"
      className={cn('px-3 pt-1.5 pb-1 text-small text-muted-foreground', className)}
      {...props}
    />
  );
}

export function PanelSeparator({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      role="separator"
      data-slot="panel-separator"
      className={cn('mx-2 h-px bg-border', className)}
      {...props}
    />
  );
}

export interface PanelItemProps extends React.ComponentPropsWithoutRef<'button'> {
  active?: boolean;
  asChild?: boolean;
}

export function PanelItem({
  className,
  active = false,
  asChild = false,
  children,
  ...props
}: PanelItemProps) {
  const classes = cn(
    "flex min-h-10 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-body text-foreground outline-none transition-colors duration-(--qi-dur-instant) hover:bg-foreground/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--qi-focus) aria-[current=page]:bg-foreground/8 aria-[current=page]:font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon",
    className,
  );
  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      ...props,
      'data-slot': 'panel-item',
      'data-active': active ? '' : undefined,
      'aria-current': active ? 'page' : undefined,
      className: cn(classes, children.props.className),
    } as Record<string, unknown>);
  }
  return (
    <button
      type="button"
      data-slot="panel-item"
      data-active={active ? '' : undefined}
      aria-current={active ? 'page' : undefined}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}
