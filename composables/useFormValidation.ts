import type {FormErrors} from '~/types'
export function useFormValidation(){const errors=ref<FormErrors>({});function validate(fields:Record<string,string>,rules:Record<string,(value:string)=>string|undefined>){errors.value={};for(const [key,rule] of Object.entries(rules)){const error=rule(fields[key]||'');if(error)errors.value[key]=error}return !Object.keys(errors.value).length}return {errors,validate}}
export const required=(v:string)=>v.trim()?undefined:'Bu alan zorunludur.'
export const emailRule=(v:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?undefined:'Geçerli e-posta girin.'
export const passwordRule=(v:string)=>v.length>=8?undefined:'En az 8 karakter girin.'
