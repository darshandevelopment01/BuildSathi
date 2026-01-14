// EnquiryDetailsScreen.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function EnquiryDetailsScreen({ navigation, route }: any) {
  const { enquiry } = route.params || {};

  const [activeTab, setActiveTab] = useState<"details" | "quotations">("details");

  // 👉 Dummy quotation list (exact UI like screenshot)
  const quotations = [
    {
      id: 1,
      variation: "Variation 1",
      number: "CN/25-26/QTN/001",
      estimated: "₹ 45,00,000",
      gst: "₹ 8,10,000",
      total: "₹ 45,00,000",
    },
    {
      id: 2,
      variation: "Variation 2",
      number: "CN/25-26/QTN/002",
      estimated: "₹ 62,00,000",
      gst: "₹ 11,16,000",
      total: "₹ 73,16,000",
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingTop: 40,
          padding: 14,
          borderBottomWidth: 1,
          borderColor: "#e5e7eb",
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} />
        </TouchableOpacity>

        <Text style={{ marginLeft: 10, fontSize: 18, fontWeight: "700" }}>
          Enquiry
        </Text>
      </View>

      {/* TOP TABS */}
      <View style={{ flexDirection: "row" }}>
        <View
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 10,
            borderBottomWidth: 2,
            borderColor: "#2563eb",
          }}
        >
          <Text style={{ fontWeight: "700", color: "#111" }}>Enquiry</Text>
        </View>

        <View
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 10,
            borderBottomWidth: 1,
            borderColor: "#e5e7eb",
          }}
        >
          <Text style={{ color: "#6b7280" }}>Follow-ups</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 14 }}>

        {/* NAME + STATUS */}
        <View
          style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
        >
          <Text style={{ fontSize: 18, fontWeight: "800" }}>
            {enquiry?.name || "John Smith"}
          </Text>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Text style={{ color: "#2563eb", fontWeight: "600" }}>Edit</Text>

            <View
              style={{
                backgroundColor: "#fef3c7",
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 8,
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Text style={{ color: "#92400e", fontWeight: "700" }}>Pending</Text>
              <Ionicons name="chevron-down" size={14} color="#92400e" />
            </View>
          </View>
        </View>

        {/* BASIC DETAILS (always visible header content) */}
        <InfoRow left="Project Type" right="Lead Type" lv="Residential" rv="Owner" />
        <InfoRow left="Site Name" lv="Xrbia Apartment" />
        <InfoRow
          left="Site Address"
          lv="B-12, Hill View Colony, Ring Road, Indore, Madhya Pradesh – 452001"
        />
        <InfoRow left="Lead Source" right="Lead Create Date" lv="Reference" rv="01/12/2025" />

        {/* CONTACT */}
        <SectionTitle title="Contact" />

        <Text style={{ marginTop: 2 }}>
          Phone  : <Text style={{ fontWeight: "700" }}>+91 9876897890</Text>
        </Text>

        <Text>
          Email  : <Text style={{ fontWeight: "700" }}>johnsmith@sample.com</Text>
        </Text>

        <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
          <ContactBtn icon="call-outline" label="Call" />
          <ContactBtn icon="logo-whatsapp" label="WhatsApp" green />
          <ContactBtn icon="mail-outline" label="Mail" />
        </View>

        {/* DETAILS / QUOTATIONS TABS */}
        <View
          style={{
            flexDirection: "row",
            marginTop: 18,
            borderRadius: 10,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: "#e5e7eb",
          }}
        >
          {/* DETAILS TAB */}
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setActiveTab("details")}>
            <SubTab title="Details" active={activeTab === "details"} />
          </TouchableOpacity>

          {/* QUOTATIONS TAB */}
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setActiveTab("quotations")}>
            <SubTab title="Quotations" active={activeTab === "quotations"} />
          </TouchableOpacity>
        </View>

        {/* ---------- RENDER CONTENT ---------- */}
        {activeTab === "details" ? (
          <>
            {/* PROJECT SPEC */}
            <SectionCard
              title="Project Type and Specifications"
              edit
              rows={[
                ["Building Type", "Independent House", "Built-Up Area", "2500 Sq.ft"],
                ["No. of Floors", "2", "Floor Structure", "G+1"],
              ]}
            />

            {/* TECH */}
            <SectionCard
              title="Technical Specification"
              rows={[
                ["Soil Type", "Black Cotton Soil", "Foundation Type", "RCC Footing"],
                ["Structure Type", "RCC Frame Structure", "Wall Type", "AAC Blocks"],
                ["Roof Type", "RCC Slab", "Flooring Type", "Vitrified Tiles"],
              ]}
            />

            {/* INFRA */}
            <SectionCard
              title="Infrastructure & Utilities"
              rows={[
                ["Water Source", "Municipal + Borewell", "Electricity", "State Electricity Board"],
                ["Sewerage System", "Septic Tank", "", ""],
              ]}
            />

            {/* ROOM */}
            <SectionTitle title="Room Requirement" />

            <View style={cardBox}>
              <Text style={{ color: "#6b7280" }}>Combination 1</Text>

              <RoomRow a="3" b="2" c="1" labels={["Bedrooms", "Bathrooms", "Kitchen"]} />
              <RoomRow a="2" b="1" c="2" labels={["Balconies", "Parking Spaces", "Quantity"]} />

              <Text style={{ marginTop: 10, color: "#6b7280" }}>Description</Text>

              <View style={greyField}>
                <Text>
                  Master bedroom with attached bathroom and walk-in closet. Two additional bedrooms
                  with shared bathroom.
                </Text>
              </View>
            </View>

            {/* NOTES */}
            <SectionTitle title="Additional Notes" />

            <View style={greyField}>
              <Text>
                Client prefers modern contemporary design with emphasis on natural lighting and
                ventilation. Vastu compliant layout required.
              </Text>
            </View>

            {/* COST */}
            <SectionTitle title="Cost Estimate" />

            <KeyValue label="Payment Terms" value="Stage Wise Payment / 50,40,10" />
            <KeyValue label="Quantity" value="2500" />
            <KeyValue label="Unit" value="Sq.ft" />
            <KeyValue label="Tax %" value="18" />
            <KeyValue label="Rate (₹)" value="₹ 1,800" />
            <KeyValue label="Basic Amount (₹)" value="₹ 45,00,000" />

            <Divider />

            <KeyValue label="Estimated Cost" value="₹ 45,00,000" bold />
            <KeyValue label="GST (18%)" value="₹ 8,10,000" bold />

            <Divider />

            <KeyValue label="Grand Total" value="₹ 45,00,000" bold green />

            {/* FOOTER */}
            <View style={{ flexDirection: "row", marginTop: 18, gap: 10 }}>
              <FooterBtn label="Duplicate" icon="copy-outline" />

              <FooterBtn
                label="View Quote"
                icon="document-text-outline"
                blue
                onPress={() => navigation.navigate("Quotation", { enquiry })}
              />
            </View>
          </>
        ) : (
          /* -------- QUOTATIONS TAB CONTENT -------- */
          <>
            {quotations.map((q) => (
              <View key={q.id} style={{ marginTop: 16 }}>
                <Text style={{ fontWeight: "700" }}>#Quote {q.id}</Text>
                <Text>Variation {q.id}</Text>
                <Text style={{ marginTop: 6 }}>
                  Quotation No. : <Text style={{ fontWeight: "700" }}>{q.number}</Text>
                </Text>

                <KeyValue label="Estimated Cost" value={q.estimated} />
                <KeyValue label="GST (18%)" value={q.gst} />

                <KeyValue label="Grand Total" value={q.total} bold green />

                <Divider />
              </View>
            ))}
          </>
        )}

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

