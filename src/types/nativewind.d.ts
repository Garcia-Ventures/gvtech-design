/// <reference types="nativewind/types" />

import 'react-native';

declare module 'react-native' {
  interface ViewProps {
    className?: string;
    /**
     * NativeWind reads this for selectors such as `data-[state=on]`.
     */
    dataSet?: Record<string, string | number | boolean | null | undefined>;
  }
  interface TextProps {
    className?: string;
  }
  interface PressableProps {
    className?: string;
    dataSet?: Record<string, string | number | boolean | null | undefined>;
  }
  interface TextInputProps {
    className?: string;
    placeholderClassName?: string;
  }
}
