import type { LucideIcon } from 'lucide-react';
import {
  Compass,
  Database,
  FormInput,
  LayoutTemplate,
  MessageSquare,
  MessagesSquare,
  Rocket,
  Wrench,
} from 'lucide-react';

export type DocPlatform = 'web' | 'native' | 'flutter';

export interface DocItem {
  title: string;
  href: string; // URL path segment (e.g., 'button')
  platforms: DocPlatform[];
  description?: string;
  component?: React.ComponentType<{ platform: DocPlatform }>; // The docs component
}

export interface DocCategory {
  title: string;
  icon: LucideIcon;
  items: DocItem[];
}

export const docConfig: DocCategory[] = [
  {
    title: 'Getting Started',
    icon: Rocket,
    items: [
      {
        title: 'Getting Started',
        href: 'getting-started',
        platforms: ['web', 'native', 'flutter'],
        description: 'Introduction to the GV Tech Design System.',
      },
      {
        title: 'Component Status',
        href: 'status',
        platforms: ['web', 'native', 'flutter'],
        description: 'Component implementation matrix across Web, React Native, and Flutter.',
      },
      {
        title: 'Installation',
        href: 'installation',
        platforms: ['web', 'native', 'flutter'],
        description: 'How to install and configure for Web, Mobile, and Flutter.',
      },
      {
        title: 'Theming',
        href: 'theming',
        platforms: ['web', 'native', 'flutter'],
        description: 'Customizing colors and design tokens.',
      },
    ],
  },
  {
    title: 'Recipes',
    icon: FormInput,
    items: [
      {
        title: 'Profile settings',
        href: 'profile-settings',
        platforms: ['web', 'native'],
        description: 'Validation, confirmation and async saves.',
      },
    ],
  },
  {
    title: 'Layout',
    icon: LayoutTemplate,
    items: [
      {
        title: 'Aspect Ratio',
        href: 'aspect-ratio',
        platforms: ['web'],
      },
      {
        title: 'Resizable',
        href: 'resizable',
        platforms: ['web', 'native'],
      },
      {
        title: 'Scroll Area',
        href: 'scroll-area',
        platforms: ['web', 'native'],
      },
      {
        title: 'Scroll To Top',
        href: 'scroll-to-top',
        platforms: ['web', 'native'],
      },
      {
        title: 'Separator',
        href: 'separator',
        platforms: ['web', 'native'],
      },
      {
        title: 'Direction',
        href: 'direction',
        platforms: ['web', 'native'],
      },
    ],
  },
  {
    title: 'Forms',
    icon: FormInput,
    items: [
      {
        title: 'Button',
        href: 'button',
        platforms: ['web', 'native'],
      },
      {
        title: 'Checkbox',
        href: 'checkbox',
        platforms: ['web', 'native'],
      },
      {
        title: 'Form',
        href: 'form',
        platforms: ['web'],
      },
      {
        title: 'Input',
        href: 'input',
        platforms: ['web', 'native'],
      },
      {
        title: 'Label',
        href: 'label',
        platforms: ['web', 'native'],
      },
      {
        title: 'Radio Group',
        href: 'radio-group',
        platforms: ['web', 'native'],
      },
      {
        title: 'Select',
        href: 'select',
        platforms: ['web', 'native'],
      },
      {
        title: 'Slider',
        href: 'slider',
        platforms: ['web', 'native'],
      },
      {
        title: 'Switch',
        href: 'switch',
        platforms: ['web', 'native'],
      },
      {
        title: 'Textarea',
        href: 'textarea',
        platforms: ['web', 'native'],
      },
      {
        title: 'Toggle',
        href: 'toggle',
        platforms: ['web', 'native'],
      },
      {
        title: 'Toggle Group',
        href: 'toggle-group',
        platforms: ['web', 'native'],
      },
      {
        title: 'Button Group',
        href: 'button-group',
        platforms: ['web', 'native'],
      },
      {
        title: 'Field',
        href: 'field',
        platforms: ['web', 'native'],
      },
      {
        title: 'Input Group',
        href: 'input-group',
        platforms: ['web', 'native'],
      },
      {
        title: 'Native Select',
        href: 'native-select',
        platforms: ['web', 'native'],
      },
      {
        title: 'Combobox',
        href: 'combobox',
        platforms: ['web', 'native'],
      },
      {
        title: 'Input OTP',
        href: 'input-otp',
        platforms: ['web', 'native'],
      },
    ],
  },
  {
    title: 'Data Display',
    icon: Database,
    items: [
      {
        title: 'Accordion',
        href: 'accordion',
        platforms: ['web', 'native'],
      },
      {
        title: 'Alert',
        href: 'alert',
        platforms: ['web', 'native'],
      },
      {
        title: 'Avatar',
        href: 'avatar',
        platforms: ['web', 'native'],
      },
      {
        title: 'Badge',
        href: 'badge',
        platforms: ['web', 'native'],
      },
      {
        title: 'Calendar',
        href: 'calendar',
        platforms: ['web'],
      },
      {
        title: 'Card',
        href: 'card',
        platforms: ['web', 'native'],
      },
      {
        title: 'Carousel',
        href: 'carousel',
        platforms: ['web'],
      },
      {
        title: 'Chart',
        href: 'chart',
        platforms: ['web', 'native'],
      },
      {
        title: 'Collapsible',
        href: 'collapsible',
        platforms: ['web', 'native'],
      },
      {
        title: 'Table',
        href: 'table',
        platforms: ['web', 'native'],
      },
      {
        title: 'Text',
        href: 'text',
        platforms: ['web', 'native'],
      },
      {
        title: 'Empty State',
        href: 'empty',
        platforms: ['web', 'native'],
      },
      {
        title: 'Kbd',
        href: 'kbd',
        platforms: ['web', 'native'],
      },
      {
        title: 'Item',
        href: 'item',
        platforms: ['web', 'native'],
      },
    ],
  },
  {
    title: 'Feedback',
    icon: MessageSquare,
    items: [
      {
        title: 'Alert Dialog',
        href: 'alert-dialog',
        platforms: ['web', 'native'],
      },
      {
        title: 'Dialog',
        href: 'dialog',
        platforms: ['web', 'native'],
      },
      {
        title: 'Hover Card',
        href: 'hover-card',
        platforms: ['web'],
      },
      {
        title: 'Popover',
        href: 'popover',
        platforms: ['web'],
      },
      {
        title: 'Progress',
        href: 'progress',
        platforms: ['web'],
      },
      {
        title: 'Skeleton',
        href: 'skeleton',
        platforms: ['web', 'native'],
      },
      {
        title: 'Sonner',
        href: 'sonner',
        platforms: ['web', 'native'],
      },
      {
        title: 'Toast',
        href: 'toast',
        platforms: ['web', 'native'],
      },
      {
        title: 'Tooltip',
        href: 'tooltip',
        platforms: ['web', 'native'],
      },
      {
        title: 'Spinner',
        href: 'spinner',
        platforms: ['web', 'native'],
      },
    ],
  },
  {
    title: 'Messaging',
    icon: MessagesSquare,
    items: [
      {
        title: 'Message',
        href: 'message',
        platforms: ['web', 'native'],
      },
      {
        title: 'Bubble',
        href: 'bubble',
        platforms: ['web', 'native'],
      },
      {
        title: 'Marker',
        href: 'marker',
        platforms: ['web', 'native'],
      },
      {
        title: 'Attachment',
        href: 'attachment',
        platforms: ['web', 'native'],
      },
      {
        title: 'Message Scroller',
        href: 'message-scroller',
        platforms: ['web', 'native'],
      },
      {
        title: 'Questionnaire',
        href: 'questionnaire',
        platforms: ['web', 'native'],
      },
    ],
  },
  {
    title: 'Navigation',
    icon: Compass,
    items: [
      {
        title: 'Breadcrumb',
        href: 'breadcrumb',
        platforms: ['web'],
      },
      {
        title: 'Command',
        href: 'command',
        platforms: ['web', 'native'],
      },
      {
        title: 'Search',
        href: 'search',
        platforms: ['web', 'native'],
      },
      {
        title: 'Context Menu',
        href: 'context-menu',
        platforms: ['web'],
      },
      {
        title: 'Drawer',
        href: 'drawer',
        platforms: ['web'],
      },
      {
        title: 'Dropdown Menu',
        href: 'dropdown-menu',
        platforms: ['web'],
      },
      {
        title: 'Menubar',
        href: 'menubar',
        platforms: ['web'],
      },
      {
        title: 'Navigation Menu',
        href: 'navigation-menu',
        platforms: ['web'],
      },
      {
        title: 'Pagination',
        href: 'pagination',
        platforms: ['web'],
      },
      {
        title: 'Sheet',
        href: 'sheet',
        platforms: ['web', 'native'],
      },
      {
        title: 'Sidebar',
        href: 'sidebar',
        platforms: ['web', 'native'],
      },
      {
        title: 'Tabs',
        href: 'tabs',
        platforms: ['web', 'native'],
      },
    ],
  },
  {
    title: 'Utilities',
    icon: Wrench,
    items: [
      {
        title: 'Support FAB',
        href: 'support-fab',
        platforms: ['web', 'native'],
      },
      {
        title: 'Theme Toggle',
        href: 'theme-toggle',
        platforms: ['web', 'native'],
      },
      {
        title: 'Table Of Contents',
        href: 'table-of-contents',
        platforms: ['web', 'native'],
      },
    ],
  },
];

export const docItemsMap: ReadonlyMap<string, { category: string; item: DocItem }> = (() => {
  const map = new Map<string, { category: string; item: DocItem }>();
  for (const category of docConfig) {
    for (const item of category.items) {
      map.set(item.href, { category: category.title, item });
    }
  }
  return map;
})();
