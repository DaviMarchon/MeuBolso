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
function TabIcon({name, color}) {
  const stroke = {borderWidth:1.8, borderColor:color};
  const line = {height:2, backgroundColor:color, borderRadius:1};
  if (name === 'Perfil') return <View style={{width:24,height:24,alignItems:'center',justifyContent:'center',gap:2}}>
    <View style={[stroke,{width:9,height:9,borderRadius:5}]}/>
    <View style={[stroke,{width:19,height:9,borderTopLeftRadius:10,borderTopRightRadius:10,borderBottomLeftRadius:3,borderBottomRightRadius:3}]}/>
  </View>;
  if (name === 'Lançamentos') return <View style={[stroke,{width:19,height:22,borderRadius:4,paddingHorizontal:3,justifyContent:'center',gap:3}]}>
    <View style={line}/><View style={line}/><View style={[line,{width:6}]}/>
  </View>;
  return <View style={[stroke,{width:23,height:18,borderRadius:5,justifyContent:'center',alignItems:'flex-end'}]}>
    <View style={[stroke,{width:8,height:7,borderRadius:3,marginRight:-2,backgroundColor:colors.white}]}/>
  </View>;
}

function Tabs() {
  return <Tab.Navigator screenOptions={({route}) => ({
    headerShown:false,
    tabBarIcon:({color}) => <TabIcon name={route.name} color={color}/>,
    tabBarActiveTintColor:colors.green,
    tabBarInactiveTintColor:colors.muted,
    tabBarLabelStyle:{fontSize:12,fontWeight:'600'},
    tabBarStyle:{backgroundColor:colors.white,borderTopColor:colors.line},
  })}>
    <Tab.Screen name="Início" component={Dashboard}/>
    <Tab.Screen name="Lançamentos" component={Transactions}/>
    <Tab.Screen name="Perfil" component={Profile}/>
  </Tab.Navigator>;
}
export default function RootNavigator(){const {session,loading,error,retry}=useAuth();if(!configured)return <View style={[s.page,s.center]}><Text style={s.title}>Configure o Supabase</Text><Text style={s.subtitle}>Copie .env.example para .env, preencha a URL e a chave pública e reinicie o Expo. Consulte o README.</Text></View>;if(loading)return <Loading/>;if(error)return <View style={[s.page,s.center]}><Text style={s.error}>{error}</Text><Button title="Tentar novamente" onPress={retry}/></View>;
 return <NavigationContainer theme={{...DefaultTheme,colors:{...DefaultTheme.colors,background:colors.bg,primary:colors.green}}}>{session?<TransactionProvider key={session.user.id} userId={session.user.id}><Stack.Navigator key="private"><Stack.Screen name="Principal" component={Tabs} options={{headerShown:false}}/><Stack.Screen name="Formulario" component={TransactionForm} options={{title:'Lançamento',headerShadowVisible:false,headerTintColor:colors.green,headerStyle:{backgroundColor:colors.bg}}}/></Stack.Navigator></TransactionProvider>:<Stack.Navigator key="public" screenOptions={{headerShown:false}}><Stack.Screen name="Login" component={AuthScreen}/><Stack.Screen name="Cadastro" component={AuthScreen}/></Stack.Navigator>}</NavigationContainer>;
}
