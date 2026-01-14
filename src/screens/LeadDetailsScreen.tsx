import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Platform } from "react-native";
import { KeyboardAvoidingView } from "react-native";

export default function LeadDetailsScreen({ navigation, route }: any) {
  const { lead } = route.params;

  // Tabs
  const [activeTab, setActiveTab] = useState<"Customer" | "Followups">(
    "Customer"
  );

  // Status dropdown
  const [statusOpen, setStatusOpen] = useState(false);

  const [currentStatus, setCurrentStatus] = useState(
    lead.status
      ? lead.status.charAt(0).toUpperCase() + lead.status.slice(1)
      : "Won"
  );

  // DATE / TIME PICKERS
const [showDatePicker, setShowDatePicker] = useState(false);
const [showTimePicker, setShowTimePicker] = useState(false);
const onChangeDate = (_: any, selected: any) => {
  setShowDatePicker(Platform.OS === "ios");
  if (selected) {
    const d = new Date(selected);
    setDate(`${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`);
  }
};

const onChangeTime = (_: any, selected: any) => {
  setShowTimePicker(Platform.OS === "ios");
  if (selected) {
    const t = new Date(selected);
    const hh = t.getHours().toString().padStart(2, "0");
    const mm = t.getMinutes().toString().padStart(2, "0");
    setTime(`${hh}:${mm}`);
  }
};

  const statusOptions = [
    { label: "Won", color: "#dcfce7", text: "#047857" },
    { label: "Lost", color: "#fee2e2", text: "#b91c1c" },
    { label: "Warm", color: "#fef9c3", text: "#92400e" },
    { label: "Hot", color: "#fee2c5", text: "#b45309" },
    { label: "Cold", color: "#dbeafe", text: "#1d4ed8" },
  ];

  const statusStyles: any = {
    won: { bg: "#dcfce7", text: "#047857" },
    lost: { bg: "#fee2e2", text: "#b91c1c" },
    warm: { bg: "#fef9c3", text: "#92400e" },
    hot: { bg: "#fee2c5", text: "#b45309" },
    cold: { bg: "#dbeafe", text: "#1d4ed8" },
  };

  // FOLLOW-UPS STATE
  const [followups, setFollowups] = useState([
    {
      id: 1,
      date: "12/1/2024",
      time: "10:00",
      text: "Initial call - interested is 3BHK",
      done: true,
    },
    {
      id: 2,
      date: "12/5/2024",
      time: "14:00",
      text: "Site visit scheduled",
      done: true,
    },
    {
      id: 3,
      date: "12/15/2024",
      time: "11:00",
      text: "Follow-up on budget discussion",
      done: false,
      overdue: true,
    },
  ]);

  // ADD FOLLOW-UP
  const [showAddModal, setShowAddModal] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [desc, setDesc] = useState("");

  // COMPLETE FOLLOW-UP
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [selectedFollowup, setSelectedFollowup] = useState<any>(null);

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 16,
          paddingTop: 40,
          backgroundColor: "white",
          borderBottomWidth: 1,
          borderColor: "#e5e7eb",
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} />
        </TouchableOpacity>

        <Text style={{ marginLeft: 10, fontWeight: "700", fontSize: 18 }}>
          Lead Details
        </Text>
      </View>

      {/* TABS */}
      <View style={{ flexDirection: "row", backgroundColor: "white" }}>
        {[
          { key: "Customer", label: "Customer Details" },
          { key: "Followups", label: "Follow-ups" },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={{
              flex: 1,
              alignItems: "center",
              paddingVertical: 12,
              borderBottomWidth: activeTab === tab.key ? 2 : 1,
              borderColor: activeTab === tab.key ? "#3b82f6" : "#e5e7eb",
            }}
            onPress={() => setActiveTab(tab.key as any)}
          >
            <Text
              style={{
                color: activeTab === tab.key ? "#3b82f6" : "#111827",
                fontWeight: activeTab === tab.key ? "700" : "500",
              }}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* BODY */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
      >
        {/* CUSTOMER TAB */}
        {activeTab === "Customer" && (
          <>
            {/* CARD */}
            <View
              style={{
                backgroundColor: "white",
                borderRadius: 16,
                padding: 16,
                borderWidth: 1,
                borderColor: "#e5e7eb",
              }}
            >
              {/* HEADER */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: "800" }}>
                  {lead.name}
                </Text>

                {/* STATUS DROPDOWN */}
                <View style={{ position: "relative" }}>
                  <TouchableOpacity
                    onPress={() => setStatusOpen(!statusOpen)}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                      paddingHorizontal: 12,
                      paddingVertical: 4,
                      borderRadius: 10,
                      backgroundColor:
                        statusStyles[currentStatus.toLowerCase()].bg,
                    }}
                  >
                    <Text
                      style={{
                        color:
                          statusStyles[currentStatus.toLowerCase()].text,
                        fontWeight: "700",
                      }}
                    >
                      {currentStatus}
                    </Text>
                    <Ionicons name="chevron-down" size={16} />
                  </TouchableOpacity>

                  {statusOpen && (
                    <View
                      style={{
                        position: "absolute",
                        top: 36,
                        right: 0,
                        backgroundColor: "#fff",
                        width: 150,
                        borderRadius: 12,
                        padding: 10,
                        borderWidth: 1,
                        borderColor: "#e5e7eb",
                        elevation: 8,
                        gap: 8,
                        zIndex: 50,
                      }}
                    >
                      {statusOptions.map((s) => (
                        <TouchableOpacity
                          key={s.label}
                          onPress={() => {
                            setCurrentStatus(s.label);
                            setStatusOpen(false);
                          }}
                          style={{
                            backgroundColor: s.color,
                            borderRadius: 10,
                            paddingVertical: 6,
                            alignItems: "center",
                          }}
                        >
                          <Text style={{ color: s.text, fontWeight: "700" }}>
                            {s.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </View>

              {/* DETAILS */}
              <View style={{ marginTop: 16, gap: 14 }}>
                <View style={{ flexDirection: "row" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: "#6b7280", fontWeight: "600" }}>
                      Project Type
                    </Text>
                    <Text>
                      {
                        lead.details.find(
                          (d: any) => d.label === "Project Type"
                        )?.value
                      }
                    </Text>
                  </View>

                  <View style={{ width: 18 }} />

                  <View style={{ flex: 1 }}>
                    <Text style={{ color: "#6b7280", fontWeight: "600" }}>
                      Lead Type
                    </Text>
                    <Text>
                      {
                        lead.details.find((d: any) => d.label === "Lead Type")
                          ?.value
                      }
                    </Text>
                  </View>
                </View>

                <View>
                  <Text style={{ color: "#6b7280", fontWeight: "600" }}>
                    Site Name
                  </Text>
                  <Text>
                    {
                      lead.details.find(
                        (d: any) => d.label === "Site Name"
                      )?.value
                    }
                  </Text>
                </View>

                <View>
                  <Text style={{ color: "#6b7280", fontWeight: "600" }}>
                    Site Address
                  </Text>
                  <Text>
                    B-12, Hill View Colony, Ring Road, Indore,
                    Madhya Pradesh – 452001
                  </Text>
                </View>

                <View style={{ flexDirection: "row" }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: "#6b7280", fontWeight: "600" }}>
                      Lead Source
                    </Text>
                    <Text>
                      {
                        lead.details.find(
                          (d: any) => d.label === "Lead Source"
                        )?.value
                      }
                    </Text>
                  </View>

                  <View style={{ width: 18 }} />

                  <View style={{ flex: 1 }}>
                    <Text style={{ color: "#6b7280", fontWeight: "600" }}>
                      Lead Create Date
                    </Text>
                    <Text>01/12/2025</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* CONTACT CARD */}
            <View
              style={{
                marginTop: 14,
                backgroundColor: "#fff",
                borderRadius: 16,
                padding: 16,
                borderWidth: 1,
                borderColor: "#e5e7eb",
              }}
            >
              <Text style={{ fontWeight: "800", marginBottom: 8 }}>
                Contact
              </Text>

              <Text>
                <Text style={{ color: "#6b7280" }}>Phone : </Text>+91 9876897890
              </Text>

              <Text style={{ marginTop: 6, marginBottom: 12 }}>
                <Text style={{ color: "#6b7280" }}>Email : </Text>
                johnsmith@sample.com
              </Text>

              <View style={{ flexDirection: "row", gap: 10 }}>
                <TouchableOpacity
                  style={{
                    flex: 1,
                    backgroundColor: "#020617",
                    paddingVertical: 10,
                    borderRadius: 12,
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <Ionicons name="call-outline" size={18} color="#fff" />
                  <Text style={{ color: "#fff", fontWeight: "700" }}>Call</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flex: 1,
                    backgroundColor: "#22c55e",
                    paddingVertical: 10,
                    borderRadius: 12,
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <Ionicons name="logo-whatsapp" size={18} color="#fff" />
                  <Text style={{ color: "#fff", fontWeight: "700" }}>
                    WhatsApp
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flex: 1,
                    backgroundColor: "#f3f4f6",
                    paddingVertical: 10,
                    borderRadius: 12,
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <Ionicons name="mail-outline" size={18} />
                  <Text>Mail</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* CONVERT */}
            <TouchableOpacity
              style={{
                marginTop: 24,
                backgroundColor: "#2563eb",
                paddingVertical: 14,
                borderRadius: 24,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "700" }}>
                Convert to Enquiry
              </Text>
            </TouchableOpacity>
          </>
        )}

        {/* FOLLOW-UPS TAB */}
        {activeTab === "Followups" && (
          <>
            <View
              style={{
                backgroundColor: "#fff",
                borderRadius: 16,
                borderWidth: 1,
                borderColor: "#e5e7eb",
                padding: 14,
                marginBottom: 10,
              }}
            >
              <Text style={{ color: "#7c2d12", fontWeight: "700" }}>
                Upcoming Follow-up in : 15 Hrs : 35 Minutes
              </Text>
            </View>

            {followups.map((f) => (
              <TouchableOpacity
                key={f.id}
                onPress={() => {
                  setSelectedFollowup(f);
                  setShowCompleteModal(true);
                }}
                style={{
                  backgroundColor: "#fff",
                  padding: 14,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: "#e5e7eb",
                  marginBottom: 10,
                }}
              >
                <View style={{ flexDirection: "row", gap: 8 }}>
                  <Ionicons
                    name={f.done ? "checkmark-circle" : "ellipse-outline"}
                    size={20}
                    color={f.done ? "#22c55e" : "#9ca3af"}
                  />

                  <Ionicons name="calendar-outline" size={16} />
                  <Text>{f.date}</Text>

                  <Ionicons name="time-outline" size={16} />
                  <Text>{f.time}</Text>
                </View>

                <Text
                  style={{
                    marginTop: 6,
                    textDecorationLine: f.done ? "line-through" : "none",
                    color: f.done ? "#6b7280" : "#111827",
                  }}
                >
                  {f.text}
                </Text>

                {f.overdue && (
                  <Text style={{ color: "#f97316", fontWeight: "700" }}>
                    Overdue
                  </Text>
                )}
              </TouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>

      {/* ADD BUTTON */}
      {activeTab === "Followups" && (
        <TouchableOpacity
          onPress={() => setShowAddModal(true)}
          style={{
            position: "absolute",
            right: 20,
            bottom: 20,
            backgroundColor: "#2563eb",
            borderRadius: 24,
            paddingHorizontal: 26,
            paddingVertical: 12,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>+ Add</Text>
        </TouchableOpacity>
      )}

      {/* COMPLETE FOLLOW-UP MODAL */}
      {showCompleteModal && selectedFollowup && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.35)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              width: "100%",
              backgroundColor: "#fff",
              borderRadius: 18,
              padding: 18,
            }}
          >
            <Text style={{ textAlign: "center", fontWeight: "800", fontSize: 18 }}>
              Complete Follow-up
            </Text>

            <Text style={{ textAlign: "center", marginTop: 8, color: "#4b5563" }}>
              Do you want to add a next follow-up or just complete this one?
            </Text>

            <TouchableOpacity
              style={{
                marginTop: 16,
                backgroundColor: "#2563eb",
                borderRadius: 10,
                paddingVertical: 10,
                alignItems: "center",
              }}
              onPress={() => {
                setFollowups((prev) =>
                  prev.map((f) =>
                    f.id === selectedFollowup.id ? { ...f, done: true } : f
                  )
                );
                setShowCompleteModal(false);
                setShowAddModal(true);
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "700" }}>
                Complete & Add Next
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                marginTop: 10,
                backgroundColor: "#020617",
                borderRadius: 10,
                paddingVertical: 10,
                alignItems: "center",
              }}
              onPress={() => {
                setFollowups((prev) =>
                  prev.map((f) =>
                    f.id === selectedFollowup.id ? { ...f, done: true } : f
                  )
                );
                setShowCompleteModal(false);
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "700" }}>Complete</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                marginTop: 10,
                borderRadius: 10,
                paddingVertical: 10,
                borderWidth: 1,
                borderColor: "#e5e7eb",
                alignItems: "center",
              }}
              onPress={() => setShowCompleteModal(false)}
            >
              <Text>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ADD FOLLOW-UP MODAL */}
      {showAddModal && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.35)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              width: "100%",
              backgroundColor: "#fff",
              borderRadius: 18,
              padding: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                marginBottom: 10,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  flex: 1,
                  textAlign: "center",
                  fontWeight: "800",
                  fontSize: 18,
                }}
              >
                Add Follow-up
              </Text>

              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Ionicons name="close" size={22} />
              </TouchableOpacity>
            </View>

            {/* EDITABLE INPUTS */}
            <Text style={{ fontWeight: "700" }}>Date</Text>
            <View
              style={{
                marginTop: 6,
                backgroundColor: "#f2f3f5",
                borderRadius: 10,
                paddingHorizontal: 10,
                paddingVertical: 8,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <TouchableOpacity
  onPress={() => setShowDatePicker(true)}
  style={{ flex: 1 }}
>
  <Text>{date || "dd-mm-yyyy"}</Text>
</TouchableOpacity>

              <Ionicons name="calendar-outline" size={18} />
            </View>

            <Text style={{ marginTop: 12, fontWeight: "700" }}>Time</Text>
            <View
              style={{
                marginTop: 6,
                backgroundColor: "#f2f3f5",
                borderRadius: 10,
                paddingHorizontal: 10,
                paddingVertical: 8,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <TouchableOpacity
  onPress={() => setShowTimePicker(true)}
  style={{ flex: 1 }}
>
  <Text>{time || "--:--"}</Text>
</TouchableOpacity>

              <Ionicons name="time-outline" size={18} />
            </View>

            <Text style={{ marginTop: 12, fontWeight: "700" }}>
              Description
            </Text>

            <View
              style={{
                marginTop: 6,
                backgroundColor: "#f2f3f5",
                borderRadius: 10,
                padding: 10,
              }}
            >
              <TextInput
                placeholder="Enter follow-up details..."
                value={desc}
                onChangeText={setDesc}
                multiline
                style={{ minHeight: 70 }}
              />
            </View>

            <View style={{ flexDirection: "row", marginTop: 16 }}>
              <TouchableOpacity
                onPress={() => setShowAddModal(false)}
                style={{
                  flex: 1,
                  borderRadius: 10,
                  paddingVertical: 10,
                  borderWidth: 1,
                  borderColor: "#e5e7eb",
                  alignItems: "center",
                  marginRight: 10,
                }}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setFollowups((prev) => [
                    ...prev,
                    {
                      id: Date.now(),
                      date,
                      time,
                      text: desc,
                      done: false,
                    },
                  ]);

                  setDate("");
                  setTime("");
                  setDesc("");
                  setShowAddModal(false);
                }}
                style={{
                  flex: 1,
                  borderRadius: 10,
                  paddingVertical: 10,
                  backgroundColor: "#020617",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>
                  Add Follow-up
                </Text>
              </TouchableOpacity>
            </View>
          </View>
           {/* 👇 ADD THESE TWO PICKERS HERE 👇 */}
    {showDatePicker && (
      <DateTimePicker mode="date" value={new Date()} onChange={onChangeDate} />
    )}

    {showTimePicker && (
      <DateTimePicker mode="time" value={new Date()} onChange={onChangeTime} />
    )}
        </View>
      )}
    </View>
  );
}
