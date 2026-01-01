import { cn } from '@/lib/utils';
import { useFocus } from '@/hooks/use-focus';
import * as React from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';

type InputProps = TextInputProps & React.RefAttributes<TextInput>;

function Input({ className, ...props }: InputProps) {
  const { isFocused, focusProps } = useFocus();

  return (
    <View className={cn('rounded-lg', isFocused && 'shadow-glow-sm ring-2 ring-primary')}>
      <TextInput
        className={cn(
          'h-14 w-full rounded-lg border-2 border-border bg-card px-4 text-lg text-foreground',
          isFocused && 'border-primary',
          props.editable === false && 'opacity-50',
          className
        )}
        placeholderTextColor="#737373"
        {...focusProps}
        {...props}
      />
    </View>
  );
}

export { Input };
export type { InputProps };
