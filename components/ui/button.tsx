import { cn } from '@/lib/utils';
import { useFocus } from '@/hooks/use-focus';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from './text';

const buttonVariants = cva(
  'flex-row items-center justify-center rounded-lg transition-all',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        secondary: 'bg-secondary',
        outline: 'border-2 border-border bg-transparent',
        ghost: 'bg-transparent',
        destructive: 'bg-destructive',
        netflix: 'bg-white',
      },
      size: {
        default: 'h-12 px-6',
        sm: 'h-10 px-4',
        lg: 'h-14 px-8',
        xl: 'h-16 px-10',
        icon: 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const buttonTextVariants = cva('font-semibold', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-foreground',
      ghost: 'text-foreground',
      destructive: 'text-destructive-foreground',
      netflix: 'text-black',
    },
    size: {
      default: 'text-base',
      sm: 'text-sm',
      lg: 'text-lg',
      xl: 'text-xl',
      icon: 'text-base',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

type ButtonProps = React.ComponentProps<typeof Pressable> &
  VariantProps<typeof buttonVariants> & {
    children: React.ReactNode;
  };

// netflix-style button with focus glow effect
function Button({ className, variant, size, children, ...props }: ButtonProps) {
  const { isFocused, focusProps } = useFocus();

  return (
    <View
      className={cn(
        'rounded-xl',
        isFocused && 'scale-105',
        isFocused && variant === 'netflix' && 'shadow-glow-white',
        isFocused && variant !== 'netflix' && 'shadow-glow'
      )}
    >
      <Pressable
        className={cn(
          buttonVariants({ variant, size }),
          isFocused && 'ring-2 ring-white/60',
          className
        )}
        {...focusProps}
        {...props}
      >
        {typeof children === 'string' ? (
          <Text className={buttonTextVariants({ variant, size })}>{children}</Text>
        ) : (
          children
        )}
      </Pressable>
    </View>
  );
}

export { Button, buttonVariants, buttonTextVariants };
export type { ButtonProps };
