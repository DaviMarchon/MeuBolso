import React from 'react';
import { Text,View } from 'react-native';
import { NavigationContainer,DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../contexts/AuthContext';
import { TransactionProvider } from '../contexts/TransactionContext';
import { configured } from '../services/supabase';
import { Loading,Button,colors,s } from '../components/ui';
import AuthScreen from '../screens/AuthScreen';
import Dashboard from '../screens/Dashboard';
import Transactions from '../screens/Transactions';
import TransactionForm from '../screens/TransactionForm';
import Profile from '../screens/Profile';
const Stack=createNativeStackNavigator(), Tab=createBottomTabNavigator();
function Tabs(){return <Tab.Navigator screenOptions={{headerTintColor:colors.dark,tabBarActiveTintColor:colors.green,tabBarInactiveTintColor:colors.muted,tabBarLabelStyle:{fontSize:12,fontWeight:'700'}}}><Tab.Screen name="Início" component={Dashboard} options={{tabBarIcon:({color})=><Text style={{color,fontSize:23}}>⌂</Text>}}/><Tab.Screen name="Lançamentos" component={Transactions} options={{tabBarIcon:({color})=><Text style={{color,fontSize:22}}>≡</Text>}}/><Tab.Screen name="Perfil" component={Profile} options={{tabBarIcon:({color})=><Text style={{color,fontSize:22}}>●</Text>}}/></Tab.Navigator>;}
export default function RootNavigator(){const {session,loading,error,retry}=useAuth();if(!configured)return <View style={[s.page,s.center]}><Text style={s.title}>Configure o Supabase</Text><Text style={s.subtitle}>Copie .env.example para .env, preencha a URL e a chave pública e reinicie o Expo. Consulte o README.</Text></View>;if(loading)return <Loading/>;if(error)return <View style={[s.page,s.center]}><Text style={s.error}>{error}</Text><Button title="Tentar novamente" onPress={retry}/></View>;
 return <NavigationContainer theme={{...DefaultTheme,colors:{...DefaultTheme.colors,background:colors.bg,primary:colors.green}}}>{session?<TransactionProvider key={session.user.id} userId={session.user.id}><Stack.Navigator key="private"><Stack.Screen name="Principal" component={Tabs} options={{headerShown:false}}/><Stack.Screen name="Formulario" component={TransactionForm} options={{title:'Lançamento'}}/></Stack.Navigator></TransactionProvider>:<Stack.Navigator key="public" screenOptions={{headerShown:false}}><Stack.Screen name="Login" component={AuthScreen}/><Stack.Screen name="Cadastro" component={AuthScreen}/></Stack.Navigator>}</NavigationContainer>;
}
