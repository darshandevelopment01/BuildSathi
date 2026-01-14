import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import colors from "../theme/colors";

interface Props {
  active: string;
  onChange: (tab: string) => void;
}

export default function HeaderTabs({ active, onChange }: Props) {
  return (
    <View style={{ flexDirection: "row", backgroundColor: "#f1f5f9", borderRadius: 20, padding: 4, marginTop: 6,
    marginBottom: 4 }}>
      {["Leads", "Enquiry"].map((tab) => (
        <TouchableOpacity
          key={tab}
          style={{ flex: 1, paddingVertical: 10, borderRadius: 16, backgroundColor: active === tab ? "white" : "transparent", alignItems: "center" }}
          onPress={() => onChange(tab)}
        >
          <Text style={{ fontWeight: "600", color: active === tab ? colors.text : "#6b7280" }}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
