import { cn } from '@/lib/utils';
import * as React from 'react';
import { Animated, View } from 'react-native';

type SkeletonProps = {
  className?: string;
  width?: number | string;
  height?: number | string;
};

function Skeleton({ className, width, height }: SkeletonProps) {
  const shimmerAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <Animated.View
      className={cn('rounded-lg bg-muted', className)}
      style={[
        { opacity },
        //@ts-expect-error
        width !== undefined && { width },
        //@ts-expect-error
        height !== undefined && { height },
      ]}
    />
  );
}

function SkeletonCard({ className }: { className?: string }) {
  return (
    <View className={cn('rounded-lg bg-card p-4', className)}>
      <Skeleton className="mb-4 h-32 w-full rounded-lg" />
      <Skeleton className="mb-2 h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
    </View>
  );
}

function SkeletonRow({ className }: { className?: string }) {
  return (
    <View className={cn('flex-row gap-4', className)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Skeleton key={i} className="h-40 w-56 rounded-lg" />
      ))}
    </View>
  );
}

export { Skeleton, SkeletonCard, SkeletonRow };
export type { SkeletonProps };
