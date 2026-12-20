import type { ToggleGroupBaseProps, ToggleGroupItemBaseProps } from '@gv-tech/ui-core';
import * as ToggleGroupPrimitive from '@rn-primitives/toggle-group';
import * as React from 'react';

import { wrapTextChildren } from './lib/render-native';
import { cn } from './lib/utils';
import { Text, TextClassContext } from './text';
import { toggleVariants, type ToggleVariantProps } from './toggle';

const ToggleGroupContext = React.createContext<
  ToggleVariantProps & {
    type?: 'single' | 'multiple';
    value?: string | string[];
  }
>({
  size: 'default',
  variant: 'default',
});

export interface ToggleGroupProps
  extends
    Omit<React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>, 'value' | 'onValueChange' | 'type'>,
    ToggleGroupBaseProps {}

const ToggleGroup = React.forwardRef<React.ComponentRef<typeof ToggleGroupPrimitive.Root>, ToggleGroupProps>(
  ({ className, variant, size, children, type, value, onValueChange, ...props }, ref) => (
    <ToggleGroupPrimitive.Root
      ref={ref}
      {...({
        type,
        value,
        onValueChange,
      } as unknown as React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>)}
      className={cn('flex flex-row items-center justify-center gap-1', className)}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, type, value }}>{children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  ),
);

ToggleGroup.displayName = ToggleGroupPrimitive.Root?.displayName || 'ToggleGroup';

export interface ToggleGroupItemProps
  extends
    Omit<React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item>, 'children' | 'disabled'>,
    ToggleGroupItemBaseProps {}

const ToggleGroupItem = React.forwardRef<React.ComponentRef<typeof ToggleGroupPrimitive.Item>, ToggleGroupItemProps>(
  ({ className, children, variant, size, value, ...props }, ref) => {
    const context = React.useContext(ToggleGroupContext);
    const pressed =
      context.type === 'multiple'
        ? Array.isArray(context.value) && context.value.includes(value)
        : context.value === value;
    // The native primitive never sets data-state, so those variants never match.
    const state = pressed ? 'on' : 'off';

    return (
      <TextClassContext.Provider
        value={cn(
          'native:text-base text-foreground text-sm font-medium',
          props.disabled && 'web:cursor-not-allowed opacity-50',
          pressed && 'text-primary',
        )}
      >
        <ToggleGroupPrimitive.Item
          ref={ref}
          value={value}
          className={cn(
            toggleVariants({
              variant: context.variant || variant,
              size: context.size || size,
            }),
            pressed && 'bg-muted border-primary',
            className,
          )}
          {...props}
          dataSet={{ state }}
        >
          {wrapTextChildren(children, Text)}
        </ToggleGroupPrimitive.Item>
      </TextClassContext.Provider>
    );
  },
);

ToggleGroupItem.displayName = ToggleGroupPrimitive.Item?.displayName || 'ToggleGroupItem';

export { ToggleGroup, ToggleGroupItem };
