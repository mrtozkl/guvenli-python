// Her bölümde üç farklı çalışma alanı için birer vaka bulunur.
// İlk yanıt güvenli kararı temsil eder. Seçeneklerin sırası ekranda değişir.
const cases=[
[
["Yeni bakımcı","Kullandığınız bir komut satırı aracının yayıncısı değişmiş. Yeni sürüm beklenmedik iki paket daha kuruyor. Sürüm talebinde ne istersiniz?",
"Yayıncı değişiminin ve ek bağımlılıkların kaynağını incelerim.","Önceki sürümün test raporunu kabul ederim.","Proje adı aynıysa güncellemeyi birleştiririm.",
"Yayın hesabı el değiştirmiş veya ele geçirilmiş olabilir. Doğrulanmış proje duyurusu, sürüm farkı ve yeni bileşenleri birlikte kontrol edin."],
["Makale kodu","Bir araştırma makalesinin ekinde önerilen paket, ait olduğu projenin belgelerindeki addan tek harfle ayrılıyor. Ne yaparsınız?",
"Kurulumu bekletip bağımlılığı projenin doğrulanmış kaynaklarından denetlerim.","Makalenin yayımlandığı yere güvenip eki kurarım.","Her iki paketi farklı defterlerde denerim.",
"Araştırma ekindeki yazım hatası başka bir projeye yönlendirebilir. Kodu denemek bile paket çalıştırmaya yol açabilir."],
["Hızlı grafik","Bir forum, görselleştirme kütüphanesi için kişisel bir dosya paylaşım bağlantısı sunuyor. Nasıl ilerlersiniz?",
"Projenin resmi dağıtım kanalından uygun sürümü bulur ve doğrularım.","Dosya adına bakıp üreticiyi doğru kabul ederim.","Forum gönderisinin beğeni sayısına göre karar veririm.",
"Tanıdık dosya adları ve popüler bağlantılar yayın kaynağını doğrulamaz. Güvenilir kaynaktaki proje ve sürüm bilgilerini karşılaştırın."]
],[
["İki ayrı dizin","Özel bir Python bileşenini arayan kurulum aracı aynı adlı genel bir paket de buluyor. İşlem henüz başlamadı. Ne yaparsınız?",
"Özel adın yalnızca doğru kaynağa çözümlenmesini sağlarım.","Genel dizindeki paketin sürüm numarasına göre seçerim.","İki dizini sırayla yazıp ilkine güvenmeyi sürdürürüm.",
"Birden çok dizinde aynı ad bulunduğunda beklenmeyen kaynak seçilebilir. Adı belirlenmiş kaynağa bağlayın ve dosya özetlerini kontrol edin."],
["Tekrar üretilebilir deney","Bir deneyi altı ay sonra yeniden çalıştıracaksınız. Yazılım ortamı için ne saklarsınız?",
"Tüm bağımlılık sürümlerini, güvenilir özetleri ve Python sürümünü.","Sadece eğitim betiğinde gözüken import satırlarını.","Sanal ortamın klasör adını ve veri setinin boyutunu.",
"Ana bileşenler aynı kalsa bile alt paketler değişebilir. Ayrıca veri ve eğitim kodu sürümlerini de kaydedin."],
["Taşınan proje","Bir ekip arkadaşı tüm sanal ortam klasörünü e-postayla gönderdi. Aynı analizi kendi cihazınızda yapmak için hangi yolu seçersiniz?",
"Doğrulanmış sürüm listesinden temiz bir proje ortamı kurarım.","Klasörü ana Python dizinime kopyalarım.","Mevcut ortamların tamamındaki paketleri güncellerim.",
"Sanal ortamlar makineye özgü yollar içerebilir. İncelenmiş bileşenlerden yeni bir ortam oluşturmak, kaynağı belirsiz dosyaları devralmanızı önler."]
],[
["Ekran kaydı","Bir hata videosunda geliştirme sunucunuzun oturum bağlantısı görünüyor. Video ekip dışına iletilmiş. İlk tepkiniz nedir?",
"Paylaşımı sınırlar, bildirir ve ilgili oturumu geçersizleştiririm.","Videonun başlığını değiştirir ve kaldığım yerden devam ederim.","Sadece kendi kopyamda bağlantıyı bulanıklaştırırım.",
"Bağlantıda oturum belirteci bulunabilir. Paylaşılmış kopyalar geçerli kaldığından erişimi iptal edin, kayıtları inceletin ve güvenli bir kopya hazırlayın."],
["Ücretsiz hesaplama","Bir deney defteri tanımadığınız bir hizmete geçmiş veri dosyalarını yüklemek istiyor. Hangi kararı verirsiniz?",
"İşlemi bekletir, verinin kapsamını ve izin verilen hedefleri denetlerim.","Sadece bir örneklem gönderecek şekilde hücreyi çalıştırırım.","İstek arka planda olduğundan defteri olduğu gibi çalıştırırım.",
"Küçük bir örneklem bile hassas içerik taşıyabilir. Tanımlanmamış veri aktarımına izin vermeyin."],
["Paylaşılan gösterge paneli","Haftalık özet için bir defter yalnızca tablo okuyacak. Hangi erişimi istersiniz?",
"Gerekli görünümlere süreli okuma izni.","Tüm veri tabanına ortak bir yönetici hesabı.","Çalışma arkadaşımın sürekli açık oturumu.",
"Görev için okuma yeterliyse yazma yetkisini kapsam dışında tutun. Kendi kimliğinizle süreli erişim kullanın."]
],[
["Model sunucusu","İndirilen sinir ağı dosyasının özeti, dağıtım sisteminin beklediği değerden farklı. Hangi adımı atarsınız?",
"Dağıtımı durdurur, dosyayı ve sürüm kaydını sorumlusuna doğrulatırım.","Tahminler makul görünürse yeni değeri kaydederim.","Aynı dosyayı farklı adla yeniden yüklerim.",
"Farklı özet, farklı içeriğe işaret eder. Dosyayı onaylanmış kayda bağlayana kadar çalıştırmayın."],
["Dış katkılar","Açık bir görüntü veri kümesine binlerce etiket eklendi. Belirli bir sınıfta hata oranı aniden düştü. Nasıl ilerlersiniz?",
"Katkıların kaynağını inceleyip bağımsız veriyle sınıf bazında doğrularım.","Ortalama başarı arttığı için modeli yeni sürüm olarak işaretlerim.","Eski doğrulama verisini yeni kayıtlarla değiştiririm.",
"Artan başarı tek başına güvence vermez. Etiketlerin doğruluğunu ve eğitim verisiyle test verisinin karışıp karışmadığını kontrol edin."],
["Sınıflandırma aracı","Bir topluluk üyesi raporlarınızı etiketlemek için model.joblib dosyası gönderiyor. Sadece örnek çıktıyı görmek istiyorsunuz. Ne yaparsınız?",
"Yüklemeden önce güvenilir bir sürüm kaydı veya hazır örnek çıktı isterim.","Ana proje ortamımda yalnızca ilk örneği denerim.","Dosyayı metin dosyası olarak yeniden adlandırıp aynı yöntemle yüklerim.",
"joblib yüklemesi kod çalıştırabilir. Dosya adını değiştirmek bu davranışı engellemez."]
],[
["Sıralama sütunu","Bir web formu tabloyu hangi sütuna göre sıralayacağınızı belirliyor. Kullanıcıdan gelen sütun adını nasıl ele alırsınız?",
"Alanı önceden belirlenmiş sütun eşlemeleriyle sınırlarım.","Adı doğrudan sorgu metninin sonuna eklerim.","Adın uzunluğunu kontrol edip bütün sütunları açarım.",
"Sütun adı sorgunun yapısını değiştirir. Onaylı adlar arasında eşleme yapın ve filtre değerlerini ayrıca parametre olarak bağlayın."],
["Deney günlüğü","Başarısız bir denemenin ayrıntılarını destek ekibine göndereceksiniz. Hata izinde imzalı dosya bağlantıları var. Ne yaparsınız?",
"Bağlantıları ve hassas alanları çıkarıp hatayı örnek verilerle gösteririm.","Kayıtları olduğu gibi genel bir sorun kaydına yapıştırırım.","Bağlantıları kısaltıp aynı dosyada bırakırım.",
"İmzalı bağlantılar erişim yetkisi taşıyabilir. Sorunu yeniden üretmek için gerekli en az bilgiyi paylaşın."],
["Etkinlik özeti","Bir topluluk için etkinliklere göre katılım sayısını raporluyorsunuz. Hangi çıktıyı seçersiniz?",
"Etkinlik kodu ve sayı, küçük grupları kontrol ettikten sonra.","Kişi isimleri görünmeyen ancak e-postaları içeren ham tablo.","Tüm kayıtlar ve iletişim adresleriyle filtrelenmiş bir dosya.",
"Analizin amacı toplam sayılardır. Kişisel alanları almadan sayım yapın ve küçük gruplarda kişilerin ayırt edilemediğinden emin olun."]
],[
["Beklenmedik yayın","Yayın işiniz doğrulanmamış bir bağımlılıkla dış bağlantı denemesi yaptı. Nasıl ilerlersiniz?",
"Güvenliyse işi durdurur, özel güvenlik kanalına bildirir ve kayıtları korurum.","Kayıt dosyalarını silip tekrar denerim.","Hata kaybolana kadar farklı erişim anahtarlarıyla çalıştırırım.",
"Olay etkisini büyütmeden durdurmak ve kayıtları incelemeye açık tutmak gerekir. Şüpheyi bildirmek için kesin kanıt beklemeyin."],
["Şüpheli model","Bir modeli yüklerken beklenmeyen erişim uyarısı aldınız. İnceleme için ilk mesajınız ne içerir?",
"Zaman, ortam, model sürümü, uyarı ve aldığım ilk önlemler.","Tüm veri seti, yetki belirteci ve ham günlükler.","Yalnızca modeli üreten kişinin kimliği.",
"İlk bildirim olayı daraltacak bilgiler içermelidir. Özel erişim bilgileri ve gereksiz veriler yeni riskler doğurur."],
["Açık bağlantı","Kişisel bilgilerin yer aldığı bir raporun herkese açık olduğunu gördünüz. İlk adımınız nedir?",
"Yetkim varsa erişimi sınırlar, olayı bildirir ve geçmişi korurum.","Bütün erişim izlerini kaldırır, raporu yeniden oluştururum.","Başka birinin raporu indirdiğini doğrulayana kadar beklerim.",
"Yetki sınırlarınıza uyarak devam eden paylaşımı sınırlayın. Kimin neye eriştiğinin incelenebilmesi için kayıtları koruyun."]
]
];
