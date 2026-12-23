const roles=[
["Yazılım geliştirme","Yazılım, altyapı ve CI/CD","code"],
["Model geliştirme","Veri bilimi ve analitik modeller","model"],
["Veri analizi","Raporlama ve görselleştirme","chart"]
];
const lessons=[
{title:"Paketin kaynağı",icon:"box",topic:"Yazılım tedarik zinciri",sources:[0,1,2],
scenes:[
["09.10   /   PROJE RAPORU","Bir paket daha\ngerekiyor.","Günlük raporun grafiği için yeni bir Python paketi önerildi. Bu paket de başka paketler kurabilir. Onların kodu hangi yetkilerle çalışacak?","chain",13],
["TEDARİK ZİNCİRİ SALDIRISI","Güven nerede\nkırılıyor?","Saldırgan, kullandığınız bir bileşene zararlı kod sokabilir. Ele geçirilen bir yayıncı hesabı, daha önce güvendiğiniz paketin yeni sürümünü de riskli hâle getirebilir.","supply",14],
["YAZIM TUZAĞI   /   TYPOSQUATTING","Harfler yer\ndeğiştirdi.","Önerilen ad ile onaylı kaydı karşılaştırın. Benzer yazılan bir paket sizi yanıltabilir. Adı, yayıncıyı, sürümü ve kaynağı doğrulamadan kurmayın.","typo",13],
["GERÇEK OLAY   /   ARALIK 2022","Aynı ad,\nfarklı kaynak.","Linux’ta pip ile kurulan bazı PyTorch gecelik sürümlerine aynı adlı zararlı bir bağımlılık girdi. Kararlı sürümler etkilenmedi. Özel paket adlarını dış depolarda aratmayın.","confusion",16]
],
note:"Bir paketin kendisi için kurduğu bileşenlere geçişli bağımlılık denir. Kurulum veya içe aktarma sırasında çalışan kod, sürecin erişebildiği dosyalara ve kimlik bilgilerine ulaşabilir. Bu yüzden inceleme, kullandığınız paketin alt bağımlılıklarını da kapsamalı.",
tip:"25–30 Aralık 2022’deki PyTorch olayında torchtriton adı iki depoda da vardı. Yanlış kaynaktaki paketin seçilmesi, bağımlılık karışıklığına (dependency confusion) örnektir. pip için --extra-index-url güvenli bir kaynak önceliği oluşturmaz. Özel adları koruyan, onaylı tek erişim noktasını kullanın.",
example:"Katalog   →   rapor-grafik   /   onaylı kaynak\nÖneri     →   rapor-garfik   /   kaynak belirsiz\nKarar     →   Kurulumu durdur ve kaydı doğrula.",
exampleTitle:"Kurgusal bir ad kontrolü"},
{title:"Güvenli kurulum",icon:"shield",topic:"Ortam, sürüm ve bütünlük",sources:[3,4,5,6],
scenes:[
["09.25   /   KURULUM","Ortamı\nsınırlandırın.","Onaylı Python sürümünü ve proje başına ayrı sanal ortamı kullanın. Sanal ortam paketleri ayırır. Zararlı kodun dosya ve ağ erişimini tek başına engellemez.","env",14],
["KİLİT DOSYASI","Hangi sürüm\nkurulacak?","Doğrudan ve geçişli tüm bağımlılıkların incelenmiş sürümlerini sabitleyin. Dosya özetlerini güvenilir bir kayıttan alın. Değişiklikleri ekip incelemesinden geçirin.","lockfile",13],
["BÜTÜNLÜK KONTROLÜ","Özet tutmuyorsa\ndurun.","Dosya özeti, indirilen içeriğin beklenen dosyayla eşleşip eşleşmediğini gösterir. Uyuşmazlıkta yeni özeti kopyalayıp geçmeyin. Kaynağı ve değişikliği inceletin.","hash",14],
["GÜNCELLEME   /   CI/CD","Yeni sürümü\nönce test edin.","Bileşen envanterini güncel tutun. Bilinen açıklar için tarama yapın. Düzeltmeyi test edin, kilit dosyasını onay alarak yenileyin ve geri dönüş planıyla yayımlayın.","release",14]
],
note:"Onaylı depo yapılandırmasını koruyun. TLS sertifika hatasında doğrulamayı kapatmayın. Platform ekibine başvurun. Geliştirme, test ve üretim erişimlerini ayırın. Derleme işine yalnızca görevi için gerekli izinleri verin.",
tip:"Aşağıdaki örnek, etkin proje ortamı ve sadece onaylı depoya erişen pip yapılandırması varsayar. Kilit dosyasında tüm bağımlılıklar tam sürüm ve güvenilir SHA-256 özetleriyle yer alır. --only-binary=:all: kaynak paketten derlemeyi engeller. Uygun wheel yoksa inceleme isteyin. Dosya eşleşmesi ve temiz tarama, kodun zararsız olduğunu garanti etmez.",
example:"python -m pip install --require-hashes --only-binary=:all: -r requirements.lock",
exampleTitle:"Teknik örnek · Gözden geçirilmiş kurulum"},
{title:"Notebook ve erişim",icon:"notebook",topic:"Hücreler, hesaplar ve sırlar",sources:[7,8,9],
scenes:[
["10.00   /   ORTAK ÇALIŞMA","Önce okuyun,\nsonra çalıştırın.","Bir çalışma arkadaşınız analiz defteri gönderdi. Notebook dosyası çalıştırılabilir kod içerir. Kaynağı doğrulayın ve her hücreyi çalıştırmadan inceleyin.","book",14],
["HÜCRE İNCELEMESİ","Bu hücre veriyi\nnereye taşıyor?","Paket kuran, dosya okuyan veya dışarı veri gönderen satırları bulun. Amacı belirsiz işlemleri durdurun. İnceleme için yetkili ekibe danışın.","cells",13],
["EN AZ YETKİ","Rapor sadece\nokuma yapıyor.","İşe özel, süreli ve salt okunur erişim isteyin. Yönetici hesabını ve üretim parolasını kullanmayın. Jupyter sunucusunu kimlik doğrulamasız paylaşmayın.","access",12],
["KİMLİK BİLGİLERİ","Anahtar kodda\nkalmasın.","Gizli değerleri onaylı sır yönetimi hizmetinden alın. Parolaları, erişim anahtarlarını ve oturum bağlantılarını deftere, kod deposuna veya günlüklere yazmayın.","vault",13]
],
note:"Jupyter’daki güven işareti, hücrelerin güvenlik incelemesinden geçtiğini göstermez. Çıktıları, dış bağlantıları, paket kurulumlarını ve çağrılan yerel dosyaları da inceleyin. Onaylı, kısıtlı çalışma alanında sentetik veriyle başlayın.",
tip:"Geçerli bir anahtar yanlışlıkla kayda girdiyse satırı silmek yeterli olmaz. Paylaşımı durdurun, olayı bildirin ve yetkili ekiple anahtarı derhal iptal edip yenileyin. Erişim kayıtlarını, sürüm geçmişini ve kopyaları olay sürecine göre inceletin.",
example:"[1]  Sentetik örneği oku      →  Amaçla uyumlu\n[2]  Hedefi belirsiz aktarım  →  DUR ve doğrula\n[3]  Grafik oluştur           →  Çıktıyı incele",
exampleTitle:"Defteri çalıştırmadan gözden geçirin"},
{title:"Model güvenliği",icon:"model",topic:"Model dosyaları ve veri kökeni",sources:[10,11,6,16],
scenes:[
["11.20   /   MODEL TESLİMİ","Bu dosyayı\naçalım mı?","Yeni sınıflandırma modeli mesaj eki olarak geldi. Dosyanın adı ve gönderenin tanıdık olması, hangi kodla üretildiğini veya sonradan değişip değişmediğini göstermez.","modelFile",13],
["PICKLE   /   JOBLIB","Yüklemek bile\nriskli olabilir.","Güvenilmeyen pickle ve joblib dosyaları yüklenirken kod çalışabilir. Sadece sonuçlara bakmak için bile yüklemeyin. Modelin onaylı kaydını isteyin.","danger",14],
["KÖKEN DOĞRULAMA","Kaydı dosyayla\neşleştirin.","Onaylı model deposunda üreticiyi, sürümü ve onay durumunu kontrol edin. Dosya özetini bağımsız güvenilir kayıtla karşılaştırın. Ortam ve kütüphane sürümlerini de doğrulayın.","registry",14],
["VERİ ZEHİRLEME RİSKİ","Sonuçlar neden\ndeğişti?","Eğitim verisindeki beklenmedik değişiklik model davranışını etkileyebilir. Kaynağı, etiketleri ve dağılımı kontrol edin. Sapma açıklanana kadar yayını bekletin.","drift",13]
],
note:"Kayıtlı model, eğitim verisi sürümü ve eğitim kodu arasında izlenebilir bir bağ kurun. Kaynağı belirsiz dosyayı biçim dönüştürmek için de yüklemeyin. Onaylı iş akışında, destekleniyorsa daha kısıtlı bir format değerlendirin. Her format için erişim ve kaynak sınırı uygulayın.",
tip:"Tek başına dağılım değişimi saldırı kanıtı değildir. Veri hattı hatası veya iş koşullarındaki bir değişim de etkili olabilir. Önceki sürümle karşılaştırın, bağımsız doğrulama verisini kullanın ve beklenmeyen değişikliği model sahibiyle inceleyin.",
example:"Model       metin-sinifi / v4\nVeri        onaylı anlık görüntü / 08\nDosya       özet eşleşti\nDoğrulama   bekliyor → üretime geçiş kapalı",
exampleTitle:"Kurgusal model kayıt özeti"},
{title:"Veri ve güvenli kod",icon:"database",topic:"Kişisel veri, sorgular ve paylaşım",sources:[12,13,14,9],
scenes:[
["13.40   /   RAPORLAMA","Kaç alan\ngerekiyor?","Bir etkinliğe katılan kişi sayısını bulmak için ad ve e-posta adresi gerekmez. Sadece gerekli alanları kullanın. Mümkünse veriyi kaynağında toplulaştırın.","table",13],
["GÜVENLİ SORGU","Girdiyi sorgudan\nayırın.","Filtre değerlerini SQL metnine eklemek sorgunun anlamını değiştirebilir. Değerleri sürücünün parametreleriyle bağlayın. Sütun adlarını önceden onaylı bir listeden seçin.","query",14],
["DOSYADAN GELEN GİRDİ","Hücre içeriği\nkod olmasın.","Bir dosyadan gelen formülü eval veya exec ile çalıştırmayın. Beklenen türü ve aralığı doğrulayın. Yalnızca önceden tanımladığınız işlemlere izin verin.","input",13],
["PAYLAŞIM ÖNCESİ","Çıktıyı yeniden\nkontrol edin.","Defter hücrelerini, kayıtlı çıktıları ve hata izlerini inceleyin. Kişisel verileri onaysız bulut, sohbet veya yapay zekâ hizmetlerine göndermeyin. Yetkili alıcıyı ve kanalı doğrulayın.","share",15]
],
note:"Testte sentetik veriyi tercih edin. Yetkili kullanımda bile veriyi amaçla sınırlandırın. Maskeleme veya toplulaştırma sonrasında küçük grupların bir kişiyi tanınabilir kılıp kılmadığını kontrol edin. Saklama ve imha için projenin veri saklama kurallarını izleyin.",
tip:"Örnekte etkinlik kodu, sorgu metninden ayrı bir değer olarak iletilir. ? işareti sqlite3 sürücüsüne özgü bir yer tutucudur. Kullandığınız sürücünün söz dizimini izleyin. Parametre bağlama, erişim yetkisini veya iş kuralı kontrolünü tek başına sağlamaz.",
example:'sql = "SELECT COUNT(*) FROM kayitlar WHERE kod = ?"\nsonuc = baglanti.execute(sql, (etkinlik_kodu,)).fetchone()',
exampleTitle:"Teknik örnek · Python sqlite3"},
{title:"Şüpheli olay bildirimi",icon:"alert",topic:"İlk müdahale ve güvenli dönüş",sources:[15,8,9],
scenes:[
["15.05   /   BEKLENMEYEN BAĞLANTI","Rapor çalışırken\nbir uyarı geldi.","Paket kurulumundan hemen sonra bilinmeyen bir ağ hedefi göründü. Tekrar deneyerek doğrulamaya çalışmayın. Güvenliyse kendi işleminizi durdurun ve hemen bildirin.","alert",14],
["İLK BİLDİRİM","Ne zaman,\nnerede, ne oldu?","Güvenlik sorununu projenin özel bildirim kanalına iletin. Saati, ortamı, paket adını, sürümü ve belirtiyi paylaşın. Kişisel veri, parola veya erişim anahtarı eklemeyin.","report",14],
["KANITLARI KORUMA","İzleri silmeyin.","Kayıtları koruyun. Sistemi kendiniz temizlemeyin. İzolasyon ve olası erişim anahtarı iptali için yetkili ekibin olay müdahale sürecini izleyin.","preserve",12],
["GÜVENLİ DÖNÜŞ","Yeniden başlama\nkararı","Etkilenen paketleri, modelleri ve işleri belirleyin. Yetkili ekiple doğrulanmış sürüme dönün, kontrolleri tekrarlayın ve ancak onaydan sonra çalışmayı sürdürün.","return",14]
],
note:"Şüpheyi bildirmek için kesin kanıt beklemeyin. Kendi yetkinizi aşan sistem, ağ veya üretim müdahalelerini yetkili ekibe bırakın. Etkilendiğini düşündüğünüz veri türlerini, ham verileri eklemeden açıklayın.",
tip:"Projenin güvenlik bildirim yöntemini ve sorumlu kişiyi önceden öğrenin. Kayıtları yalnızca yetkili talep ve onaylı güvenli yöntemle paylaşın. Aşağıdaki metin eğitim örneğidir.",
example:"15.05 · Analiz test ortamı · İş R-17\nrapor-grafik 2.1 kurulumu sonrası beklenmeyen ağ uyarısı aldım.\nİşi durdurdum. Kayıtlar korundu. Erişim etkisi henüz bilinmiyor.",
exampleTitle:"Kurgusal ilk bildirim örneği"}
];
