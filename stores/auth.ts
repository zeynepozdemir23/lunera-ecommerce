import {defineStore} from 'pinia'
import type {User} from '~/types'
import {createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendPasswordResetEmail,updateProfile} from 'firebase/auth'
export const useAuthStore=defineStore('auth',()=>{
 const user=ref<User|null>(null),ready=ref(false),busy=ref(false)
 const loggedIn=computed(()=>!!user.value)
 async function hash(value:string){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));return Array.from(new Uint8Array(bytes)).map(x=>x.toString(16).padStart(2,'0')).join('')}
 function demoUsers():Record<string,{name:string;hash:string}>{try{return JSON.parse(localStorage.getItem('lunera-demo-users')||'{}')}catch{return {}}}
 async function login(email:string,password:string){
  busy.value=true;try{
   const firebase=useNuxtApp().$firebase
   if(firebase){const cred=await signInWithEmailAndPassword(firebase.auth,email,password);user.value={uid:cred.user.uid,name:cred.user.displayName||email.split('@')[0]||'Üye',email};return}
   const record=demoUsers()[email.toLowerCase()]
   if(!(email==='demo@lunera.test'&&password==='Demo1234')&&(!record||record.hash!==await hash(password)))throw new Error('E-posta veya şifre hatalı.')
   user.value={uid:'demo-'+email.toLowerCase(),email,name:record?.name||'Demo Kullanıcı'}
   localStorage.setItem('lunera-session',JSON.stringify(user.value))
  }finally{busy.value=false}
 }
 async function register(name:string,email:string,password:string){
  busy.value=true;try{const firebase=useNuxtApp().$firebase
   if(firebase){const cred=await createUserWithEmailAndPassword(firebase.auth,email,password);await updateProfile(cred.user,{displayName:name});user.value={uid:cred.user.uid,name,email};return}
   const records=demoUsers();if(records[email.toLowerCase()]||email==='demo@lunera.test')throw new Error('Bu e-posta zaten kayıtlı.')
   records[email.toLowerCase()]={name,hash:await hash(password)};localStorage.setItem('lunera-demo-users',JSON.stringify(records));await login(email,password)
  }finally{busy.value=false}
 }
 async function logout(){const firebase=useNuxtApp().$firebase;if(firebase)await signOut(firebase.auth);else localStorage.removeItem('lunera-session');user.value=null}
 async function reset(email:string){const firebase=useNuxtApp().$firebase;if(firebase)await sendPasswordResetEmail(firebase.auth,email);return !!firebase}
 async function rename(name:string){if(!user.value)return;const firebase=useNuxtApp().$firebase;if(firebase?.auth.currentUser)await updateProfile(firebase.auth.currentUser,{displayName:name});user.value={...user.value,name};if(!firebase)localStorage.setItem('lunera-session',JSON.stringify(user.value))}
 return {user,ready,busy,loggedIn,login,register,logout,reset,rename}
})
