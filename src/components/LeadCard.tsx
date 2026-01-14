import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import colors from "../theme/colors";

export interface LeadDetail {
  label: string;
  value: string;
}

export interface Lead {
  name: string;
  status: "won" | "warm" | "Cold";
  details: LeadDetail[];
}

interface Props {
  item: Lead;
}

const statusStyles = {
  won: { bg: colors.success, text: colors.successText },
  warm: { bg: colors.warm, text: colors.warmText },
  Cold: { bg: colors.cold, text: colors.coldText },
};

export default function LeadCard({ item }: Props) {
  const status = statusStyles[item.status];
  const navigation: any = useNavigation();

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => navigation.navigate("LeadDetails", { lead: item })}
    >
      <View
        style={{
          backgroundColor: "white",
          padding: 14,
          paddingBottom: 5,
          borderRadius: 14,
          marginBottom: 6,
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        {/* Header */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ fontWeight: "800", fontSize: 16 }}>{item.name}</Text>

          <View
            style={{
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 8,
              backgroundColor: status.bg,
            }}
          >
            <Text style={{ color: status.text, fontWeight: "600" }}>
              {item.status}
            </Text>
          </View>
        </View>

        {/* Details */}
        {item.details.map((d) => (
          <Text key={d.label} style={{ marginTop: 4, color: "#374151" }}>
            {d.label} : {d.value}
          </Text>
        ))}

        {/* Footer actions */}
        <View
          style={{
            flexDirection: "row",
            marginTop: 10,
            borderTopWidth: 1,
            borderColor: colors.border,
            alignItems: "center",
          }}
        >
          {/* Phone */}
          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 3,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontWeight: "700", marginRight: 4 }}>Phone</Text>
            <Ionicons name="call-outline" size={16} />
          </TouchableOpacity>

          {/* Divider */}
          <View
            style={{
              width: 1,
              height: 20,
              backgroundColor: colors.border,
            }}
          />

          {/* WhatsApp */}
          <TouchableOpacity
            style={{
              flex: 1,
              paddingVertical: 3,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: colors.whatsapp,
                fontWeight: "700",
                marginRight: 4,
              }}
            >
              WhatsApp
            </Text>
            <FontAwesome name="whatsapp" size={16} color={colors.whatsapp} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
