import '../global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { ReactQueryProvider } from '@/lib/providers';
import { ToastProvider } from '@/components/ui/toast';

export default function RootLayout() {
  return (
    <ReactQueryProvider>
      <ToastProvider>
        <View className="flex-1 bg-background">
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#0a0a0a' },
              animation: 'fade',
            }}
          />
        </View>
      </ToastProvider>
    </ReactQueryProvider>
  );
}
