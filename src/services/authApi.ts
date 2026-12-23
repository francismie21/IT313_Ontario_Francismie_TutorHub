import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '@/services/supabase';
const DEMO_KEY='tutorhub:demo-user:v1';
export async function signIn(email:string,password:string):Promise<{email:string}>{
 if(supabase){const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;return {email:data.user.email??email};}
 if(password.length<6)throw new Error('Please enter a password with at least 6 characters.');
 const user={email};await AsyncStorage.setItem(DEMO_KEY,JSON.stringify(user));return user;
}
export async function signUp(email:string,password:string):Promise<{email:string}>{
 if(supabase){const {data,error}=await supabase.auth.signUp({email,password});if(error)throw error;return {email:data.user?.email??email};}
 if(password.length<6)throw new Error('Password must have at least 6 characters.');
 const user={email};await AsyncStorage.setItem(DEMO_KEY,JSON.stringify(user));return user;
}
export async function signOut():Promise<void>{if(supabase){const {error}=await supabase.auth.signOut();if(error)throw error;}await AsyncStorage.removeItem(DEMO_KEY);}
export async function getCurrentUser():Promise<{email:string}|null>{
 if(supabase){const {data}=await supabase.auth.getSession();return data.session?.user.email?{email:data.session.user.email}:null;}
 const raw=await AsyncStorage.getItem(DEMO_KEY);return raw?JSON.parse(raw) as {email:string}:null;
}
