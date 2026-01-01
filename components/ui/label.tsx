import { cn } from '@/lib/utils';
import * as React from 'react';
import { Text as RNText } from 'react-native';

type LabelProps = React.ComponentProps<typeof RNText>;

function Label({ className, ...props }: LabelProps) {
  return (
    <RNText className={cn('mb-2 text-sm font-medium text-foreground', className)} {...props} />
  );
}

export { Label };
export type { LabelProps };
