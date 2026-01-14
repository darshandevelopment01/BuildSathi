import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import HeaderTabs from "../components/HeaderTabs";
import LeadCard, { Lead } from "../components/LeadCard";
import { Ionicons } from "@expo/vector-icons";

export default function SalesScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState("Leads");

  const leads: Lead[] = [
    {
      name: "John Smith",
      status: "won",
      details: [
        { label: "Project Type", value: "Residential" },
        { label: "Site Name", value: "Xrbia Apartmet" },
        { label: "Lead Type", value: "Owner" },
        { label: "Lead Source", value: "Reference" },
      ],
    },
    {
      name: "Sarah Johnson",
      status: "warm",
      details: [
        { label: "Project Type", value: "Commercial" },
        { label: "Site Name", value: "Lotus Complex" },
        { label: "Lead Type", value: "Builder" },
        { label: "Lead Source", value: "Website" },
      ],
    },
    {
      name: "Donald Trump",
      status: "Cold",
      details: [
        { label: "Project Type", value: "Commercial" },
        { label: "Site Name", value: "Emporium Mall" },
        { label: "Lead Type", value: "Builder" },
        { label: "Lead Source", value: "Expo" },
      ],
    },
  ];

  // 👉 Enquiry list
  const enquiries = [
    {
      id: 1,
      name: "John Smith",
      project: "Residential",
      site: "Xrbia Apartment",
      phone: "+91 9876897890",
      quotation: "CM/25-26/QT/143",
      status: "won",
    },
    {
      id: 2,
      name: "Mark Livingstone",
      project: "Row House",
      site: "Sunshine World",
      phone: "+91 8798678976",
      quotation: "CM/25-26/QT/142",
      status: "won",
    },
    {
      id: 3,
      name: "Ronnie Coleman",
      project: "Apartment",
      site: "Spires Tower",
      phone: "+91 7898678909",
      quotation: "CM/25-26/QT/141",
      status: "won",
    },
    {
      id: 4,
      name: "Albert Alphonso",
      project: "House",
      site: "Dream Home",
      phone: "+91 75546532134",
      quotation: "CM/25-26/QT/140",
      status: "won",
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        paddingTop: 40,
        paddingHorizontal: 16,
        backgroundColor: "#f9fafb",
      }}
    >
      <Text style={{ fontSize: 26, fontWeight: "800" }}>
        Contractor Manager
      </Text>

      {/* Tabs */}
      <HeaderTabs active={activeTab} onChange={setActiveTab} />

      {/* Search + Add */}
      <View style={{ flexDirection: "row", marginTop: 4, marginBottom: 8 }}>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#f1f5f9",
            borderRadius: 10,
            paddingHorizontal: 10,
          }}
        >
          <Ionicons name="search" size={18} color="#6b7280" />
          <TextInput
            placeholder="Search...."
            style={{ marginLeft: 6, flex: 1 }}
          />
        </View>

        {/* ADD BUTTON */}
        <TouchableOpacity
          style={{
            marginLeft: 10,
            backgroundColor: "#020617",
            borderRadius: 10,
            paddingHorizontal: 18,
            justifyContent: "center",
          }}
          onPress={() => {
            if (activeTab === "Enquiry") {
              navigation.navigate("EnquiryForm");
            } else {
              navigation.navigate("NewLead");
            }
          }}
        >
          <Text style={{ color: "white", fontWeight: "700" }}>+  Add</Text>
        </TouchableOpacity>
      </View>

      {/* BODY */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ⭐ Leads */}
        {activeTab === "Leads" &&
          leads.map((item) => <LeadCard key={item.name} item={item} />)}

        {/* ⭐ Enquiries */}
        {activeTab === "Enquiry" &&
          enquiries.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate("EnquiryDetails", { enquiry: item })
              }
            >
              <View
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 16,
                  padding: 14,
                  borderWidth: 1,
                  borderColor: "#e5e7eb",
                  marginBottom: 12,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ fontWeight: "800", fontSize: 16 }}>
                    {item.name}
                  </Text>

                  <View
                    style={{
                      backgroundColor: "#dcfce7",
                      paddingHorizontal: 14,
                      paddingVertical: 4,
                      borderRadius: 10,
                    }}
                  >
                    <Text style={{ color: "#047857", fontWeight: "700" }}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                <Text style={{ marginTop: 6 }}>
                  <Text style={{ color: "#6b7280" }}>Project Type  : </Text>
                  {item.project}
                </Text>

                <Text>
                  <Text style={{ color: "#6b7280" }}>Site Name     : </Text>
                  {item.site}
                </Text>

                <Text>
                  <Text style={{ color: "#6b7280" }}>Contact No.  : </Text>
                  {item.phone}
                </Text>

                <Text>
                  <Text style={{ color: "#6b7280" }}>Quotation No.: </Text>
                  {item.quotation}
                </Text>

                <View style={{ flexDirection: "row", marginTop: 12 }}>
                  <TouchableOpacity
                    style={{
                      flex: 1,
                      alignItems: "center",
                      paddingVertical: 10,
                      borderRightWidth: 1,
                      borderColor: "#e5e7eb",
                      flexDirection: "row",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <Ionicons name="call-outline" size={16} />
                    <Text>Phone</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={{
                      flex: 1,
                      alignItems: "center",
                      paddingVertical: 10,
                      flexDirection: "row",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <Ionicons
                      name="logo-whatsapp"
                      size={16}
                      color="#22c55e"
                    />
                    <Text
                      style={{ color: "#22c55e", fontWeight: "700" }}
                    >
                      WhatsApp
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
      </ScrollView>
    </View>
  );
}
