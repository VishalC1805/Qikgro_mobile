import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "./Homescreen";
import Screen from "./Screen";

const Drawer = createDrawerNavigator();

const DrawerScreens = () => {
  return (
    <Drawer.Navigator initialRouteName="Home">
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="screen" component={Screen} />
    </Drawer.Navigator>
  );
};

export default DrawerScreens;
