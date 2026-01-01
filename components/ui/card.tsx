import { cn } from '@/lib/utils';
import { useFocus } from '@/hooks/use-focus';
import * as React from 'react';
import { Pressable, View } from 'react-native';

type CardProps = React.ComponentProps<typeof Pressable> & {
  children: React.ReactNode;
  focusScale?: number;
};

function Card({ className, children, focusScale = 1.05, ...props }: CardProps) {
  const { isFocused, focusProps } = useFocus();

  return (
    <Pressable
      className={cn(
        'overflow-hidden rounded-lg bg-card transition-all',
        isFocused && 'shadow-glow-white ring-2 ring-white/80',
        className
      )}
      style={isFocused ? { transform: [{ scale: focusScale }] } : undefined}
      {...focusProps}
      {...props}>
      {children}
    </Pressable>
  );
}

function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return <View className={cn('p-4', className)}>{children}</View>;
}

function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <View className={cn('p-4 pt-0', className)}>{children}</View>;
}

function CardFooter({ className, children }: { className?: string; children: React.ReactNode }) {
  return <View className={cn('flex-row items-center p-4 pt-0', className)}>{children}</View>;
}

export { Card, CardHeader, CardContent, CardFooter };
export type { CardProps };
