import React, { useState } from "react";
import { View, Text, TextInput, Button, Image, ScrollView, ActivityIndicator } from "react-native";
import { useGeneratePanel } from "../hooks/useGeneratePanel";

export default function GenerateScreen() {
  const [text, setText] = useState("");
  const { loading, panels, error, generate } = useGeneratePanel();

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: "600", marginBottom: 20 }}>
        Comic Generator (dev)
      </Text>

      <TextInput
        placeholder="Опиши сцену..."
        value={text}
        onChangeText={setText}
        style={{
          borderColor: "#ccc",
          borderWidth: 1,
          padding: 10,
          borderRadius: 8,
          minHeight: 80,
          marginBottom: 16,
        }}
        multiline
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Generate Panel" onPress={() => generate(text)} />
      )}

      {error && <Text style={{ color: "red", marginTop: 16 }}>{error}</Text>}

      {panels.map(panel => (
        <View key={panel.id} style={{ marginBottom: 20 }}>
            <Image
            source={{ uri: panel.imageUrl }}
            style={{ width: 320, height: 320 }}
            />
            <Text>{panel.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