/* ---------- HELPERS (unchanged) ---------- */

const cardBox = {
  backgroundColor: "white",
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "#e5e7eb",
  padding: 12,
  marginTop: 6,
};

const greyField = {
  marginTop: 6,
  backgroundColor: "#f3f4f6",
  borderRadius: 10,
  padding: 10,
};

const InfoRow = ({ left, right, lv, rv }: any) => (
  <View style={{ marginTop: 12 }}>
    <View style={{ flexDirection: "row" }}>
      <View style={{ flex: 1 }}>
        <Text style={{ color: "#6b7280" }}>{left}</Text>
        <Text>{lv}</Text>
      </View>

      {right ? (
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#6b7280" }}>{right}</Text>
          <Text>{rv}</Text>
        </View>
      ) : null}
    </View>
  </View>
);

const SectionTitle = ({ title }: any) => (
  <Text style={{ marginTop: 22, fontWeight: "800", fontSize: 15 }}>{title}</Text>
);

const ContactBtn = ({ icon, label, green }: any) => (
  <TouchableOpacity
    style={{
      flex: 1,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 10,
      borderRadius: 10,
      gap: 6,
      backgroundColor: green ? "#dcfce7" : "#f3f4f6",
    }}
  >
    <Ionicons name={icon} size={16} color={green ? "#059669" : "#111"} />
    <Text style={{ color: green ? "#059669" : "#111" }}>{label}</Text>
  </TouchableOpacity>
);

