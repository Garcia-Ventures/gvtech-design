import type { DialogBaseProps, DialogContentBaseProps } from '@gv-tech/ui-core';
import * as DialogPrimitive from '@rn-primitives/dialog';
import { X } from 'lucide-react-native';
import * as React from 'react';
import { Platform, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { useTheme } from './hooks/use-theme';
import { wrapTextChildren } from './lib/render-native';
import { hitSlopBelow44 } from './lib/touch-target';
import { cn } from './lib/utils';

const Dialog = DialogPrimitive.Root;

export interface DialogProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>, DialogBaseProps {}

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, DialogContentBaseProps {
  portalHost?: string;
  overlayClassName?: string;
  overlayStyle?: ViewStyle;
}

const DialogTrigger = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>
>(({ children, ...props }, ref) => (
  <DialogPrimitive.Trigger ref={ref} {...props}>
    {props.asChild ? children : wrapTextChildren(children as React.ReactNode)}
  </DialogPrimitive.Trigger>
));
DialogTrigger.displayName = DialogPrimitive.Trigger?.displayName || 'DialogTrigger';

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Close>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close>
>(({ children, ...props }, ref) => (
  <DialogPrimitive.Close ref={ref} {...props}>
    {props.asChild ? children : wrapTextChildren(children as React.ReactNode)}
  </DialogPrimitive.Close>
));
DialogClose.displayName = DialogPrimitive.Close?.displayName || 'DialogClose';

export type DialogOverlayProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>;
export type DialogOverlayRef = React.ComponentRef<typeof DialogPrimitive.Overlay>;

const DialogOverlay: React.ForwardRefExoticComponent<DialogOverlayProps & React.RefAttributes<DialogOverlayRef>> =
  React.forwardRef<DialogOverlayRef, DialogOverlayProps>(({ className, style, ...props }, ref) => {
    return (
      <DialogPrimitive.Overlay
        style={[
          {
            position: Platform.OS === 'web' ? 'fixed' : 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            zIndex: 50,
          } as unknown as ViewStyle,
          style as StyleProp<ViewStyle>,
        ]}
        asChild
        ref={ref}
        {...props}
      >
        <Animated.View
          entering={FadeIn.duration(150)}
          exiting={FadeOut.duration(150)}
          className={cn('flex items-center justify-center bg-black/60 p-2 backdrop-blur-md', className)}
        />
      </DialogPrimitive.Overlay>
    );
  });
DialogOverlay.displayName = DialogPrimitive.Overlay?.displayName || 'DialogOverlay';

const CLOSE_ICON_SIZE = 18;

export type DialogContentRef = React.ComponentRef<typeof DialogPrimitive.Content>;
const DialogContent: React.ForwardRefExoticComponent<DialogContentProps & React.RefAttributes<DialogContentRef>> =
  React.forwardRef<DialogContentRef, DialogContentProps>(
    ({ className, children, portalHost, overlayClassName, overlayStyle, ...props }, ref) => {
      const { tokens } = useTheme();
      return (
        <DialogPortal hostName={portalHost}>
          <DialogOverlay className={overlayClassName} style={overlayStyle} />
          {/* Centering wrapper that is full screen */}
          <View
            pointerEvents="box-none"
            className={cn(
              'absolute inset-0 z-50 flex items-center justify-center p-4',
              Platform.OS === 'web' && 'fixed',
            )}
          >
            <DialogPrimitive.Content ref={ref} asChild {...props}>
              <Animated.View
                entering={FadeIn.duration(150)}
                exiting={FadeOut.duration(150)}
                className={cn(
                  'border-border bg-background w-full max-w-lg gap-4 rounded-xl border p-6 shadow-lg sm:rounded-lg',
                  className,
                )}
              >
                {children}
                <DialogPrimitive.Close
                  accessibilityLabel="Close"
                  hitSlop={hitSlopBelow44(CLOSE_ICON_SIZE)}
                  className={
                    'ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:pointer-events-none'
                  }
                >
                  <X size={CLOSE_ICON_SIZE} color={tokens.foreground} />
                </DialogPrimitive.Close>
              </Animated.View>
            </DialogPrimitive.Content>
          </View>
        </DialogPortal>
      );
    },
  );
DialogContent.displayName = DialogPrimitive.Content?.displayName || 'DialogContent';

const DialogHeader = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof View>) => (
  <View className={cn('flex flex-col gap-1.5 text-center sm:text-left', className)} {...props} />
);
DialogHeader.displayName = 'DialogHeader';

const DialogFooter = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof View>) => (
  <View className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)} {...props} />
);
DialogFooter.displayName = 'DialogFooter';

export type DialogTitleRef = React.ComponentRef<typeof DialogPrimitive.Title>;
export type DialogTitleProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>;
const DialogTitle: React.ForwardRefExoticComponent<DialogTitleProps & React.RefAttributes<DialogTitleRef>> =
  React.forwardRef<DialogTitleRef, DialogTitleProps>(({ className, ...props }, ref) => (
    <DialogPrimitive.Title
      ref={ref}
      className={cn('native:text-xl text-foreground text-lg leading-none font-semibold tracking-tight', className)}
      {...props}
    />
  ));
DialogTitle.displayName = DialogPrimitive.Title?.displayName || 'DialogTitle';

export type DialogDescriptionRef = React.ComponentRef<typeof DialogPrimitive.Description>;
export type DialogDescriptionProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>;
const DialogDescription: React.ForwardRefExoticComponent<
  DialogDescriptionProps & React.RefAttributes<DialogDescriptionRef>
> = React.forwardRef<DialogDescriptionRef, DialogDescriptionProps>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('native:text-base text-muted-foreground text-sm', className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description?.displayName || 'DialogDescription';

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
