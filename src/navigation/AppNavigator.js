import { createNativeStackNavigator } from "@react-navigation/native-stack";

// General screens
import Avatrs from "../screens/Avatrs";
import Birthday from "../screens/Birthday";
import Email from "../screens/Email";
import Events from "../screens/Events";
import Hero from "../screens/Hero"; // Manifesto
import Home from "../screens/Home";
import Login from "../screens/Login";
import Otp from "../screens/Otp";
import Phone from "../screens/Phone";
import QRScanner from "../screens/QRScanner";

// Import host navigator
import HostNavigator from "./HostNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false, // keep UI clean like web app
      }}
    >
      {/* General routes */}
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Manifesto" component={Hero} />
      <Stack.Screen name="Events" component={Events} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Avatrs" component={Avatrs} />
      <Stack.Screen name="Birthday" component={Birthday} />
      <Stack.Screen name="Email" component={Email} />
      <Stack.Screen name="Otp" component={Otp} />
      <Stack.Screen name="Phone" component={Phone} />
      <Stack.Screen name="QRScanner" component={QRScanner} />

      {/* Nest host flow */}
      <Stack.Screen name="Host" component={HostNavigator} />
    </Stack.Navigator>
  );
}
