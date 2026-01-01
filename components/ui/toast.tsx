import * as React from 'react';
import { Animated, Dimensions, View } from 'react-native';
import { Text } from './text';
import { cn } from '@/lib/utils';

interface ToastProps {
  title?: string;
  description?: string;
  variant?: 'default' | 'success' | 'error' | 'warning';
}

interface ToastData extends ToastProps {
  id: string;
}

interface ToastContextType {
  toast: (props: ToastProps) => void;
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

// single toast item with animation
function ToastItem({
  title,
  description,
  variant = 'default',
  onRemove,
}: ToastProps & { onRemove: () => void }) {
  const translateX = React.useRef(new Animated.Value(300)).current;
  const opacity = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    // slide in from right
    Animated.parallel([
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

    // auto dismiss after 4 seconds
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 300,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => onRemove());
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return 'border-l-4 border-l-green-500 bg-green-500/10';
      case 'error':
        return 'border-l-4 border-l-red-500 bg-red-500/10';
      case 'warning':
        return 'border-l-4 border-l-yellow-500 bg-yellow-500/10';
      default:
        return 'border-l-4 border-l-primary bg-card';
    }
  };

  return (
    <Animated.View
      className={cn('mb-2 rounded-lg p-4 shadow-lg', getVariantStyles())}
      style={{
        transform: [{ translateX }],
        opacity,
        minWidth: 280,
        maxWidth: 400,
      }}>
      {title && <Text className="text-base font-semibold text-foreground">{title}</Text>}
      {description && <Text className="text-sm text-muted-foreground">{description}</Text>}
    </Animated.View>
  );
}

// toast provider for bottom-right notifications
function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastData[]>([]);

  const showToast = React.useCallback((props: ToastProps) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...props, id }]);
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast: showToast }}>
      {children}
      <View className="absolute bottom-8 right-8" style={{ zIndex: 9999 }} pointerEvents="box-none">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            title={toast.title}
            description={toast.description}
            variant={toast.variant}
            onRemove={() => removeToast(toast.id)}
          />
        ))}
      </View>
    </ToastContext.Provider>
  );
}

function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    return { toast: () => {} };
  }
  return context;
}

export { ToastProvider, useToast };
export type { ToastProps };
