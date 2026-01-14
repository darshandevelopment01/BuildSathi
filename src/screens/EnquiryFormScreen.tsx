import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function EnquiryFormScreen({ navigation }: any) {
  const [siteName, setSiteName] = useState("");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingTop: 40,
          padding: 16,
          backgroundColor: "white",
          borderBottomWidth: 1,
          borderColor: "#e5e7eb",
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} />
        </TouchableOpacity>

        <Text style={{ marginLeft: 10, fontWeight: "700", fontSize: 18 }}>
          Enquiry Form
        </Text>
      </View>

      {/* AVOID KEYBOARD OVERLAP */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={{ padding: 14 }}>
          {/* SITE NAME */}
          <Text style={{ fontWeight: "700" }}>Site Name</Text>
          <TextInput
            value={siteName}
            onChangeText={setSiteName}
            style={{
              marginTop: 6,
              backgroundColor: "#f3f4f6",
              borderRadius: 10,
              padding: 10,
            }}
          />

          {/* SITE ADDRESS */}
          <Text style={{ marginTop: 14, fontWeight: "700" }}>Site Address</Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            style={{
              marginTop: 6,
              backgroundColor: "#f3f4f6",
              borderRadius: 10,
              padding: 10,
            }}
          />

          {/* CONTACT NAME */}
          <Text style={{ marginTop: 14, fontWeight: "700" }}>
            Contact Person Name
          </Text>
          <TextInput
            value={contact}
            onChangeText={setContact}
            style={{
              marginTop: 6,
              backgroundColor: "#f3f4f6",
              borderRadius: 10,
              padding: 10,
            }}
          />

          {/* PHONE */}
          <Text style={{ marginTop: 14, fontWeight: "700" }}>
            Phone Number
          </Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={{
              marginTop: 6,
              backgroundColor: "#f3f4f6",
              borderRadius: 10,
              padding: 10,
            }}
          />

          {/* EMAIL */}
          <Text style={{ marginTop: 14, fontWeight: "700" }}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={{
              marginTop: 6,
              backgroundColor: "#f3f4f6",
              borderRadius: 10,
              padding: 10,
            }}
          />

          {/* PROJECT TYPE (DROPDOWN UI — static for now) */}
          <Text style={{ marginTop: 14, fontWeight: "700" }}>Project Type</Text>

          <TouchableOpacity
            onPress={() => alert("Dropdown coming next step 😊")}
            style={{
              marginTop: 6,
              backgroundColor: "#f3f4f6",
              borderRadius: 10,
              padding: 12,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ color: projectType ? "#000" : "#9ca3af" }}>
              {projectType || "Select Project Type"}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#6b7280" />
          </TouchableOpacity>

          {/* NEXT BUTTON — GO TO REQUIREMENT FORM */}
          <TouchableOpacity
            style={{
              marginTop: 24,
              backgroundColor: "#020617",
              borderRadius: 14,
              alignItems: "center",
              paddingVertical: 14,
            }}
            onPress={() => navigation.navigate("RequirementForm")}
          >
            <Text style={{ color: "#fff", fontWeight: "700" }}>Next</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
