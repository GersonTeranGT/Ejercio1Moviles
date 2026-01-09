import { createStackNavigator } from "@react-navigation/stack";
import ListaLocalScreen from "../screens/ListaLocalScreen";
import ListaExternaScreen from "../screens/ListaExternaScreen";
import { NavigationContainer } from "@react-navigation/native";
import WelcomeScreen from "../screens/WelcomeScreen";

const Stack = createStackNavigator();

function MyStack() {
    return (
        <Stack.Navigator screenOptions={{
            headerStyle: {
                backgroundColor: "#ffb428ff"
            }
        }}>
            <Stack.Screen
                name="Welcome"
                component={WelcomeScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen name="Local" component={ListaLocalScreen} />
            <Stack.Screen name="Externo" component={ListaExternaScreen} />
        </Stack.Navigator>
    )

}

export default function StackNav() {
    return (
        <NavigationContainer>
            <MyStack />
        </NavigationContainer>
    )
}

