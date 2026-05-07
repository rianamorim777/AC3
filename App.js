import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import FormScreen from './src/screens/FormScreen';

const Stack = createStackNavigator();

export default function App() {
  const [expenses, setExpenses] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#6200EE' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" options={{ title: 'Meus Gastos' }}>
          {(props) => <HomeScreen {...props} expenses={expenses} setExpenses={setExpenses} />}
        </Stack.Screen>
        <Stack.Screen name="Form" options={{ title: 'Novo Gasto' }}>
          {(props) => <FormScreen {...props} expenses={expenses} setExpenses={setExpenses} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
