import * as React from 'react';
import { Text, type TextProps } from 'react-native';

// Wraps raw strings or numbers in a React Native <Text> component.
// Prevents "Unexpected text node" errors in React Native environments.
// Element children pass through untouched, so callers keep full control
// (variant, className, nested spans) by rendering their own <Text>;
// only bare text receives the host component's default text styling.
// Fragments are recursed into because React.Children.map does not
// descend into them, and a fragment renders its children in place.
export function wrapTextChildren(
  children: React.ReactNode,
  TextComponent: React.ComponentType<TextProps> = Text,
  textProps: TextProps = {},
): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      return <TextComponent {...textProps}>{child}</TextComponent>;
    }
    if (React.isValidElement(child) && child.type === React.Fragment) {
      const fragment = child as React.ReactElement<{ children?: React.ReactNode }>;
      return React.cloneElement(fragment, {}, wrapTextChildren(fragment.props.children, TextComponent, textProps));
    }
    return child;
  });
}
