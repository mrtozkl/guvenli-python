const out=$('#main'),pop=$('#popup'),fmt=n=>String(n).padStart(2,'0'),duration=l=>l.scenes.reduce((v,s)=>v+s[4],0),clock=s=>Math.floor(s/60)+':'+fmt(s%60);
const act=(a,t,cl='btn',ic='',dis=false)=>'<button class="'+cl+'" data-act="'+a+'" '+(dis?'disabled':'')+'>'+t+(ic?ico(ic,19):'')+'</button>';
const glossary=[
 ['Paket ve bağımlılık','Paket, bir işlevi kullanmak için kurulan yazılım bileşenidir. Çalışmak için gereksinim duyduğu diğer bileşenler bağımlılıklarıdır.'],
 ['Yazılım tedarik zinciri (supply chain)','Kodu yazan kişiden paketi dağıtan depoya ve üretimdeki uygulamaya kadar teslim sürecinin tamamıdır. Saldırgan bu adımlardan birini kullanarak zararlı bir bileşenin size ulaşmasını sağlayabilir.'],
 ['pip ve paket deposu','pip, Python paketlerini kurmaya yarayan araçtır. Paketlerin arandığı dizinler herkese açık veya kuruma özel olabilir.'],
 ['Dosya özeti (hash)','Dosya içeriğinden hesaplanan değerdir. Beklenen değeri güvenilir bir kayıttan alarak indirilen dosyayla karşılaştırın.'],
 ['Kilit dosyası','Aynı yazılım ortamını yeniden oluşturmak için gereken kesin paket sürümlerini ve kullanılan yönteme göre dosya özetlerini kaydeder.'],
 ['CI/CD ve bileşen envanteri','CI/CD kodun derlenmesi, test edilmesi ve yayımlanması gibi adımları otomatikleştirir. Yazılım bileşen listesi (SBOM) ise bir sürümde yer alan bileşenleri kaydeder.'],
 ['Notebook','Kod, metin ve kaydedilmiş çıktıları bir arada tutan etkileşimli çalışma defteridir. Tek bir hücre bile dosya okuyabilir veya ağ bağlantısı kurabilir.'],
 ['Sır ve erişim anahtarı','Parola, oturum belirteci veya bir hizmete erişim sağlayan özel değerlerdir. Kod veya rapor içinde paylaşılmamalıdır.'],
 ['Sentetik veri','Deneme amacıyla üretilmiş örnek veridir. Gerçek kayıtlardan türetildiğinde paylaşımdan önce gizlilik riskini ayrıca değerlendirin.'],
 ['Veri zehirleme','Modelin davranışını etkilemek amacıyla eğitim verisine kasıtlı olarak hatalı veya yönlendirici örnekler eklenmesi ya da kayıtların değiştirilmesidir.']
];
const vocab=()=>detail('Kısa sözlük',glossary.map(([t,d])=>'<b>'+t+'</b><p>'+d+'</p>').join(''),'book');
const rows=indexes=>indexes.map(i=>{let r=refs[i];return '<a class="linkrow" target="_blank" rel="noopener noreferrer" href="'+r[2]+'"><span><small>'+r[0]+'</small>'+r[1]+'</span>'+ico('link',17)+'</a>'}).join('');
const detail=(title,inside,icon='book')=>'<details class="panel"><summary>'+ico(icon)+title+ico('down',18)+'</summary><div class="detailtext">'+inside+'</div></details>';
const notes=l=>'<p>'+l.note+'</p><p>'+l.tip+'</p><h4>'+l.exampleTitle+'</h4><pre>'+l.example+'</pre>'+rows(l.sources);
const read=l=>l.scenes.map(([tag,t,desc])=>'<section><div class="eyebrow">'+tag+'</div><h3>'+t.replace('\n',' ')+'</h3><p>'+desc+'</p></section>').join('');
const summary=()=>'<div class="part">'+ico('exam',24)+'<div><b>Öz değerlendirme</b><p>10 soru · Başarı eşiği '+config.pass+'/100</p></div></div>';
function showModal(title,inner){let v=$('video');if(v)v.pause();
 $('#inside').innerHTML='<div class="modalhd"><h2 id="modTitle">'+title+'</h2><button class="close" data-act="close" aria-label="Kapat">'+ico('x',20)+'</button></div><div class="modalbody">'+inner+'</div>';
 if(!pop.open)pop.showModal();pop.scrollTop=0;$('.close').focus()
}
pop.addEventListener('click',e=>{if(e.target===pop)pop.close()});
function showHelp(){showModal('Yardım ve kayıt bilgisi','<h3>Nasıl ilerlerim?</h3><p>Çalışma alanınızı seçin. Her bölümde videoyu izleyin veya okuma modunu kullanın. Ardından kısa vakayı çözün. Güvenli seçimi bulana kadar yeniden deneyebilirsiniz. Bu denemeler sınav puanınızı etkilemez.</p><p>Videolar sessizdir. Türkçe anlatım ekranda yer alır. Oynatma hızını tarayıcının video menüsünden değiştirebilir, okuma modunda kendi hızınızda ilerleyebilirsiniz.</p><h3>Nasıl tamamlanır?</h3><p>Altı vaka sonrası 10 soruluk sınav açılır. Her doğru yanıt 10 puandır. Başarı eşiği '+config.pass+' puandır. Başarısız olursanız konuları gözden geçirip yeniden deneyebilirsiniz.</p><h3>Kayıt ve gizlilik</h3><p>Bu uygulama isim veya e-posta adresi istemez. Yanıtlarınız bu tarayıcı profilinde saklanır. Site verilerini temizlerseniz ilerlemeniz silinir. Ortak bilgisayarda işiniz bitince aşağıdaki sıfırlama seçeneğini kullanabilirsiniz.</p><p>Eğitim örneklerinde kurgusal veriler kullanılmıştır. İş veya okul projelerinde kendi güvenlik kurallarınızı da izleyin.</p>'+(S.r>=0?act('reset','Yerel ilerlemeyi sıfırla','btn alt','refresh'):''))}
function outline(){showModal('Eğitim içeriği','<p>Ortak konuları aynı sırayla izleyeceksiniz. Her bölümün sonunda seçtiğiniz role özel bir karar vereceksiniz.</p>'+lessons.map((l,i)=>'<div class="part">'+ico(l.icon,23)+'<div><b>'+fmt(i+1)+' &nbsp;'+l.title+'</b><p><small>'+l.topic+'</small></p></div><time>'+clock(duration(l))+'</time></div>').join('')+summary())}
function home(){
 let begun=S.r>=0,locked=false;
 return '<section class="hero"><div class="art">'+$('#hero').innerHTML+'</div><div class="kicker">'+ico('shield',21)+' Etkileşimli eğitim</div><h1>Güvenli Python<br>kullanımı</h1><p>Bir paketi kurmadan, modeli yüklemeden veya bir veri kümesini paylaşmadan önce riskleri nasıl fark edersiniz?</p><div class="meta"><span>'+ico('time')+'15–20 dk</span><span>'+ico('video')+'6 bölüm</span><span>'+ico('exam')+'10 soru</span></div></section>'+
 '<div class="select"><h2>'+(begun?'Eğitiminiz':'Çalışma alanınızı seçin')+'</h2><p>'+(begun?S.done+' / 6 vaka tamamlandı. '+(S.test?.ended?'Sınav sonucunuz hazır.':S.test?'Sınavınız devam ediyor.':'Kaldığınız yerden devam edebilirsiniz.'):'Her bölümün sonunda seçtiğiniz alandan bir örnekle güvenli kararı bulacaksınız.')+'</p></div>'+
 '<div class="roles" role="group" aria-label="Eğitim rolü">'+roles.map(([t,st,ic],i)=>'<button data-act="role-'+i+'" aria-pressed="'+(i===selection)+'" class="role" '+(locked&&i!==S.r?'disabled':'')+'><span class="sq">'+ico(ic,26)+'</span><span><b>'+t+'</b><small>'+st+'</small></span><span class="dot">'+(i===selection?ico('check',15):'')+'</span></button>').join('')+'</div>'+
 '<div class="between homebar"><span class="hint">'+ico('info',18)+'6 vaka &nbsp;·&nbsp; Sınavda geçme puanı '+config.pass+'/100</span>'+act('start',beginLabel(),'btn large','arrow',selection<0)+'</div>'
}
function beginLabel(){return selection===S.r&&S.r>=0?(S.test?.ended?'Sonucu görüntüle':S.done===6&&!S.test?'Sınava geç':'Devam et'):'Eğitime başla'}
function titleRow(caseMode=false){return '<div class="between headline"><div><div class="eyebrow">'+(caseMode?'Vaka':'Bölüm')+' '+fmt(S.i+1)+' / 06 &nbsp; · &nbsp; '+roles[S.r][0]+'</div><h1>'+lessons[S.i].title+'</h1></div>'+(caseMode?act('current','Bölüme dön','btn alt','book'):'<div class="tabs">'+['Video','Okuma modu'].map((n,k)=>{let active=S.mode===(k?'read':'video');return '<button data-act="'+(k?'read':'video')+'" aria-pressed="'+active+'" class="tab '+(active?'on':'')+'">'+ico(k?'book':'video',18)+n+'</button>'}).join('')+'</div>')+'</div>'}
function sidebar(){return '<aside class="side panel"><div class="between"><h2>İlerlemeniz</h2><span class="muted">'+S.done+' / 6 vaka</span></div><div class="meter"><span style="width:'+S.done/6*100+'%"></span></div><nav aria-label="Bölümler">'+lessons.map((l,i)=>'<button class="nav '+(i===S.i?'on':'')+'" data-act="lesson-'+i+'" '+(i===S.i?'aria-current="step"':'')+(i>S.done?' disabled':'')+'><span class="num '+(i<S.done?'ok':'')+'">'+(i<S.done?ico('check',17):fmt(i+1))+'</span>'+l.title+(i>S.done?ico('lock',15):'')+'</button>').join('')+act('final','<span class="num">'+ico('exam',18)+'</span>'+(S.test?.ended?'Sınav sonucu':'Öz değerlendirme'),'nav final',S.done===6?'arrow':'lock',S.done!==6)+'</nav></aside>'}
function lesson(){
 let l=lessons[S.i],video=S.mode==='video';
 const startCase=act('case',video?'Vakaya geç':'Okudum, vakaya geç','btn','arrow');
 let body=video?'<div class="player"><video controls controlslist="nodownload" playsinline preload="metadata" aria-label="'+l.title+' • Sessiz, Türkçe ekran anlatımı" poster="'+('media/cover-'+(S.i+1)+'.jpg')+'"></video><div class="between strip"><span class="hint">'+ico('video',18)+'Sessiz video · Türkçe ekran anlatımı</span>'+(S.seen[S.i]?startCase:'<span class="hint">Video sonunda vaka açılır.</span>')+'</div></div>':'<article class="panel read">'+read(l)+'<div class="between strip">'+act('video','Videoya dön','quiet','video')+startCase+'</div></article>';
 return titleRow()+'<div class="course"><div>'+body+detail('Uygulama notları ve kaynaklar',notes(l))+vocab()+'</div>'+sidebar()+'</div>'
}
function bindVideo(play){
 let v=$('video');if(!v)return;const i=S.i;let last=S.t[i];
 v.onloadedmetadata=()=>{if(S.t[i]>0&&S.t[i]<v.duration-1)v.currentTime=S.t[i]};
 v.onerror=()=>{warn('Video bu tarayıcıda açılamadı. Aynı içeriğe okuma modundan ulaşabilirsiniz.')};
 v.onpause=()=>{capture();save()};
 v.ontimeupdate=()=>{if(Math.abs(v.currentTime-last)>8){capture();last=v.currentTime;save()}};
 v.onended=()=>{if(i!==S.i||S.view!=='lesson')return;S.seen[i]=1;S.t[i]=0;go('case')};
 v.src=movieSrc(i);if(play&&!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{})
}
function options(order,opts,current,practice=false){return '<div class="choices" role="group" aria-label="Yanıt seçenekleri">'+order.map((k,j)=>'<button class="choice '+(practice&&current===k?(k===0?'right':'wrong'):'')+'" aria-pressed="'+(k===current)+'" data-act="'+(practice?'pick':'answer')+'-'+k+'" '+(practice&&current===0?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+j)+'</span><span>'+opts[k]+'</span></button>').join('')+'</div>'}
function caseView(){
 const [title,desc,...a]=cases[S.i][S.r],done=attempt===0;
 let feedback=attempt<0?'':'<div role="status" tabindex="-1" class="feedback '+(done?'ok':'no')+'"><b>'+(done?'Güvenli kararı verdiniz.':'Bu seçim riskli. Başka bir seçenek deneyin.')+'</b>'+a[3]+'</div>';
 return titleRow(true)+'<div class="course"><article class="panel case"><div class="eyebrow">'+ico(roles[S.r][2],19)+'Karar anı</div><h2>'+title+'</h2><p class="prompt">'+desc+'</p>'+options(S.order[S.i],a,attempt,true)+feedback+(done?'<div class="actions">'+act('next',S.i<5?'Sonraki bölüme geç':S.test?'Sonucu görüntüle':'Sınava geç','btn','arrow')+'</div>':'')+'</article>'+sidebar()+'</div>'
}
function ready(){return '<div class="focus"><article class="panel score"><div class="eyebrow">'+ico('check')+'6 vaka tamamlandı</div><h1>Öz değerlendirme</h1><p>Her soru için tek bir seçenek işaretleyin. Göndermeden önce yanıtlarınızı değiştirebilirsiniz.</p><div class="part">'+ico('exam',24)+'<span>10 soru · Her doğru yanıt 10 puan</span></div><div class="part">'+ico('shield',24)+'<span>Geçme koşulu en az '+(config.pass/10)+' doğru ('+config.pass+'/100)</span></div><div class="part">'+ico('time',24)+'<span>Süre sınırı yok. Başarısız olursanız yeniden deneyebilirsiniz.</span></div><div class="actions">'+act('reviewAll','Konuları gözden geçir','btn alt','book')+act('begin','Sınavı başlat','btn','arrow')+'</div></article></div>'}
function quiz(){
 const t=S.test,j=S.loc,q=exam[t.ids[j]],count=t.a.filter(n=>n>=0).length;
 return '<div class="focus"><div class="between"><div><div class="eyebrow">Öz değerlendirme &nbsp; · &nbsp; '+S.tries+'. deneme</div><h1>Soru '+(j+1)+' / 10</h1></div><p class="small" role="status">'+count+' / 10 yanıtlandı</p></div><div class="meter"><span style="width:'+count*10+'%"></span></div><article class="panel quiz"><span class="hint">Bir seçenek işaretleyin.</span><h2>'+q[1]+'</h2>'+options(t.o[j],q.slice(2,6),t.a[j])+'<div class="actions">'+act('prev','Önceki','btn alt','back',!j)+'<div class="push"></div>'+(j<9?act('advance','Sonraki soru','btn','arrow',t.a[j]<0):count===10?act('submit','Sınavı bitir','btn','check'):act('empty','Boş soruya git','btn','arrow',false))+'</div></article><nav class="qnav" aria-label="Soru seçimi">'+t.a.map((a,k)=>'<button data-act="q-'+k+'" aria-label="Soru '+(k+1)+', '+(a<0?'boş':'yanıtlandı')+'" class="'+(j===k?'here':a>=0?'filled':'')+'" '+(j===k?'aria-current="step"':'')+'>'+(k+1)+'</button>').join('')+'</nav></div>'
}
function result(){
 let t=S.test,ok=passed(),pt=score(),miss=[...new Set(t.ids.filter((_,j)=>t.a[j]!==0).map(id=>lessons[exam[id][0]].title))];
 const review=t.ids.map((id,j)=>{let q=exam[id],good=t.a[j]===0;return '<details class="panel"><summary><span class="'+(good?'good':'bad')+'" aria-label="'+(good?'Doğru':'Yanlış')+'">'+ico(good?'check':'x',21)+'</span><span>'+(j+1)+'. '+q[1]+'</span>'+ico('down',18)+'</summary><div class="detailtext">'+(!good?'<p><b>Yanıtınız</b><br>'+q[t.a[j]+2]+'</p>':'')+'<b class="good">Doğru yanıt</b><p>'+q[2]+'</p><b>Gerekçe</b><p>'+q[6]+'</p>'+act('topic-'+q[0],lessons[q[0]].title,'quiet','book')+'</div></details>'}).join('');
 return '<div class="focus"><article class="panel score"><div class="line"><div class="stat" style="--value:'+pt+'%;--c:'+(ok?'#007863':'#b85219')+'"><b>'+pt+'</b><small>/ 100 puan</small></div><div><div class="eyebrow">Güvenli Python kullanımı</div><h1>'+(ok?'Eğitimi tamamladınız.':'Geçme puanına ulaşamadınız.')+'</h1><p>'+pt/10+' doğru · '+(10-pt/10)+' yanlış · Geçme puanı '+config.pass+'</p><p class="small">'+roles[S.r][0]+' · 6/6 vaka · '+S.tries+'. deneme · '+stamp()+'</p></div></div>'+
 (miss.length?'<div class="callout"><b>Tekrar önerilen konular</b><br>'+miss.join(' · ')+'</div>':'')+
 '<p style="margin-top:19px" class="small">Bu öz değerlendirme sonucu yalnızca size gösterilir.</p><div class="actions">'+act('print','Sonucu yazdır','btn alt','print')+act('reviewAll','Konu tekrarı','btn alt','book')+(!ok?act('retry','Yeniden dene','btn','refresh'):'')+'</div></article><div class="review"><h2>Yanıtlar ve açıklamalar</h2><p>Açıklamayı görmek için bir soruyu seçin.</p>'+review+'</div></div>'
}
function render(play=false){
 save();out.innerHTML=({home,lesson,case:caseView,ready,quiz,result})[S.view]();
 if(S.view==='lesson'&&S.mode==='video')bindVideo(play);
 if(S.view==='case'&&attempt>=0){$('.feedback').focus({preventScroll:true});$('.feedback').scrollIntoView({block:'nearest'});if(attempt===0)$('[data-act=next]').scrollIntoView({block:'nearest'})}
 else{window.scrollTo(0,0);out.focus({preventScroll:true})}
}
function setQuestion(n){if(n>=0&&n<10){S.loc=n;render()}}
function confirmBox(title,t,a,label){showModal(title,'<p>'+t+'</p><div class="actions">'+act('close','Vazgeç','btn alt')+act(a,label)+'</div>')}
function topics(){showModal('Konu tekrarı',lessons.map((l,j)=>detail((j+1)+'. '+l.title,'<div class="read">'+read(l)+'</div>'+notes(l),l.icon)).join(''))}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const [a,arg]=b.dataset.act.split('-'),n=Number(arg);
 const close=()=>pop.close();
 if(a==='close')return close();
 if(a==='outline')return outline();
 if(a==='resources')return showModal('Kaynaklar',vocab()+'<p style="margin-top:18px">Bağlantılar yeni sekmede açılır ve internet erişimi gerektirir. Eğitimi tamamlamak için bağlantıları açmanız gerekmez.</p>'+rows(refs.map((_,i)=>i)));
 if(a==='help')return showHelp();
 if(a==='home'){selection=S.r;return go('home')}
 if(a==='role'){selection=n;$$('.role').forEach((z,k)=>{z.setAttribute('aria-pressed',String(n===k));z.querySelector('.dot').innerHTML=k===n?ico('check',15):''});let btn=$('[data-act=start]');btn.disabled=false;btn.innerHTML=beginLabel()+ico('arrow',19);return}
 if(a==='start'){if(selection<0)return;if(S.r===selection)return navigate();if(S.r!==-1)return confirmBox('Çalışma alanı değiştirilsin mi?','Bu tarayıcıdaki mevcut ilerleme ve sınav sonucu silinecek. Yeni alanın ilk bölümünden başlayacaksınız.','change','Alanı değiştir');return startRole()}
 if(a==='change'){close();return startRole()}
 if(a==='reset')return confirmBox('İlerleme sıfırlansın mı?','Bu tarayıcıya kaydedilen ilerleme ve sınav sonucu kaldırılacak.','clear','Sıfırla');
 if(a==='clear'){close();dispose();S=blank();selection=-1;render();try{localStorage.removeItem(key)}catch{}return}
 if(a==='read'||a==='video'){S.mode=a;return go('lesson',a==='video')}
 if(a==='current')return openLesson(S.i);
 if(a==='lesson')return openLesson(n);
 if(a==='final'&&S.done===6)return navigate();
 if(a==='case'&&(S.mode==='read'||S.seen[S.i])){S.seen[S.i]=1;return go('case')}
 if(a==='pick'){attempt=n;if(n===0&&S.done===S.i)S.done++;return render()}
 if(a==='next'&&attempt===0)return S.i<5?openLesson(S.i+1,true):navigate();
 if(a==='reviewAll')return topics();
 if(a==='topic')return showModal(lessons[n].title,'<div class="read">'+read(lessons[n])+'</div>'+notes(lessons[n]));
 if(a==='begin')return startTest();
 if(a==='answer'){
 S.test.a[S.loc]=n;save();
 $$('.choice').forEach(z=>z.setAttribute('aria-pressed',String(b===z)));
 let count=S.test.a.filter(v=>v>=0).length;$('.focus [role=status]').textContent=count+' / 10 yanıtlandı';$('.meter span').style.width=count*10+'%';
 const next=$('[data-act=advance]');if(next)next.disabled=false;
 else if(count===10&&$('[data-act=empty]'))$('[data-act=empty]').outerHTML=act('submit','Sınavı bitir','btn','check');return
 }
 if(a==='q')return setQuestion(n);
 if(a==='advance')return setQuestion(S.loc+1);
 if(a==='prev')return setQuestion(S.loc-1);
 if(a==='empty')return setQuestion(S.test.a.indexOf(-1));
 if(a==='submit'&&!S.test.a.includes(-1))return confirmBox('Sınavı bitiriyor musunuz?','10 sorunun tamamını yanıtladınız. Gönderdiğinizde puanınız hesaplanır ve bu denemenin yanıtları kesinleşir.','finish','Yanıtları gönder');
 if(a==='finish'&&!S.test.a.includes(-1)){close();S.test.ended=Date.now();return go('result')}
 if(a==='retry'&&!passed())return confirmBox('Yeni deneme','10 farklı soruyla başlayacaksınız. Önceki yanıtların yerini yeni deneme alacak.','again','Sınavı başlat');
 if(a==='again'){close();return startTest()}
 if(a==='print')window.print()
});
$$('[data-icon]').forEach(el=>el.outerHTML=ico(el.dataset.icon,19));
render();
