### Expo TV Starter

An Expo app template for Apple TV and Android TV with NativeWind and react native reusables.

```bash
# Clone the repo
git clone https://github.com/Peyu5h/expo-tvos-template>
cd expo-tvos-template

# Install dependencies
bun i

# Start the development server (expo go won't work)
bun run start

# Run on TV
bun run ios      # Apple TV
bun run android  # Android TV
```

Start editing `app/index.tsx` to build your TV app.

SET `EXPO_TV=1` or configure `isTV: true` in `app.json`.
