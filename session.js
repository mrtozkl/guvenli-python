const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const config={pass:80};
const key='guvenli-python-progress-v1';
let closed=false,offline=false;
function warn(m){$('#status').textContent=m}
function blank(){return {v:1,r:-1,done:0,view:'home',i:0,mode:'video',seen:[0,0,0,0,0,0],t:[0,0,0,0,0,0],order:[],tries:0,form:[],test:null,loc:0}}
function restore(){
 try{
 let data=localStorage.getItem(key);
 const s=JSON.parse(data);if(s&&s.v===1&&Number.isInteger(s.r)&&s.r>=0&&s.r<3&&Number.isInteger(s.done)&&s.done>=0&&s.done<=6&&s.i>=0&&s.i<=Math.min(s.done,5)&&s.t.length===6&&s.seen.length===6&&s.order.length===6&&['home','lesson','case','ready','quiz','result'].includes(s.view)){
 const range=(x,hi,lo=0)=>Number.isInteger(x)&&x>=lo&&x<=hi;
 const perm=(o,len)=>Array.isArray(o)&&o.length===len&&new Set(o).size===len&&o.every(n=>range(n,len-1));
 if(!range(s.i,5)||!range(s.loc,9)||!range(s.tries,1000000)||!['video','read'].includes(s.mode)||!s.t.every(n=>range(n,60))||!s.seen.every(n=>range(n,1))||!s.order.every(a=>perm(a,3))||!Array.isArray(s.form)||![0,10].includes(s.form.length)||!s.form.every(n=>range(n,1)))return blank();
 if(s.done<6&&['quiz','ready','result'].includes(s.view))s.view='lesson';
 if(s.test){
 const t=s.test;
 if(s.done!==6||!s.tries||s.form.length!==10||t.ids.length!==10||new Set(t.ids).size!==10||!t.ids.every(n=>range(n,exam.length-1))||t.a.length!==10||!t.a.every(n=>range(n,3,-1))||!range(t.ended,8e15)||t.o.length!==10||!t.o.every(o=>perm(o,4)))return blank();
 s.view=t.ended?'result':'quiz'
 }else if(['quiz','result'].includes(s.view))s.view='ready';
 return s}
 }catch{}return blank()
}
function score(){return S.test.a.filter(n=>n===0).length*10}
function passed(){return !!S.test?.ended&&score()>=config.pass}
function save(){
 if(closed)return;
 try{localStorage.setItem(key,JSON.stringify(S));offline=false}catch{offline=true}
 $('#save').textContent=offline?'Bu oturumda ilerleme kalıcı olarak saklanamıyor.':'İlerleme yalnızca bu tarayıcıda saklanır.'
}
function closeSession(){capture();save();closed=true}
let S=restore(),selection=S.r,attempt=S.view==='case'&&S.done>S.i?0:-1;
window.addEventListener('pagehide',e=>{if(!e.persisted)closeSession();else{capture();save()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){$('video')?.pause();capture();save()}});
function shuffle(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor((i+1)*Math.random());[a[i],a[j]]=[a[j],a[i]]}return a}
function startRole(){const r=selection;S=blank();S.r=r;S.order=lessons.map(()=>shuffle([0,1,2]));go('lesson',true)}
function startTest(){
 if(S.done!==6||passed())return;
 if(!S.form.length)S.form=Array.from({length:exam.length/2},()=>Math.floor(Math.random()*2));
 let ids=shuffle(S.form.map((k,j)=>2*j+(k+S.tries)%2));
 S.tries++;S.test={ids,o:ids.map(()=>shuffle([0,1,2,3])),a:ids.map(()=>-1),ended:0};S.loc=0;go('quiz')
}
function stamp(){return new Date(S.test.ended).toLocaleString('tr-TR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function capture(){let v=$('video');if(v&&S.view==='lesson'&&Number.isFinite(v.currentTime)&&v.readyState>0)S.t[S.i]=v.ended?0:Math.floor(v.currentTime)}
function dispose(){let v=$('video');if(v){v.onpause=v.onended=v.ontimeupdate=v.onerror=v.onloadedmetadata=null;v.pause();v.removeAttribute('src');v.load()}}
function go(view,play=false){capture();dispose();attempt=-1;S.view=view;render(play)}
function openLesson(i,play=false){if(i<0||i>Math.min(5,S.done)||S.test&&!S.test.ended)return;
 capture();dispose();S.i=i;S.view='lesson';attempt=-1;render(play)}
function navigate(){if(S.test)go(S.test.ended?'result':'quiz');else if(S.done===6)go('ready');else openLesson(S.done,true)}
function movieSrc(i){return 'media/lesson-'+(i+1)+'.mp4?ses=2'}
