import type {ProductFilters} from '~/types'
export const subcategoryGroups:Record<string,string[]>={
 bileklik:['Zincir','Sade','Taşlı','Tasarım','Kişiselleştirilmiş','Suyolu','Charm','Şahmeran'],
 kolye:['Zincir','Sade','Taşlı','Tasarım','Kişiselleştirilmiş','Gerdanlık','Kolye Ucu'],
 kupe:['Halka','Sade','Taşlı','Tasarım','Tektaş','Sallantılı','Kıkırdak','Tragus','Helix'],
 yuzuk:['Tektaş','Beştaş','Sade','Taşlı','Tasarım','Serçe Parmak','Baget','Tamtur'],
 bilezik:['Ajda','Sade','Taşlı','Tasarım','Koleksiyon'],
 'dugun-seti':['Düğün','Mini Set'],
 erkek:['Yüzük','Bileklik','Kolye','Aksesuar'],
 cocuk:['Bileklik','Küpe','Kolye'],
 zincir:['Kolye','Bileklik','Gurmet','Örgü']
}
export const categoryNames:Record<string,string>={bileklik:'Bileklik',kolye:'Kolye',kupe:'Küpe',yuzuk:'Yüzük',bilezik:'Bilezik','dugun-seti':'Set',erkek:'Erkek',cocuk:'Çocuk',zincir:'Zincir'}
export function subcategoryLink(category:string,design:string,material?:string){return {path:'/kategori/'+category,query:{design,...(material?{material}:{})}}}
