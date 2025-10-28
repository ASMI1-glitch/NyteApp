// App.js
import { NavigationContainer } from "@react-navigation/native";
import 'react-native-get-random-values'; // ✅ polyfill must be first
import AppNavigator from "./src/navigation/AppNavigator";


export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
