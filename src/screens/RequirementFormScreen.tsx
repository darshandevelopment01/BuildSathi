import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RequirementFormScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, backgroundColor: "#F6F7FB" }}>
      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingTop: 40,
          paddingHorizontal: 14,
          paddingBottom: 12,
          backgroundColor: "#fff",
          borderBottomWidth: 1,
          borderColor: "#E6E6E6",
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} />
        </TouchableOpacity>

        <Text style={{ marginLeft: 10, fontSize: 18, fontWeight: "700" }}>
          Requirement Form
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Card container */}
        <View style={{ padding: 12 }}>
          {/* CARD */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 16,
              padding: 14,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#EEE",
            }}
          >
            <Text style={{ fontWeight: "800", marginBottom: 6 }}>
              Project Type and Specifications
            </Text>

            {[
              "Project Type*",
              "Building Type*",
              "No.of Floors*",
              "Floors Structure*",
              "Built-Up Area*",
            ].map((label) => (
              <View key={label} style={{ marginTop: 10 }}>
                <Text style={{ fontWeight: "700" }}>{label}</Text>

                <TouchableOpacity
                  style={{
                    marginTop: 6,
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    height: 44,
                    paddingHorizontal: 10,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ color: "#9CA3AF" }}>{label}</Text>
                  <Ionicons name="chevron-down" size={18} color="#6b7280" />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* TECHNICAL SPEC */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 16,
              padding: 14,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#EEE",
            }}
          >
            <Text style={{ fontWeight: "800", marginBottom: 6 }}>
              Technical Specification
            </Text>

            {[
              "Soil Type*",
              "Foundation Type*",
              "Structure Type*",
              "Wall Type*",
              "Roof Type*",
              "Flooring Type*",
            ].map((label) => (
              <View key={label} style={{ marginTop: 10 }}>
                <Text style={{ fontWeight: "700" }}>{label}</Text>

                <TouchableOpacity
                  style={{
                    marginTop: 6,
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    height: 44,
                    paddingHorizontal: 10,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ color: "#9CA3AF" }}>{label}</Text>
                  <Ionicons name="chevron-down" size={18} color="#6b7280" />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* INFRA */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 16,
              padding: 14,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#EEE",
            }}
          >
            <Text style={{ fontWeight: "800", marginBottom: 6 }}>
              Infrastructure & Utilities
            </Text>

            {["Water Source*", "Electricity*", "Sewerage System*"].map(
              (label) => (
                <View key={label} style={{ marginTop: 10 }}>
                  <Text style={{ fontWeight: "700" }}>{label}</Text>

                  <TouchableOpacity
                    style={{
                      marginTop: 6,
                      backgroundColor: "#F3F4F6",
                      borderRadius: 10,
                      height: 44,
                      paddingHorizontal: 10,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Text style={{ color: "#9CA3AF" }}>{label}</Text>
                    <Ionicons
                      name="chevron-down"
                      size={18}
                      color="#6b7280"
                    />
                  </TouchableOpacity>
                </View>
              )
            )}
          </View>

          {/* ROOM REQUIREMENT */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 16,
              padding: 14,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#EEE",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <Text style={{ fontWeight: "800" }}>Room Requirement</Text>

              <TouchableOpacity
                style={{
                  borderWidth: 1,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 8,
                }}
              >
                <Text>+ Add Items</Text>
              </TouchableOpacity>
            </View>

            {/* room grid */}
            <View style={{ flexDirection: "row" }}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Text>Bedrooms</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    marginTop: 6,
                    height: 40,
                    paddingHorizontal: 8,
                  }}
                  keyboardType="numeric"
                />
              </View>

              <View style={{ flex: 1, marginLeft: 6 }}>
                <Text>Bathrooms</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    marginTop: 6,
                    height: 40,
                    paddingHorizontal: 8,
                  }}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={{ flexDirection: "row", marginTop: 8 }}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Text>Kitchen</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    marginTop: 6,
                    height: 40,
                    paddingHorizontal: 8,
                  }}
                />
              </View>

              <View style={{ flex: 1, marginLeft: 6 }}>
                <Text>Balconies</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    marginTop: 6,
                    height: 40,
                    paddingHorizontal: 8,
                  }}
                />
              </View>
            </View>

            <View style={{ flexDirection: "row", marginTop: 8 }}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Text>Parking Spaces</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    marginTop: 6,
                    height: 40,
                    paddingHorizontal: 8,
                  }}
                />
              </View>

              <View style={{ flex: 1, marginLeft: 6 }}>
                <Text>Quantity</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    marginTop: 6,
                    height: 40,
                    paddingHorizontal: 8,
                  }}
                />
              </View>
            </View>

            <Text style={{ marginTop: 10 }}>Descriptions</Text>
            <TextInput
              multiline
              style={{
                backgroundColor: "#F3F4F6",
                borderRadius: 10,
                marginTop: 6,
                height: 70,
                paddingHorizontal: 8,
                paddingTop: 8,
              }}
            />
          </View>

          {/* ADDITIONAL NOTES */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 16,
              padding: 14,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#EEE",
            }}
          >
            <Text style={{ fontWeight: "800" }}>Additional Notes</Text>

            <Text style={{ marginTop: 8 }}>
              Additional Notes / Special Requirements
            </Text>

            <TextInput
              multiline
              style={{
                backgroundColor: "#F3F4F6",
                borderRadius: 10,
                marginTop: 6,
                height: 110,
                paddingHorizontal: 10,
                paddingTop: 10,
              }}
            />
          </View>

          {/* COST ESTIMATE */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 16,
              padding: 14,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#EEE",
            }}
          >
            <Text style={{ fontWeight: "800" }}>Cost Estimate</Text>

            <Text style={{ marginTop: 10 }}>Payment Terms</Text>
            <TextInput
              style={{
                backgroundColor: "#F3F4F6",
                borderRadius: 10,
                height: 44,
                paddingHorizontal: 10,
                marginTop: 6,
              }}
            />

            {/* Quantity row */}
            <View style={{ flexDirection: "row", marginTop: 10 }}>
              <View style={{ flex: 1 }}>
                <Text>Quantity</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    height: 44,
                    paddingHorizontal: 10,
                    marginTop: 6,
                  }}
                />
              </View>

              <View style={{ width: 80, marginLeft: 8 }}>
                <Text>Unit</Text>
                <TextInput
                  value="Sq.ft"
                  editable={false}
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    height: 44,
                    paddingHorizontal: 10,
                    marginTop: 6,
                  }}
                />
              </View>

              <View style={{ width: 80, marginLeft: 8 }}>
                <Text>Tax %</Text>
                <TextInput
                  value="18"
                  editable={false}
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    height: 44,
                    paddingHorizontal: 10,
                    marginTop: 6,
                  }}
                />
              </View>
            </View>

            {/* RATE AND AMOUNT */}
            <View style={{ flexDirection: "row", marginTop: 10 }}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text>Rate (₹)</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    height: 44,
                    paddingHorizontal: 10,
                    marginTop: 6,
                  }}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text>Amount (₹)</Text>
                <TextInput
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 10,
                    height: 44,
                    paddingHorizontal: 10,
                    marginTop: 6,
                  }}
                />
              </View>
            </View>

            {/* COST SUMMARY BOX */}
            <View
              style={{
                marginTop: 10,
                backgroundColor: "#F8FAFF",
                padding: 12,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#E6E6E6",
              }}
            >
              {["Estimated Cost", "GST (18%)"].map((t) => (
                <View
                  key={t}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 3,
                  }}
                >
                  <Text>{t}</Text>
                  <Text>₹ 0</Text>
                </View>
              ))}

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 4,
                }}
              >
                <Text style={{ fontWeight: "800" }}>Grand Total</Text>
                <Text style={{ fontWeight: "800" }}>₹ 0</Text>
              </View>
            </View>
          </View>

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            style={{
              marginTop: 6,
              backgroundColor: "#020617",
              paddingVertical: 14,
              borderRadius: 12,
              marginBottom: 30,
            }}
          >
            <Text
              style={{
                color: "white",
                textAlign: "center",
                fontWeight: "700",
              }}
            >
              Submit
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
