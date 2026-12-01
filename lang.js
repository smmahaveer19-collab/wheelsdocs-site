(function(){var l;try{l=localStorage.getItem('wdLang')}catch(e){}var q=new URLSearchParams(location.search).get('lang');if(q)l=q;l=(l=='en')?'en':'kn';
function set(x){l=x;document.documentElement.lang=x;document.body.classList.toggle('kn',x=='kn');
[].forEach.call(document.querySelectorAll('[data-l]'),function(e){if(e.tagName!='BUTTON')e.hidden=(e.getAttribute('data-l')!=x)});
[].forEach.call(document.querySelectorAll('[data-kn]'),function(e){if(!e.hasAttribute('data-en'))e.setAttribute('data-en',e.textContent);e.textContent=x=='kn'?e.getAttribute('data-kn'):e.getAttribute('data-en')});
[].forEach.call(document.querySelectorAll('.lang button'),function(b){b.classList.toggle('on',b.getAttribute('data-l')==x)});
var t=document.body.getAttribute('data-title-'+x);if(t)document.title=t;try{localStorage.setItem('wdLang',x)}catch(e){}}
[].forEach.call(document.querySelectorAll('.lang button'),function(b){b.onclick=function(){set(b.getAttribute('data-l'))}});set(l)})();
