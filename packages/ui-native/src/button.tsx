import type { ButtonBaseProps } from '@gv-tech/ui-core';
import { cva } from 'class-variance-authority';
import * as React from 'react';
import type { AccessibilityState, Insets, View } from 'react-native';
import { Pressable, Text } from 'react-native';

import { wrapTextChildren } from './lib/render-native';
import { hitSlopBelow44 } from './lib/touch-target';
import { cn } from './lib/utils';

/** Visual box for `xs` and `icon-xs` (`h-7` / `w-7`). The press area grows around it. */
const COMPACT_BUTTON_PX = 28;

function compactButtonHitSlop(size: ButtonProps['size']): Insets | undefined {
  if (size === 'xs' || size === 'icon-xs') {
    return hitSlopBelow44(COMPACT_BUTTON_PX);
  }
  return undefined;
}

const buttonVariants = cva(
  'flex-row items-center justify-center gap-2 rounded-md transition-colors active:opacity-80',
  {
    variants: {
      variant: {
        default: 'bg-primary shadow-sm',
        destructive: 'bg-destructive shadow-sm',
        outline: 'border-input border bg-transparent shadow-sm',
        secondary: 'bg-secondary shadow-sm',
        ghost: 'bg-transparent',
        link: 'bg-transparent',
      },
      size: {
        default: 'h-10 px-4 py-2',
        xs: 'h-7 px-2',
        sm: 'h-9 px-3',
        lg: 'h-12 px-8',
        icon: 'h-10 w-10',
        'icon-xs': 'h-7 w-7',
        'icon-sm': 'h-9 w-9',
        'icon-lg': 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

const buttonTextVariants = cva('text-sm font-medium', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      destructive: 'text-destructive-foreground',
      outline: 'text-foreground',
      secondary: 'text-secondary-foreground',
      ghost: 'text-foreground',
      link: 'text-primary underline',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface ButtonProps extends ButtonBaseProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link' | null;
  size?: 'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg' | null;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityState?: AccessibilityState;
  hitSlop?: Insets;
}

const Button = React.forwardRef<View, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      onPress,
      children,
      disabled,
      accessibilityLabel,
      accessibilityState,
      hitSlop,
      ...props
    },
    ref,
  ) => {
    return (
      <Pressable
        ref={ref}
        onPress={disabled ? undefined : onPress}
        disabled={disabled}
        hitSlop={hitSlop ?? compactButtonHitSlop(size)}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{
          ...accessibilityState,
          ...(disabled ? { disabled: true } : {}),
        }}
        aria-busy={accessibilityState?.busy ? true : undefined}
        className={cn(buttonVariants({ variant, size, className }), disabled && 'opacity-50')}
        {...props}
      >
        {wrapTextChildren(children, Text, {
          className: cn(buttonTextVariants({ variant })),
        })}
      </Pressable>
    );
  },
);

Button.displayName = 'Button';

export { Button, buttonTextVariants, buttonVariants };
