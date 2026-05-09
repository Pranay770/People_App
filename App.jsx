import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./Components/Screens/LoginScreen";
import HomeScreen from "./Components/Screens/HomeScreen";
import DetailScreen from "./Components/Screens/DetailScreen";
import { ThemeProvider } from "./Components/context/ThemeContext";



const Stack = createNativeStackNavigator();

const App = () => {
  return (
      <ThemeProvider>
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="DetailScreen" component={DetailScreen} />

      </Stack.Navigator>
    </NavigationContainer>
    </ThemeProvider>
  );
};

export default App;