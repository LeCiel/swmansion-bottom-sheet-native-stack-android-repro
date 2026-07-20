import React from "react";

import { Button, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BottomSheet } from "@swmansion/react-native-bottom-sheet";

// Minimal reproduction:
// native-stack (react-native-screens Fragment transitions on Android) hosting a
// screen that renders an IN-LAYOUT @swmansion BottomSheet with FIXED pixel
// detents. On Android, pressing back expands the sheet past its largest detent
// to ~full height DURING the exit transition. iOS is unaffected. No reanimated /
// no wrapNativeView here — the sheet is used bare.

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }: any) {
  return (
    <View style={[styles.fill, styles.center]}>
      <Text style={styles.title}>Screen A</Text>
      <Button
        title="Go to Screen B (sheet)"
        onPress={() => navigation.navigate("B")}
      />
    </View>
  );
}

function SheetScreen({ navigation }: any) {
  return (
    <View style={styles.fill}>
      <View style={[styles.fill, styles.center]}>
        <Text style={styles.title}>Screen B</Text>
        <Text style={styles.hint}>
          Press "Go back" (or the back gesture) and watch the sheet on Android:
          it grows past its 480px detent to ~full height during the exit slide.
        </Text>
        <Button title="Go back" onPress={() => navigation.goBack()} />
      </View>

      {/* In-layout persistent sheet with FIXED pixel detents. */}
      <BottomSheet index={1} detents={[220, 480]}>
        <View style={styles.sheetContent}>
          <Text style={styles.sheetLabel}>
            Sheet content (fixed detent = 480px)
          </Text>
        </View>
      </BottomSheet>
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.fill}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="A" component={HomeScreen} />
            <Stack.Screen name="B" component={SheetScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: {
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 24,
  },
  title: { fontSize: 22, fontWeight: "600" },
  hint: { textAlign: "center", color: "#555", lineHeight: 20 },
  sheetContent: {
    flex: 1,
    backgroundColor: "#7C4DFF",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    alignItems: "center",
    paddingTop: 24,
  },
  sheetLabel: { color: "white", fontSize: 16, fontWeight: "600" },
});
