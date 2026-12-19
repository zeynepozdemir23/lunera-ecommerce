export const categoriesNav=[
 {name:'Yüzük',slug:'yuzuk',image:0},{name:'Kolye',slug:'kolye',image:1},{name:'Küpe',slug:'kupe',image:2},{name:'Bileklik',slug:'bileklik',image:3},{name:'Bilezik',slug:'bilezik',image:4},{name:'Halhal',slug:'halhal',image:5},{name:'Erkek',slug:'erkek',image:6},{name:'Çocuk',slug:'cocuk',image:7},{name:'Alyans',slug:'alyans',image:8},{name:'Tektaş',slug:'tektas',image:0},{name:'Düğün Seti',slug:'dugun-seti',image:10},{name:'Zincir',slug:'zincir',image:11}
]
export const giftLinks=[['yeni-yil','Yeni Yıl'],['dogum-gunu','Doğum Günü'],['yenidogan','Yenidoğan'],['evlilik-yildonumu','Evlilik Yıldönümü'],['dugun','Düğün Alışverişi'],['anneler-gunu','Anneler Günü'],['sevgililer-gunu','Sevgililer Günü'],['babalar-gunu','Babalar Günü']]
export const infoLinks=[
 ['yonetim-kurulu','Yönetim ve Ekip'],['vizyon-misyon','Vizyon ve Misyon'],['dunden-bugune','Dünden Bugüne'],['odullerimiz','Başarılarımız'],['is-ortaklari','İş Ortakları'],['insan-kaynaklari','İnsan Kaynakları'],['kurumsal-satis','Kurumsal Satış'],
 ['kvkk','KVKK Aydınlatma Metni'],['mesafeli-satis','Mesafeli Satış Sözleşmesi'],['kalite-cevre','Kalite ve Çevre Politikası'],['cerez-politikasi','Çerez Politikası'],['bilgi-toplumu','Bilgi Toplumu Hizmetleri'],['uyum-politikasi','Uyum Politikası'],
 ['odeme-secenekleri','Ödeme Seçenekleri'],['islem-rehberi','İşlem Rehberi'],['yuzuk-olcusu','Yüzük Ölçüsü Rehberi'],['pirlanta-degisim','Pırlanta Değişimi'],['adres-konum','Adres ve Konum'],['bakim-rehberi','Mücevher Bakımı']
]
export const footerGroups=[
 {title:'Lunera',links:[['/hakkimizda','Hakkımızda'],...infoLinks.slice(0,7).map(x=>['/bilgi/'+x[0],x[1]]),['/kampanyalar','Kampanyalar'],['/markalar','Markalar'],['/katalog','Katalog'],['/blog','Jurnal']]},
 {title:'Müşteri Hizmetleri',links:[['/hesabim','Hesabım'],['/siparis-takibi','Sipariş Takibi'],['/sss','Sıkça Sorulan Sorular'],['/iade','İptal ve İade'],...infoLinks.slice(13,17).map(x=>['/bilgi/'+x[0],x[1]]),['/site-haritasi','Site Haritası']]},
 {title:'Yasal',links:[['/gizlilik','Gizlilik Politikası'],['/kullanim-kosullari','Kullanım Koşulları'],...infoLinks.slice(7,13).map(x=>['/bilgi/'+x[0],x[1]])]},
 {title:'Bize Ulaşın',links:[['/iletisim','İletişim'],['/magazalar','Mağazalar'],['/sertifika','Dijital Sertifika'],['/bilgi/adres-konum','Adres ve Konum'],['/bilgi/bakim-rehberi','Mücevher Bakımı']]}
]
export const accountLinks=[['/hesabim','Profilim'],['/hesabim/siparisler','Siparişlerim'],['/hesabim/adresler','Adreslerim'],['/favoriler','Favorilerim'],['/hesabim/yorumlar','Yorumlarım']]
