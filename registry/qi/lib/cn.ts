import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': ['text-body', 'text-small', 'text-reading'],
      shadow: ['shade-0', 'shade-1', 'shade-2', 'shade-3', 'shade-4', 'shade-5'],
      'backdrop-blur': ['frost-thin', 'frost', 'frost-thick', 'frost-tint'],
      size: ['size-icon-xs', 'size-icon-sm', 'size-icon', 'size-icon-lg', 'size-icon-xl'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
