export default defineNuxtRouteMiddleware(()=>{if(import.meta.client&&useAuthStore().loggedIn)return navigateTo('/hesabim')})
