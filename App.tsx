import React from 'react';import {QueryClient,QueryClientProvider} from '@tanstack/react-query';import {StatusBar} from 'expo-status-bar';import {AuthProvider} from '@/context/AuthContext';import {RootNavigator} from '@/navigation/RootNavigator';
const queryClient=new QueryClient({defaultOptions:{queries:{retry:1}}});
export default function App(){return <QueryClientProvider client={queryClient}><AuthProvider><StatusBar style="light"/><RootNavigator/></AuthProvider></QueryClientProvider>}
