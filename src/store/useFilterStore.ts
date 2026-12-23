import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage,persist } from 'zustand/middleware';
import { Category } from '@/types/tutoring';
type FilterState={query:string;category:Category|'All';setQuery:(v:string)=>void;setCategory:(v:Category|'All')=>void;clear:()=>void};
export const useFilterStore=create<FilterState>()(persist((set)=>({query:'',category:'All',setQuery:(query)=>set({query}),setCategory:(category)=>set({category}),clear:()=>set({query:'',category:'All'})}),{name:'tutorhub:filter:v1',storage:createJSONStorage(()=>AsyncStorage)}));
