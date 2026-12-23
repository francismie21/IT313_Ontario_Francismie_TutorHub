import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
import { getCurrentUser,signIn,signOut,signUp } from '@/services/authApi';
type User={email:string}|null;
type AuthValue={user:User;loading:boolean;login:(e:string,p:string)=>Promise<void>;register:(e:string,p:string)=>Promise<void>;logout:()=>Promise<void>};
const AuthContext=createContext<AuthValue|undefined>(undefined);
export function AuthProvider({children}:{children:React.ReactNode}){
 const [user,setUser]=useState<User>(null);const [loading,setLoading]=useState(true);
useEffect(() => {
  getCurrentUser()
    .then(setUser)
    .catch(() => setUser(null))
    .finally(() => setLoading(false));
}, []);
 const value=useMemo<AuthValue>(()=>({user,loading,login:async(e,p)=>setUser(await signIn(e,p)),register:async(e,p)=>setUser(await signUp(e,p)),logout:async()=>{await signOut();setUser(null);}}),[user,loading]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error('useAuth must be used inside AuthProvider');return value;}
