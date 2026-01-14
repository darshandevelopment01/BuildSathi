import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function QuotationScreen({ navigation }: any) {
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
          Quotation
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 14 }}
      >
        {/* QUOTE NUMBER */}
        <Text style={{ fontWeight: "700" }}>
          #Quote No.- CN/25-26/QTN/001
        </Text>

        {/* NAME */}
        <Text style={{ marginTop: 14, fontSize: 18, fontWeight: "800" }}>
          John Smith
        </Text>

        {/* BASIC INFO */}
        <Row label1="Project Type" value1="Residential" label2="Lead Type" value2="Owner" />
        <Row label1="Site Name" value1="Xrbia Apartment" />
        <Row
          label1="Site Address"
          value1="B-12, Hill View Colony, Ring Road, Indore, Madhya Pradesh – 452001"
        />
        <Row
          label1="Lead Source"
          value1="Reference"
          label2="Lead Create Date"
          value2="01/12/2025"
        />

        <Divider />

        {/* CONTACT */}
        <Title text="Contact" />

        <Text style={{ marginTop: 4 }}>
          Phone : <Text style={{ fontWeight: "700" }}>+91 9876897890</Text>
        </Text>
        <Text>
          Email : <Text style={{ fontWeight: "700" }}>johnsmith@sample.com</Text>
        </Text>

        <Divider />

        {/* PROJECT SPEC */}
        <Title text="Project Type and Specifications" />

        <Two label1="Building Type" value1="Independent House" label2="Built-Up Area" value2="2500 Sq.ft" />
        <Two label1="No. of Floors" value1="2" label2="Floor Structure" value2="G+1" />

        {/* TECH */}
        <Title text="Technical Specification" />

        <Single label="Soil Type" value="Black Cotton Soil" />
        <Single label="Structure Type" value="RCC Frame Structure" />
        <Single label="Roof Type" value="RCC Slab" />

        {/* INFRA */}
        <Title text="Infrastructure & Utilities" />

        <Two
          label1="Water Source"
          value1="Municipal + Borewell"
          label2="Electricity"
          value2="State Electricity Board"
        />
        <Single label="Sewerage System" value="Septic Tank" />

        {/* ROOM REQUIREMENT */}
        <Title text="Room Requirement" />

        <View style={card}>
          <Text style={{ color: "#6b7280" }}>Combination 1</Text>

          <RoomRow values={["3", "2", "1"]} labels={["Bedrooms", "Bathrooms", "Kitchen"]} />
          <RoomRow values={["2", "1", "2"]} labels={["Balconies", "Parking Spaces", "Quantity"]} />

          <Text style={{ marginTop: 10, color: "#6b7280" }}>Description</Text>

          <View style={grey}>
            <Text>
              Master bedroom with attached bathroom and walk-in closet. Two additional bedrooms
              with shared bathroom.
            </Text>
          </View>
        </View>

        {/* NOTES */}
        <Title text="Additional Notes" />

        <View style={grey}>
          <Text>
            Client prefers modern contemporary design with emphasis on natural lighting and
            ventilation. Vastu compliant layout required.
          </Text>
        </View>

        {/* COST */}
        <Title text="Cost Estimate" />

        <Key label="Payment Terms" value="Stage Wise Payment / 50,40,10" />

        <Key label="Quantity" value="2500" />
        <Key label="Unit" value="Sq.ft" />
        <Key label="Tax %" value="18" />
        <Key label="Rate (₹)" value="₹ 1,800" />
        <Key label="Basic Amount (₹)" value="₹ 45,00,000" />

        <Divider />

        <Key bold label="Estimated Cost" value="₹ 45,00,000" />
        <Key bold label="GST (18%)" value="₹ 8,10,000" />

        <Divider />

        <Key bold green label="Grand Total" value="₹ 45,00,000" />

        {/* FOOTER BUTTONS */}
        <View style={{ flexDirection: "row", gap: 10, marginTop: 20, marginBottom: 24 }}>
          <FooterBtn label="Share Quote" />
          <FooterBtn  label="Confirm Quote" blue />
        </View>
      </ScrollView>
    </View>
  );
}

/* ---------- COMPONENTS ---------- */

const grey = {
  marginTop: 6,
  backgroundColor: "#f3f4f6",
  borderRadius: 10,
  padding: 10,
};

const card = {
  marginTop: 6,
  borderWidth: 1,
  borderColor: "#e5e7eb",
  borderRadius: 12,
  padding: 12,
};

const Divider = () => (
  <View style={{ height: 1, backgroundColor: "#e5e7eb", marginVertical: 12 }} />
);

const Title = ({ text }: any) => (
  <Text style={{ marginTop: 18, fontWeight: "800", fontSize: 15 }}>{text}</Text>
);

const Row = ({ label1, value1, label2, value2 }: any) => (
  <View style={{ marginTop: 10 }}>
    <View style={{ flexDirection: "row" }}>
      <View style={{ flex: 1 }}>
        <Text style={{ color: "#6b7280" }}>{label1}</Text>
        <Text>{value1}</Text>
      </View>

      {label2 ? (
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#6b7280" }}>{label2}</Text>
          <Text>{value2}</Text>
        </View>
      ) : null}
    </View>
  </View>
);

const Two = ({ label1, value1, label2, value2 }: any) => (
  <View style={{ flexDirection: "row", marginTop: 8 }}>
    <View style={{ flex: 1 }}>
      <Text style={{ color: "#6b7280" }}>{label1}</Text>
      <Text>{value1}</Text>
    </View>

    <View style={{ flex: 1 }}>
      <Text style={{ color: "#6b7280" }}>{label2}</Text>
      <Text>{value2}</Text>
    </View>
  </View>
);

const Single = ({ label, value }: any) => (
  <View style={{ marginTop: 8 }}>
    <Text style={{ color: "#6b7280" }}>{label}</Text>
    <Text>{value}</Text>
  </View>
);

const RoomRow = ({ values, labels }: any) => (
  <View style={{ flexDirection: "row", marginTop: 10 }}>
    {values.map((v: any, i: number) => (
      <View
        key={i}
        style={{
          flex: 1,
          backgroundColor: "#f3f4f6",
          borderRadius: 10,
          paddingVertical: 10,
          alignItems: "center",
          marginRight: i < 2 ? 8 : 0,
        }}
      >
        <Text style={{ fontWeight: "800" }}>{v}</Text>
        <Text>{labels[i]}</Text>
      </View>
    ))}
  </View>
);

const Key = ({ label, value, bold, green }: any) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
    <Text style={{ fontWeight: bold ? "800" : "500" }}>{label}</Text>
    <Text style={{ fontWeight: bold ? "800" : "500", color: green ? "#059669" : "#111" }}>
      {value}
    </Text>
  </View>
);

const FooterBtn = ({ icon, label, blue }: any) => (
  <TouchableOpacity
    style={{
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      paddingVertical: 12,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: blue ? "#2563eb" : "#d1d5db",
      backgroundColor: blue ? "#2563eb" : "#fff",
    }}
  >
    <Ionicons name={icon} size={16} color={blue ? "#fff" : "#111"} />
    <Text style={{ fontWeight: "700", color: blue ? "#fff" : "#111" }}>{label}</Text>
  </TouchableOpacity>
);
