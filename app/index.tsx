import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useState } from 'react';
import { View } from 'react-native';

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  return (
    <View className="flex-1 items-center justify-center bg-background px-8">
      <View className="items-center gap-8 rounded-lg bg-card p-8">
        <View className="items-center gap-2">
          <Text className="text-3xl font-bold text-foreground">Hellow</Text>
          <Text className="text-lg text-muted-foreground">Welcome to your Expo TV app</Text>
        </View>

        <View className="items-center gap-2">
          <Text className="text-7xl font-bold tabular-nums text-primary">{count}</Text>
        </View>

        <View className="flex-row items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onPress={() => setCount((prev) => Math.max(0, prev - 1))}
            className="">
            <Text className="text-xl font-bold text-foreground">−</Text>
          </Button>

          <Button
            variant="default"
            size="sm"
            onPress={() => setCount((prev) => prev + 1)}
            className="">
            <Text className="text-xl font-bold text-foreground">+</Text>
          </Button>
        </View>
      </View>
    </View>
  );
}
