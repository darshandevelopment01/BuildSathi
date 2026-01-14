import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SalesScreen from "../screens/SalesScreen";
import NewLeadScreen from "../screens/NewLeadScreen";
import LeadDetailsScreen from "../screens/LeadDetailsScreen";
import EnquiryFormScreen from "../screens/EnquiryFormScreen";
import RequirementFormScreen from "../screens/RequirementFormScreen";
import EnquiryDetailsScreen from "../screens/EnquiryDetailsScreen";
import QuotationScreen from "../screens/QuotationScreen";
export type SalesStackParamList = {
  SalesHome: undefined;
  NewLead: undefined;
};

const Stack = createNativeStackNavigator<SalesStackParamList>();

export default function SalesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SalesHome" component={SalesScreen} />
      <Stack.Screen name="NewLead" component={NewLeadScreen} />
      <Stack.Screen name="LeadDetails" component={LeadDetailsScreen} />
      <Stack.Screen name="EnquiryForm" component={EnquiryFormScreen} />
      <Stack.Screen name="RequirementForm" component={RequirementFormScreen}/>
      <Stack.Screen name="EnquiryDetails" component={EnquiryDetailsScreen} options={{ headerShown: false }}/>
      {/* 👇 ADD THIS LINE */}
      <Stack.Screen name="Quotation" component={QuotationScreen} />

    </Stack.Navigator>
  );
}
