import * as React from 'react';
import { cn } from '@/registry/qi/lib/cn';

export function Input({
  className,
  type = 'text',
  ...props
}: React.ComponentPropsWithoutRef<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex min-h-(--qi-height-md) w-full min-w-0 rounded-xl border border-(--qi-control-border) bg-background px-3.5 text-(length:--qi-input-size) leading-(--qi-input-leading) text-foreground placeholder:text-muted-foreground outline-none transition-[border-color,box-shadow] duration-(--qi-dur-instant) focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--qi-focus) disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-(--qi-danger)/30',
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.ComponentPropsWithRef<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-24 w-full min-w-0 rounded-xl border border-(--qi-control-border) bg-background px-3.5 py-2.5 text-(length:--qi-input-size) leading-(--qi-input-leading) text-foreground placeholder:text-muted-foreground outline-none transition-[border-color,box-shadow] duration-(--qi-dur-instant) focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--qi-focus) disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-(--qi-danger)/30',
        className,
      )}
      {...props}
    />
  );
}

export function Field({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div data-slot="field" className={cn('flex flex-col gap-1.5', className)} {...props} />
  );
}

export function FieldLabel({ className, ...props }: React.ComponentPropsWithoutRef<'label'>) {
  return (
    <label
      data-slot="field-label"
      className={cn('text-sm font-medium text-foreground select-none', className)}
      {...props}
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'p'>) {
  return (
    <p
      data-slot="field-description"
      className={cn('text-small text-muted-foreground', className)}
      {...props}
    />
  );
}

export function FieldError({ className, ...props }: React.ComponentPropsWithoutRef<'p'>) {
  return (
    <p
      data-slot="field-error"
      role="alert"
      className={cn('text-small font-medium text-(--qi-danger)', className)}
      {...props}
    />
  );
}
