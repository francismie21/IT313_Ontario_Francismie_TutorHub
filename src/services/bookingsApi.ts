import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '@/services/supabase';
import { Booking } from '@/types/tutoring';
const LOCAL_KEY='tutorhub:demo-bookings:v1';
async function localRead():Promise<Booking[]>{const raw=await AsyncStorage.getItem(LOCAL_KEY);return raw?JSON.parse(raw) as Booking[]:[];}
export async function getBookings():Promise<Booking[]> {
 if(supabase){const {data,error}=await supabase.from('bookings').select('*').order('created_at',{ascending:false});if(error)throw error;return (data??[]) as Booking[];}
 return localRead();
}
export async function createBooking(input:{session_id:number;student_id:string;topic:string}):Promise<Booking>{
 if(supabase){const {data,error}=await supabase.from('bookings').insert(input).select().single();if(error)throw error;return data as Booking;}
 const rows=await localRead();if(rows.some(b=>b.session_id===input.session_id))throw new Error('You already booked this session.');
 const row:Booking={id:Date.now(),user_id:'demo-user',...input,checked_in:false,created_at:new Date().toISOString()};await AsyncStorage.setItem(LOCAL_KEY,JSON.stringify([row,...rows]));return row;
}
export async function cancelBooking(id:number):Promise<void>{
 if(supabase){const {error}=await supabase.from('bookings').delete().eq('id',id);if(error)throw error;return;}
 await AsyncStorage.setItem(LOCAL_KEY,JSON.stringify((await localRead()).filter(b=>b.id!==id)));
}
export async function setCheckedIn(id:number):Promise<void>{
 if(supabase){const {error}=await supabase.from('bookings').update({checked_in:true}).eq('id',id);if(error)throw error;return;}
 await AsyncStorage.setItem(LOCAL_KEY,JSON.stringify((await localRead()).map(b=>b.id===id?{...b,checked_in:true}:b)));
}
