import { Redirect } from "expo-router";
import React from "react";
// import {  View } from "react-native";
export default function Index() {
  return (
    <Redirect href="./Onboarding/Welcome" />
    // <Redirect href="./home" as Child />
  );
}