const SubTab = ({ title, active }: any) => (
  <View
    style={{
      flex: 1,
      alignItems: "center",
      paddingVertical: 10,
      backgroundColor: active ? "#eef2ff" : "white",
    }}
  >
    <Text style={{ color: active ? "#2563eb" : "#111", fontWeight: "700" }}>{title}</Text>
  </View>
);

const SectionCard = ({ title, rows, edit }: any) => (
  <View style={{ marginTop: 20 }}>
    <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 6 }}>
      <Text style={{ fontWeight: "800" }}>{title}</Text>
      {edit && <Text style={{ color: "#2563eb", fontWeight: "600" }}>Edit</Text>}
    </View>

    <View style={cardBox}>
      {rows.map((r: any, i: number) => (
        <View key={i} style={{ flexDirection: "row", marginBottom: 10 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: "#6b7280" }}>{r[0]}</Text>
            <Text>{r[1]}</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{ color: "#6b7280" }}>{r[2]}</Text>
            <Text>{r[3]}</Text>
          </View>
        </View>
      ))}
    </View>
  </View>
);

const RoomRow = ({ a, b, c, labels }: any) => (
  <View style={{ flexDirection: "row", marginTop: 10 }}>
    {[a, b, c].map((val, i) => (
      <View
        key={i}
        style={{
          flex: 1,
          backgroundColor: "#f3f4f6",
          marginRight: i < 2 ? 8 : 0,
          borderRadius: 10,
          paddingVertical: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ fontWeight: "800" }}>{val}</Text>
        <Text>{labels[i]}</Text>
      </View>
    ))}
  </View>
);

const KeyValue = ({ label, value, bold, green }: any) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
    <Text style={{ fontWeight: bold ? "700" : "500" }}>{label}</Text>
    <Text style={{ fontWeight: bold ? "700" : "500", color: green ? "#059669" : "#111" }}>
      {value}
    </Text>
  </View>
);

const Divider = () => (
  <View style={{ height: 1, backgroundColor: "#e5e7eb", marginVertical: 12 }} />
);

const FooterBtn = ({ icon, label, blue, onPress }: any) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      flex: 1,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 12,
      gap: 6,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: blue ? "#2563eb" : "#d1d5db",
      backgroundColor: blue ? "#2563eb" : "#fff",
    }}
  >
    <Ionicons name={icon} size={16} color={blue ? "#fff" : "#111"} />
    <Text style={{ color: blue ? "#fff" : "#111", fontWeight: "700" }}>{label}</Text>
  </TouchableOpacity>
);
