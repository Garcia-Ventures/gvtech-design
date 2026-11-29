import type { ToggleBaseProps } from '@gv-tech/ui-core';
import * as TogglePrimitive from '@rn-primitives/toggle';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from './lib/utils';
import { TextClassContext } from './text';

// Kept in this file so NativeWind scans the utilities. The ui-core copy is not in an app's @source.
const toggleVariants = cva(
  'hover:bg-muted hover:text-muted-foreground focus-visible:ring-ring data-[state=on]:bg-accent data-[state=on]:text-accent-foreground inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border-input hover:bg-accent hover:text-accent-foreground border bg-transparent shadow-sm',
      },
      size: {
        default: 'h-9 min-w-9 px-2',
        sm: 'h-8 min-w-8 px-1.5',
        lg: 'h-10 min-w-10 px-2.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

type ToggleVariantProps = VariantProps<typeof toggleVariants>;

export interface ToggleProps
  extends
    Omit<React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root>, 'pressed' | 'onPressedChange' | 'children'>,
    ToggleBaseProps {}

const Toggle = React.forwardRef<React.ComponentRef<typeof TogglePrimitive.Root>, ToggleProps>(
  ({ className, variant, size, ...props }, ref) => {
    const pressed = props.pressed || false;
    // The native primitive never sets data-state, so those variants never match.
    const state = pressed ? 'on' : 'off';
    return (
      <TextClassContext.Provider
        value={cn(
          'native:text-base text-foreground text-sm font-medium',
          pressed && 'text-accent-foreground',
          className,
        )}
      >
        <TogglePrimitive.Root
          ref={ref}
          className={cn(toggleVariants({ variant, size }), pressed && 'bg-accent', className)}
          {...props}
          pressed={pressed}
          onPressedChange={props.onPressedChange || (() => {})}
          dataSet={{ state }}
        />
      </TextClassContext.Provider>
    );
  },
);

Toggle.displayName = TogglePrimitive.Root?.displayName || 'Toggle';

export { Toggle, toggleVariants };
export type { ToggleVariantProps };
