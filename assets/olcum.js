/* Çerez onayı + Google Analytics. Onay verilmeden Google'a hiçbir istek gitmez. */
(function(){
  var ID='G-17XWXME3D0', KEY='cerez_onay', YIL=31536e6, yuklu=false, kutu=null;
  function oku(){try{var k=JSON.parse(localStorage.getItem(KEY)||'null');return k&&Date.now()-k.t<YIL?k.v:null}catch(e){return null}}
  function yaz(v){try{localStorage.setItem(KEY,JSON.stringify({v:v,t:Date.now()}))}catch(e){}}
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  function baslat(){
    if(yuklu)return; yuklu=true;
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:34128000});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  }
  function sil(){
    var h=location.hostname.replace(/^www\./,'');
    document.cookie.split(';').forEach(function(c){var a=c.split('=')[0].trim();if(!/^_ga/.test(a))return;
      ['','; domain='+h,'; domain=.'+h,'; domain='+location.hostname].forEach(function(d){document.cookie=a+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d});});
  }
  window.olcum=function(ad,p){if(yuklu)gtag('event',ad,p||{})};

  function wa(){return document.querySelector('a.btn-wa[aria-label]')}
  function yerlestir(){var w=wa();if(w)w.style.bottom=(kutu?kutu.offsetHeight+8:20)+'px'}
  function kapat(){if(kutu){kutu.remove();kutu=null;yerlestir()}}
  function sec(v){
    var once=yuklu; yaz(v); kapat();
    if(v==='evet')baslat(); else {sil(); if(once)location.reload();}
  }
  function ac(){
    if(kutu)return;
    var st=document.getElementById('cerez-stil');
    if(!st){st=document.createElement('style');st.id='cerez-stil';st.textContent=
      '.cerez{position:fixed;left:0;right:0;bottom:0;z-index:70;background:#fff;color:#0F1E3A;border-top:1px solid #E1EBFA;box-shadow:0 -8px 30px rgba(15,30,58,.16);padding:10px 20px;font-size:14px;line-height:1.45;display:flex;align-items:center;justify-content:center;gap:12px 28px}'+
      '.cerez p{margin:0}.cerez div{display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:none;width:260px}'+
      '.cerez button{height:44px;border:0;border-radius:12px;background:#1D5FD1;color:#fff;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}.cerez button:hover{background:#0FB5D6}'+
      '@media(max-width:760px){.cerez{flex-direction:column;align-items:stretch;padding:12px 20px 14px;font-size:13px;gap:10px}.cerez div{width:auto}}';
      document.head.appendChild(st);}
    kutu=document.createElement('section');kutu.className='cerez';kutu.setAttribute('aria-label','Çerez tercihi');
    kutu.innerHTML='<p>Sitemizin nasıl kullanıldığını görmek için Google Analytics çerezi kullanmak istiyoruz. <a href="cerez.html">Ayrıntılar</a></p><div><button type="button" data-v="hayir">Reddet</button><button type="button" data-v="evet">Kabul Et</button></div>';
    kutu.addEventListener('click',function(e){var v=e.target.getAttribute('data-v');if(v)sec(v)});
    (document.querySelector('footer')||document.body.firstElementChild).parentNode.appendChild(kutu);yerlestir();
  }
  addEventListener('resize',yerlestir);

  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a)return;
    var h=a.getAttribute('href');
    if(a.hasAttribute('data-cerez')){e.preventDefault();ac();return}
    var yer=a.closest('header')?'üst menü':a.closest('footer')?'alt bilgi':a.classList.contains('btn-wa')?'sabit düğme':'sayfa içi';
    if(h.indexOf('tel:')===0)olcum('telefon_tiklama',{numara:h.slice(4),yer:yer});
    else if(h.indexOf('https://wa.me/')===0)olcum('whatsapp_tiklama',{yer:yer});
  },true);

  var k=oku(); if(k==='evet')baslat(); else if(!k)ac();
})();
