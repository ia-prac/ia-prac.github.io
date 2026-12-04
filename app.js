(function(){var mb=document.getElementById('mb'),nav=document.getElementById('nav');mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
var K='consent',cb=document.getElementById('cb');
function g(){try{return JSON.parse(localStorage.getItem(K))}catch(x){return null}}
window.cst=function(){var s=document.getElementById('cstat');if(!s)return;var v=g();s.textContent=v?'Estado actual: analítica '+(v.analytics?'aceptada':'rechazada')+', publicidad '+(v.ads?'aceptada':'rechazada')+'.':'Estado actual: aún no has elegido.'};
function sv(v){try{localStorage.setItem(K,JSON.stringify(v))}catch(x){}cb.style.display='none';window.cst()}
function show(){var v=g()||{};document.getElementById('an').checked=!!v.analytics;document.getElementById('ad').checked=!!v.ads;cb.style.display='block'}
if(!g())cb.style.display='block';
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('[data-act],[data-c]');if(!a)return;
if(a.dataset.act=='consent')return show();if(a.dataset.act=='withdraw')return sv({analytics:false,ads:false});var c=a.dataset.c;
if(c=='all')sv({analytics:true,ads:true});if(c=='none')sv({analytics:false,ads:false});
if(c=='cfg')document.getElementById('cfg').hidden=false;
if(c=='save')sv({analytics:document.getElementById('an').checked,ads:document.getElementById('ad').checked})});
/* Integraciones futuras: desactivadas. Ver README. */
var GUIAIA_CONFIG={cmpCertificada:false,adsensePublisherId:null,analiticaId:null};
window.GUIAIA_CONFIG=GUIAIA_CONFIG;
/* No se carga ningún servicio de analítica ni publicidad. Solo debe cargarse si g().analytics / g().ads es true, existe un identificador real en GUIAIA_CONFIG y hay una CMP certificada por Google (TCF) integrada. */
window.cst();})();