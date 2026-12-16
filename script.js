(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,html=document.documentElement;
var fine=matchMedia('(pointer: fine)').matches;
var tv=/Tizen|Web0S|WebOS|SMART-?TV|BRAVIA|HbbTV|CrKey|AFT|Android TV|AppleTV|NetCast|VIDAA/i.test(navigator.userAgent)||/[?&]tv\b/.test(location.search)||(innerWidth>=1900&&!fine);
if(tv)html.classList.add('tv');else if(fine)document.body.classList.add('fine');
var ls={g:function(k){try{return localStorage.getItem(k)}catch(e){return null}},s:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var col='rgb(56,232,255)',themes=['','gold','red','green'];
function readCol(){col=getComputedStyle(html).getPropertyValue('--c').trim()||col}
function setTh(t){if(t)html.setAttribute('data-th',t);else html.removeAttribute('data-th');ls.s('th',t);readCol()}
if(ls.g('th'))setTh(ls.g('th'));else readCol();

/* boot */
var boot=$('#boot'),done=false,iv;
var L=['INIT J.A.R.V.I.S. CORE ...','LOADING NEURAL INTERFACE ... OK','MOUNTING HUD OVERLAY ... OK','CALIBRATING ARC REACTOR ... OK','USER: MOHAMED RAGAB // ACCESS GRANTED'];
function finish(){if(done)return;done=true;clearInterval(iv);boot.classList.add('off');setTimeout(function(){boot.parentNode&&boot.parentNode.removeChild(boot)},800);typed()}
var seen=null;try{seen=sessionStorage.getItem('b')}catch(e){}
if(rm||seen)finish();else{var i=0;iv=setInterval(function(){$('#bootlog').textContent+=L[i]+'\n';$('#bootbar').style.width=(++i/L.length*100)+'%';if(i>=L.length){clearInterval(iv);setTimeout(finish,500)}},380);boot.addEventListener('click',finish);try{sessionStorage.setItem('b',1)}catch(e){}}

/* typed subtitle */
function typed(){var T=['Management Information Systems.','Document Control & Archiving.','Learning Data Analysis.'],el=$('#typed');
if(rm){el.textContent=T[0];return}
var a=0,b=0,del=false;(function tick(){var t=T[a];el.textContent=t.slice(0,b);
if(!del&&b<t.length){b++;setTimeout(tick,70)}else if(!del){del=true;setTimeout(tick,1400)}
else if(b>0){b--;setTimeout(tick,35)}else{del=false;a=(a+1)%T.length;setTimeout(tick,300)}})()}

/* clock + scroll progress */
function p2(n){return(n<10?'0':'')+n}
setInterval(function(){var d=new Date();$('#clock').textContent=p2(d.getHours())+':'+p2(d.getMinutes())+':'+p2(d.getSeconds())},1000);
addEventListener('scroll',function(){$('#prog').style.width=(scrollY/((html.scrollHeight-innerHeight)||1)*100)+'%'},{passive:true});

/* reveal + counters */
function count(root){$$('[data-n]',root).forEach(function(c){var n=+c.getAttribute('data-n'),v=0,s=Math.max(1,n/40|0);var t=setInterval(function(){v=Math.min(n,v+s);c.textContent=v;if(v>=n)clearInterval(t)},30)})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);count(e.target);var hh=$('h2',e.target);if(hh)scramble(hh)})},{threshold:.15});$$('.rv').forEach(function(e){io.observe(e)})}
else{$$('.rv').forEach(function(e){e.classList.add('in')});count(document)}

/* cursor, parallax, tilt (pointer devices only) */
var m={x:-999,y:-999};
if(fine&&!tv){var cur=$('#cur');
addEventListener('pointermove',function(e){m.x=e.clientX;m.y=e.clientY;cur.style.transform='translate('+m.x+'px,'+m.y+'px)';
var r=$('.reactor').style;r.setProperty('--mx',(e.clientX/innerWidth-.5)*2);r.setProperty('--my',(e.clientY/innerHeight-.5)*2);
cur.classList.toggle('hov',!!e.target.closest('a,button,input,.panel'))});
$$('.panel').forEach(function(p){p.addEventListener('pointermove',function(e){var b=p.getBoundingClientRect();
p.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*8+'deg');p.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*8+'deg')});
p.addEventListener('pointerleave',function(){p.style.setProperty('--rx','0deg');p.style.setProperty('--ry','0deg')})})}

