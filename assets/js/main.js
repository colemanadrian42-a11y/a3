(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var W0=0,T0=0,TI=null,ST=0;if($('sp-go')){W0=$('sp-p').textContent.trim().split(/\s+/).length;$('sp-go').addEventListener('click',function(){if(ST===0||ST===2){ST=1;T0=Date.now();$('sp-p').classList.add('on');this.textContent='Stop, I have finished';TI=setInterval(function(){$('sp-t').textContent=((Date.now()-T0)/1000).toFixed(1)+' s';},100);}
 else{ST=2;clearInterval(TI);var s=(Date.now()-T0)/1000;if(s<3)s=3;var w=Math.round(W0/s*60);$('sp-w').textContent=w;$('sp-arc').style.strokeDashoffset=283*(1-Math.min(w,600)/600);this.textContent='Try again';$('sp-p').classList.remove('on');
  $('sp-l').textContent=w<150?'A careful, thoughtful pace. Perfect for savouring a story.':w<250?'A comfortable, typical adult reading pace.':w<400?'A brisk pace, faster than most readers.':'Very quick! Make sure the story is still sinking in.';
  $('sp-b').innerHTML=[['Short novel',50000],['Typical novel',90000],['Long novel',150000]].map(function(b){var h=b[1]/w/60;return '<li><span>'+b[0]+'</span><b>'+(h<1?Math.round(h*60)+' min':h.toFixed(1)+' hours')+'</b></li>';}).join('');}});}
var PG=320,PD=20,WD=7;function pl(){$('pl-pv').textContent=PG;$('pl-dv').textContent=PD;var days=Math.ceil(PG/PD),d=new Date(),n=0,cal=0;while(n<days){d.setDate(d.getDate()+1);cal++;var w=d.getDay();var ok=WD===7||(WD===5&&w>0&&w<6)||(WD===2&&(w===0||w===6));if(ok)n++;}
 $('pl-f').textContent=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});$('pl-s').textContent=days+' reading sessions over '+cal+' days. About '+Math.round(PD*1.6)+' minutes a session at an average pace.';
 var cells='',max=Math.min(cal,60);for(var i=0;i<max;i++)cells+='<i class="'+(i===max-1?'e':'f')+'" style="animation-delay:'+(i*12)+'ms"></i>';$('pl-c').innerHTML=cells;}
if($('pl-f')){$('pl-p').addEventListener('input',function(){PG=+this.value;pl();});$('pl-d').addEventListener('input',function(){PD=+this.value;pl();});[].slice.call(document.querySelectorAll('#pl-w button')).forEach(function(b){b.addEventListener('click',function(){WD=+b.dataset.v;[].slice.call(document.querySelectorAll('#pl-w button')).forEach(function(x){x.classList.toggle('on',x===b);});pl();});});pl();}
})();
