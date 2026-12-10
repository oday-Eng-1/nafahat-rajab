(function(){'use strict';
var K='nafahat_rajab_v1',$=function(s){return document.querySelector(s)};
var S={day:1,shown:{},done:{},fav:[],fs:1.35,dark:false};
try{var r=JSON.parse(localStorage.getItem(K));if(r)for(var k in r)S[k]=r[k]}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function ar(n){return Number(n).toLocaleString('ar-EG')}
var LB=['دعاء اليوم','دعاء إضافي','دعاء إضافي','دعاء للوالدين','دعاء للمغفرة والرحمة','دعاء للرزق والتوفيق','دعاء للمسلمين','دعاء ختامي'];
function cardAt(d,n){var i=d-1,P=function(a,o){return a[(i+(o||0))%a.length]};
 var c=[P(D.main),P(D.extra),P(D.extra,4),P(D.par),P(D.forg),P(D.riz),P(D.mus),P(D.clo)];
 if(n<c.length)return[LB[n],c[n]];
 var all=D.main.concat(D.extra,D.par,D.forg,D.riz,D.mus);return['دعاء إضافي',all[(n-c.length+d*5)%all.length]]}
function hij(){try{var o={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'}).formatToParts(new Date()).forEach(function(x){o[x.type]=x.value});return{m:+o.month,d:+o.day}}catch(e){return null}}
function isFav(t){return S.fav.some(function(f){return f.t===t})}
function copy(t,cb){function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();cb()}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(cb,fb);else fb()}
function mk(o,lab,list){var e=document.createElement('article');e.className='card';
 e.innerHTML='<h3></h3><p class="dua"></p><small></small><div class="acts"><button data-a="c">نسخ الدعاء</button><button data-a="s">مشاركة الدعاء</button><button data-a="f"></button></div>';
 e.children[0].textContent=lab;e.children[1].textContent=o.t;e.children[2].textContent=o.s;e._o=o;fb(e);return e}
function fb(e){e.querySelector('[data-a=f]').textContent=isFav(e._o.t)?'★ في المفضلة':'☆ أضف للمفضلة'}
function act(ev){var b=ev.target.closest('button[data-a]');if(!b)return;var e=b.closest('.card'),o=e._o,a=b.dataset.a;
 var txt=o.t+'\n('+o.s+')\n\n— نفحات رجب';
 if(a==='c')copy(txt,function(){b.textContent='تم النسخ ✓';setTimeout(function(){b.textContent='نسخ الدعاء'},1500)});
 if(a==='s'){if(navigator.share)navigator.share({title:'نفحات رجب',text:txt,url:location.href}).catch(function(){});else copy(txt+'\n'+location.href,function(){b.textContent='تم نسخ النص ✓';setTimeout(function(){b.textContent='مشاركة الدعاء'},1500)})}
 if(a==='f'){var i=-1;S.fav.forEach(function(f,j){if(f.t===o.t)i=j});if(i>=0)S.fav.splice(i,1);else S.fav.push(o);save();fb(e);if(!$('#favs').hidden)favs()}}
function render(){var d=S.day,n=S.shown[d]||1,L=$('#list');L.innerHTML='';
 for(var i=0;i<n;i++){var c=cardAt(d,i);L.appendChild(mk(c[1],c[0]))}
 $('#dt').textContent='اليوم '+ar(d)+' — '+D.titles[d-1];$('#di').textContent=D.intros[(d-1)%D.intros.length];$('#sel').value=d;
 var ok=S.done[d];$('#done').textContent=ok?'✓ أكملت قراءة اليوم':'أكملت قراءة اليوم';$('#done').classList.toggle('ok',!!ok);$('#msg').textContent='';prog();save()}
function prog(){var c=Object.keys(S.done).filter(function(k){return S.done[k]}).length;$('#pf').style.width=(c/30*100)+'%';$('#pt').textContent=ar(c)+' / '+ar(30)}
function favs(){var F=$('#fl');F.innerHTML='';if(!S.fav.length){F.innerHTML='<p class="msg">لم تضف أدعية بعد. اضغط «أضف للمفضلة» تحت أي دعاء.</p>';return}S.fav.forEach(function(o){F.appendChild(mk(o,'دعاء محفوظ'))})}
function view(v){['home','read','favs'].forEach(function(x){$('#'+x).hidden=x!==v});if(v==='read')render();if(v==='favs')favs();if(v==='home')home();window.scrollTo(0,0)}
function home(){var o=cardAt(S.day,0);$('#tp').textContent=o[1].t;prog()}
function more(){var d=S.day,n=S.shown[d]||1,c=cardAt(d,n);S.shown[d]=n+1;var e=mk(c[1],c[0]);$('#list').appendChild(e);save();e.scrollIntoView({behavior:'smooth',block:'start'})}
function go(d){S.day=Math.min(30,Math.max(1,d));render()}
var sel=$('#sel');for(var i=1;i<=30;i++){var op=document.createElement('option');op.value=i;op.textContent='اليوم '+ar(i)+' — '+D.titles[i-1];sel.appendChild(op)}
sel.onchange=function(){go(+sel.value)};
$('#list').onclick=act;$('#fl').onclick=act;
$('#more').onclick=more;
$('#prev').onclick=function(){var n=S.shown[S.day]||1;if(n>1){S.shown[S.day]=n-1;render()}else if(S.day>1)go(S.day-1)};
$('#done').onclick=function(){S.done[S.day]=!S.done[S.day];render();if(S.done[S.day])$('#msg').textContent=D.msgs[S.day%D.msgs.length]};
$('#go').onclick=function(){view('read')};
document.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){view(b.dataset.v)}});
function theme(){document.documentElement.dataset.theme=S.dark?'dark':'light';$('#th').textContent=S.dark?'☀️':'🌙';document.documentElement.style.setProperty('--fs',S.fs+'rem')}
$('#th').onclick=function(){S.dark=!S.dark;theme();save()};
$('#fp').onclick=function(){S.fs=Math.min(2,S.fs+.1);theme();save()};
$('#fm').onclick=function(){S.fs=Math.max(1.1,S.fs-.1);theme();save()};
$('#top').onclick=function(){window.scrollTo(0,0)};
window.addEventListener('scroll',function(){$('#top').hidden=window.scrollY<400},{passive:true});
var h=hij(),t=$('#today');
if(h&&h.m===7){t.textContent='اليوم '+ar(h.d)+' رجب';if(!localStorage.getItem(K))S.day=Math.min(30,h.d)}else t.textContent='ابدأ من اليوم الأول متى شئت';
theme();home();
})();
