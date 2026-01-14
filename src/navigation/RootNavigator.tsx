import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import DashboardScreen from "../screens/DashboardScreen";
import SalesScreen from "../screens/SalesScreen";
import ProjectsScreen from "../screens/ProjectsScreen";
import PurchaseScreen from "../screens/PurchaseScreen";

import BottomTabBar from "../components/BottomTabBar";
import SalesStack from "./SalesStack";
export type RootTabParamList = {
  Dashboard: undefined;
  Sales: undefined;
  Projects: undefined;
  Purchase: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function RootNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }} tabBar={(p) => <BottomTabBar {...p} />}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      {/* <Tab.Screen name="Sales" component={SalesScreen} /> */}
      <Tab.Screen name="Sales" component={SalesStack} />
      <Tab.Screen name="Projects" component={ProjectsScreen} />
      <Tab.Screen name="Purchase" component={PurchaseScreen} />
    </Tab.Navigator>
  );
}
