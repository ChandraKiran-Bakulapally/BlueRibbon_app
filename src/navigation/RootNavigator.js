import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import AboutScreen from '../screens/AboutScreen';
import ServicesScreen from '../screens/ServicesScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import IndustriesScreen from '../screens/IndustriesScreen';
import IndustryDetailScreen from '../screens/IndustryDetailScreen';
import ContactScreen from '../screens/ContactScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function tabIcon(routeName, color, size) {
  const map = {
    Home: 'home-outline',
    Services: 'briefcase-outline',
    Industries: 'business-outline',
    About: 'information-circle-outline',
    Contact: 'mail-outline'
  };
  return <Ionicons name={map[routeName] || 'ellipse-outline'} size={size} color={color} />;
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerTitleAlign: 'center',
        tabBarIcon: ({ color, size }) => tabIcon(route.name, color, size),
        tabBarActiveTintColor: '#0A6B70',
        tabBarInactiveTintColor: '#7A8E95'
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Services" component={ServicesScreen} />
      <Tab.Screen name="Industries" component={IndustriesScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
      <Tab.Screen name="Contact" component={ContactScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} options={{ title: 'Service Detail' }} />
      <Stack.Screen name="IndustryDetail" component={IndustryDetailScreen} options={{ title: 'Industry Detail' }} />
    </Stack.Navigator>
  );
}
