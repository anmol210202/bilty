import { View } from "react-native";
import { Button, Text } from "react-native-paper";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-background p-6">
      <Text variant="headlineMedium" style={{ marginBottom: 40 }}>
        AHM Transport
      </Text>

      <Link href="/form" asChild>
        <Button
          mode="contained"
          style={{ width: "100%", marginBottom: 20, paddingVertical: 20 }}
          labelStyle={{ fontSize: 22 }}
        >
          Create
        </Button>
      </Link>

      <Link href="/history" asChild>
        <Button
          mode="contained-tonal"
          style={{ width: "100%", paddingVertical: 20 }}
          labelStyle={{ fontSize: 22 }}
        >
          History
        </Button>
      </Link>
    </View>
  );
}
