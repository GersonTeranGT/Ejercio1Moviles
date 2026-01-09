import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { NavigationContainer } from "@react-navigation/native";

import WelcomeScreen from "../screens/WelcomeScreen";
import FormularioScreen from "../screens/TransformacionScreen";
import ImcScreen from "../screens/ImcScreen";

const Tabs = createBottomTabNavigator();
function MyTabs(){
    return (
        <Tabs.Navigator initialRouteName="Formulario">
            <Tabs.Screen name="Welcome" component={WelcomeScreen}/>
            <Tabs.Screen name="Formulario" component={FormularioScreen}/>
            <Tabs.Screen name="IMC" component={ImcScreen}/>
        </Tabs.Navigator>
    )
}

export default function BottomTab(){
    return(
        <NavigationContainer>
            <MyTabs/>
        </NavigationContainer>
    )
}