/* particle network (lighter on big screens / TVs) */
var cv=$('#bg'),x=cv.getContext('2d'),W,H,P=[],sc=(tv||innerWidth>2200)?2:1;
function rs(){W=cv.width=Math.round(innerWidth/sc);H=cv.height=Math.round(innerHeight/sc);var n=Math.min(tv?45:(innerWidth<700?36:90),W*H/(tv?9000:16000)|0);P=[];for(var k=0;k<n;k++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4})}
addEventListener('resize',rs);rs();
(function draw(){x.clearRect(0,0,W,H);x.fillStyle=x.strokeStyle=col;var mx=m.x/sc,my=m.y/sc;
for(var i=0;i<P.length;i++){var a=P[i];if(!rm){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
x.globalAlpha=.7;x.fillRect(a.x,a.y,2,2);
for(var j=i+1;j<P.length;j++){var b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){x.globalAlpha=(1-d/120)*.35;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
var dm=Math.hypot(a.x-mx,a.y-my);if(dm<170){x.globalAlpha=(1-dm/170)*.7;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(mx,my);x.stroke()}}
if(!rm)requestAnimationFrame(draw)})();

addEventListener('touchmove',function(e){var t=e.touches[0];m.x=t.clientX;m.y=t.clientY},{passive:true});
addEventListener('touchend',function(){m.x=m.y=-999});
if(!fine){var hn=$('.hint');if(hn)hn.textContent='Swipe to explore  |  tap Terminal for commands'}

/* terminal */
var term=$('#term'),out=$('#tout'),inp=$('#tin');
function say(t,c){var d=document.createElement('div');if(c)d.className=c;d.textContent=t;out.appendChild(d);out.scrollTop=out.scrollHeight}
function go(id){var e=document.getElementById(id);if(e)e.scrollIntoView()}
function openT(){term.hidden=false;var f=$('.cmds button');(tv||!fine?f:inp).focus();if(!out.children.length)say('J.A.R.V.I.S. ready. Type "help" or use the buttons.')}
function closeT(){term.hidden=true}
var CMD={
help:function(){say('about | skills | exp | contact | theme | clear | exit')},
about:function(){say('Management Information Systems graduate (Excellent). Document control, archiving, quality review.');go('about')},
skills:function(){say('Excel | Word | Document management | Archiving | Workflow organization | Windows');go('skills')},
exp:function(){say('Document Controller (2025) | Graduation project, team of 10 (2024)');go('exp')},
contact:function(){say('mohamedragab200121@gmail.com');go('contact')},
theme:function(a){var n=themes.indexOf(html.getAttribute('data-th')||'');var t=a==='cyan'?'':(themes.indexOf(a)>0?a:themes[(n+1)%themes.length]);setTh(t);say('theme: '+(t||'cyan'))},
clear:function(){out.textContent=''},exit:closeT};
function run(c,a){say('> '+c+(a?' '+a:''),'u');(CMD[c]||function(){say('unknown command: '+c)})(a)}
inp.addEventListener('keydown',function(e){if(e.key!=='Enter')return;if(inp.value.trim()){hist.push(inp.value.trim());hi=hist.length}var p=inp.value.trim().toLowerCase().split(/\s+/);inp.value='';if(p[0])run(p[0],p[1])});
$$('.cmds button').forEach(function(b){b.addEventListener('click',function(){run(b.getAttribute('data-c'))})});
$('#cmdBtn').addEventListener('click',openT);
term.addEventListener('click',function(e){if(e.target===term)closeT()});

/* keyboard + TV remote */
function move(dir){var list=term.hidden?$$('.top a,.top button,main a'):$$('#term button,#term input');
var i=list.indexOf(document.activeElement);list[(i+dir+list.length)%list.length].focus()}
function sections(){return[$('.hero')].concat($$('main section:not(.hero)'),[$('footer')])}
function step(dir){var s=sections(),cur=0;s.forEach(function(e,i){if(e.getBoundingClientRect().top<innerHeight*.4)cur=i});var n=Math.max(0,Math.min(s.length-1,cur+dir));s[n].scrollIntoView()}
addEventListener('keydown',function(e){
if(!done){finish();return}
var k=e.key,kc=e.keyCode,typing=document.activeElement===inp;
if(k==='Escape'||kc===10009||kc===461||k==='XF86Back'||(k==='Backspace'&&!typing)){if(!term.hidden){e.preventDefault();closeT()}return}
if(!typing&&(k==='/'||((k==='k'||k==='K')&&(e.ctrlKey||e.metaKey)))){e.preventDefault();openT();return}
if(typing)return;
if(k==='ArrowLeft'){e.preventDefault();move(-1)}else if(k==='ArrowRight'){e.preventDefault();move(1)}
else if(term.hidden&&k==='ArrowDown'){e.preventDefault();step(1)}else if(term.hidden&&k==='ArrowUp'){e.preventDefault();step(-1)}
else if(!term.hidden&&(k==='ArrowDown'||k==='ArrowUp')){e.preventDefault();move(k==='ArrowDown'?1:-1)}});

/* v2.2 extras */
var CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@';
function scramble(el){if(rm||el._s)return;el._s=1;var t=el.getAttribute('data-orig')||el.textContent;el.setAttribute('data-orig',t);var f=0,n=18;
var h=setInterval(function(){f++;var o='';for(var i=0;i<t.length;i++)o+=(t[i]===' '||i<t.length*f/n)?t[i]:CH[Math.random()*CH.length|0];el.textContent=o;if(f>=n){clearInterval(h);el.textContent=t;el._s=0}},35)}

var tele=$('#tele'),bt=null;
function teleUpd(){var p=['VIEW '+innerWidth+'x'+innerHeight];
try{p.push('TZ '+Intl.DateTimeFormat().resolvedOptions().timeZone)}catch(e){}
var c=navigator.connection;if(c&&c.effectiveType)p.push('NET '+c.effectiveType);
if(bt)p.push('BAT '+Math.round(bt.level*100)+'%'+(bt.charging?' CHG':''));
tele.innerHTML=p.map(function(s){var i=s.indexOf(' ');return s.slice(0,i)+' <b>'+s.slice(i+1)+'</b>'}).join(' &nbsp;|&nbsp; ')}
teleUpd();addEventListener('resize',teleUpd);
if(navigator.getBattery)navigator.getBattery().then(function(b){bt=b;teleUpd();b.addEventListener('levelchange',teleUpd);b.addEventListener('chargingchange',teleUpd)}).catch(function(){});

var fx=$('#fx'),f=fx.getContext('2d'),R=[],mat=0,cols=[];
function fr(){fx.width=innerWidth;fx.height=innerHeight;cols=[];for(var i=0;i<innerWidth/16;i++)cols.push(Math.random()*innerHeight)}
addEventListener('resize',fr);fr();
addEventListener('pointerdown',function(e){if(!rm)R.push({x:e.clientX,y:e.clientY,r:0})});
(function loop(){var on=mat>Date.now();
if(on){f.globalAlpha=1;f.fillStyle='rgba(3,11,18,.12)';f.fillRect(0,0,fx.width,fx.height)}else f.clearRect(0,0,fx.width,fx.height);
for(var i=R.length-1;i>=0;i--){var o=R[i];o.r+=6;f.globalAlpha=Math.max(0,1-o.r/180);f.strokeStyle=col;f.lineWidth=2;f.beginPath();f.arc(o.x,o.y,o.r,0,6.3);f.stroke();if(o.r>180)R.splice(i,1)}
if(on){f.globalAlpha=.9;f.fillStyle=col;f.font='14px monospace';cols.forEach(function(y,i){f.fillText(String.fromCharCode(0x30A0+(Math.random()*60|0)),i*16,y);cols[i]=(y>fx.height&&Math.random()>.97)?0:y+16})}
requestAnimationFrame(loop)})();

var links=$$('.top nav a'),ids=['about','skills','exp','contact'];
function spy(){var cur='';ids.forEach(function(id){var e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<innerHeight*.45)cur=id});links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',spy,{passive:true});spy();

CMD.help=function(){say('about | skills | exp | contact | whoami | status | speak | voice | matrix | theme | clear | exit')};
CMD.whoami=function(){say('MOHAMED RAGAB | Management Information Systems graduate | Beheira, Egypt')};
CMD.status=function(){say(tele.textContent.replace(/\s+/g,' '))};

CMD.matrix=function(){mat=Date.now()+6000;say('entering the matrix ...');closeT()};
var hist=[],hi=0;
inp.addEventListener('keydown',function(e){if(e.key==='ArrowUp'&&hi>0){e.preventDefault();inp.value=hist[--hi]}else if(e.key==='ArrowDown'&&hi<hist.length){e.preventDefault();inp.value=hist[++hi]||''}});

/* v2.3 voice */
var voices=[],vi=0,speaking=false,au=null,hearBtn=$('#hear'),hasTTS='speechSynthesis' in window;
var PREF=[/(Ryan|Guy|Brian|Christopher|Eric|George).*Natural|Natural.*(Ryan|Guy|Brian|Christopher|Eric|George)/i,/Google UK English Male/i,/Daniel/i,/Arthur/i,/Aaron/i,/Alex/i,/Google US English/i,/Samantha/i];
function loadVoices(){if(!hasTTS)return;voices=speechSynthesis.getVoices().filter(function(v){return /^en/i.test(v.lang)});if(!voices.length)return;
var sv=ls.g('voice'),k=-1;voices.forEach(function(v,i){if(sv&&v.name===sv)k=i});
for(var p=0;p<PREF.length&&k<0;p++)voices.forEach(function(v,i){if(k<0&&PREF[p].test(v.name))k=i});vi=k<0?0:k}
if(hasTTS){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
function setTalk(on){speaking=on;html.classList.toggle('talk',on);if(hearBtn)hearBtn.textContent=on?'\u25A0 Stop':'\u25B6 Hear intro'}
function stopSpeech(){if(au){au.pause();au=null}if(hasTTS)speechSynthesis.cancel();setTalk(false)}
function speak(text){if(!hasTTS){say('speech is not supported on this device');return}
stopSpeech();var parts=text.match(/[^.!?]+[.!?]*/g)||[text];
setTimeout(function(){parts.forEach(function(p,i){var u=new SpeechSynthesisUtterance(p.trim()),v=voices[vi];
if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';u.rate=.94;u.pitch=.88;u.volume=1;
if(i===0)u.onstart=function(){setTalk(true)};
if(i===parts.length-1){u.onend=function(){setTalk(false)};u.onerror=function(){setTalk(false)}}
speechSynthesis.speak(u)})},80)}
function intro(){var h=new Date().getHours(),g=h<12?'Good morning':h<18?'Good afternoon':'Good evening';
return g+'. I am Jarvis, the virtual assistant of Mohamed Ragab. Mohamed is a Management Information Systems graduate, with an excellent grade. He has hands-on experience in document control, archiving, and quality review, and he is now building his skills in data analysis. You can explore his experience below, or contact him directly by email. Thank you for visiting.'}
function playIntro(){/* uses intro.mp3 (a recorded neural voice) if you add it next to index.html, else the browser voice */
if(!('Audio' in window)){speak(intro());return}
var fb=false,a=new Audio('intro.mp3');au=a;
function fall(){if(fb)return;fb=true;au=null;speak(intro())}
a.addEventListener('error',fall);a.addEventListener('ended',function(){setTalk(false)});
var pr=a.play();setTalk(true);if(pr&&pr.catch)pr.catch(fall)}
if(hearBtn)hearBtn.addEventListener('click',function(){if(speaking)stopSpeech();else playIntro()});
CMD.speak=function(){say('speaking ...');playIntro()};
CMD.voice=function(){if(!voices.length){say('no English voices found on this device');return}
vi=(vi+1)%voices.length;ls.s('voice',voices[vi].name);say('voice: '+voices[vi].name+' ('+voices[vi].lang+') ['+(vi+1)+'/'+voices.length+']');speak('Voice changed. How do I sound now?')};
addEventListener('pagehide',stopSpeech);

/* theme button + copy email */
$('#thBtn').addEventListener('click',function(){CMD.theme()});
var toast=$('#toast'),tt;
function note(t){toast.textContent=t;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2200)}
$('#copy').addEventListener('click',function(){var m='mohamedragab200121@gmail.com';
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(m).then(function(){note('Email copied')},function(){note(m)});else note(m)});
})();
