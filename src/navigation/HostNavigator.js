import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DigitalCard from "../screens/host/DigitalCard";
import FinalReview from "../screens/host/FinalReview";
import GuestDetails from "../screens/host/GuestDetails";
import GuestInfoForm from "../screens/host/GuestInfoForm";
import HostStep1 from "../screens/host/HostStep1";
import HostStep2 from "../screens/host/HostStep2";
import HostStep3 from "../screens/host/HostStep3";
import HostStep4 from "../screens/host/HostStep4";
import HostStep5 from "../screens/host/HostStep5";
import LoginHostPage from "../screens/host/LoginHostPage";
import Review from "../screens/host/Review";
import Table from "../screens/host/Table";
import QRScanner from "../screens/QRScanner";

const HostStack = createNativeStackNavigator();

export default function HostNavigator() {
  return (
    <HostStack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="HostStep1" // 👈 This makes HostStep1 load first
    >
      <HostStack.Screen name="HostStep1" component={HostStep1} />
      <HostStack.Screen name="LoginHostPage" component={LoginHostPage} />
      <HostStack.Screen name="FinalReview" component={FinalReview} />
      <HostStack.Screen name="HostStep2" component={HostStep2} />
      <HostStack.Screen name="HostStep3" component={HostStep3} />
      <HostStack.Screen name="HostStep4" component={HostStep4} />
      <HostStack.Screen name="HostStep5" component={HostStep5} />
      <HostStack.Screen name="Review" component={Review} />
      <HostStack.Screen name="GuestDetails" component={GuestDetails} />
      <HostStack.Screen name="DigitalCard" component={DigitalCard} />
      <HostStack.Screen name="GuestInfoForm" component={GuestInfoForm} />
      <HostStack.Screen name="Table" component={Table} />
            <HostStack.Screen name="QRScanner" component={QRScanner} />

    </HostStack.Navigator>
  );
}
