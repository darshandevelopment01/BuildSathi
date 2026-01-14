import React from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function NewLeadScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 16,
          paddingTop: 40,
          gap: 8,
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>New Lead</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* FIELD */}
        <Text style={{ marginBottom: 4, fontWeight: "600" }}>Site Name</Text>
        <TextInput
          placeholder="Enter site name"
          style={styles.input}
        />

        <Text style={styles.label}>Site Address</Text>
        <TextInput placeholder="Enter address" style={styles.input} />

        <Text style={styles.label}>Contact Person Name</Text>
        <TextInput placeholder="Enter name" style={styles.input} />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput placeholder="Enter number" keyboardType="number-pad" style={styles.input} />

        <Text style={styles.label}>Email</Text>
        <TextInput placeholder="Enter email" keyboardType="email-address" style={styles.input} />

        <Text style={styles.label}>Project Type</Text>

        <View style={{ ...styles.input, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={{ color: "#9ca3af" }}>Select Project Type</Text>
          <Ionicons name="chevron-down" size={16} color="#9ca3af" />
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={{
            marginTop: 18,
            backgroundColor: "#020617",
            borderRadius: 8,
            paddingVertical: 12,
          }}
        >
          <Text style={{ color: "white", textAlign: "center", fontWeight: "700" }}>
            Create Lead
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = {
  input: {
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 12,
  },
  label: {
    marginBottom: 4,
    fontWeight: "600",
  },
};
