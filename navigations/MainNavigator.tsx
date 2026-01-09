import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import WelcomeScreen from "../screens/WelcomeScreen";
import ListaLocalScreen from "../screens/ListaLocalScreen";
import ImcScreen from "../screens/ImcScreen";
import TransformacionScreen from "../screens/TransformacionScreen";
import ListaExternaScreen from "../screens/ListaExternaScreen";


const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MyStack(){
    return(
        <Stack.Navigator>
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }}/>
            <Stack.Screen name="Tab" component={MyTab}/>
        </Stack.Navigator>
    )
}

function MyTab(){
    return(
        <Tab.Navigator>
            <Tab.Screen name="Imc" component={ImcScreen}/>
            <Tab.Screen name="Transformar" component={TransformacionScreen}/>
            <Tab.Screen name="Local" component={ListaLocalScreen}/>
            <Tab.Screen name="Externa" component={ListaExternaScreen}/>
        </Tab.Navigator>
    )
}

export default function MainNav(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}