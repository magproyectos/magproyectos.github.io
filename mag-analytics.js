(() => {
  'use strict';
  const ID='G-HX4KTRS5SL', KEY='mag_analytics_choice_v1';
  let enabled=false, loaded=false, readSent=false, activeSince=0;
  const cleanURL=()=>location.origin+location.pathname;
  const safeReferrer=()=>{try{const u=new URL(document.referrer);return u.origin+u.pathname;}catch{return '';}};
  const getChoice=()=>{try{return localStorage.getItem(KEY);}catch{return null;}};
  const setChoice=v=>{try{localStorage.setItem(KEY,v);}catch{}};
  window['ga-disable-'+ID]=true;
  function start(){
    if(enabled)return;
    enabled=true;activeSince=Date.now();window['ga-disable-'+ID]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    if(!loaded){
      loaded=true;
      window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      window.gtag('js',new Date());
      window.gtag('consent','update',{analytics_storage:'granted'});
      window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:cleanURL(),page_referrer:safeReferrer()});
      const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
    }else{window.gtag('consent','update',{analytics_storage:'granted'});}
  }
  function stop(){enabled=false;window['ga-disable-'+ID]=true;if(loaded)window.gtag('consent','update',{analytics_storage:'denied'});}
  function event(name,params={}){if(enabled&&window.gtag)window.gtag('event',name,{...params,page_location:cleanURL()});}
  const style=document.createElement('style');style.textContent=`.mag-analytics-box{position:fixed;bottom:16px;left:16px;right:16px;max-width:540px;z-index:9999;background:#fff8ef;color:#173f46;border:1px solid #173f46;border-radius:16px;padding:18px;box-shadow:0 5px 25px #0002;font:500 14px/1.5 Montserrat,Arial,sans-serif}.mag-analytics-box p{margin:8px 0 14px}.mag-analytics-actions{display:flex;gap:10px;flex-wrap:wrap}.mag-analytics-box button,.mag-analytics-settings{font:inherit;cursor:pointer}.mag-analytics-box button{border:1px solid #173f46;border-radius:999px;background:#fff8ef;color:#173f46;padding:9px 16px}.mag-analytics-box button:first-child{background:#173f46;color:white}.mag-analytics-box button:focus-visible,.mag-analytics-settings:focus-visible{outline:3px solid #f7953d;outline-offset:3px}.mag-analytics-settings{background:transparent;border:0;color:inherit;text-decoration:underline;padding:8px 0;font-size:12px}`;document.head.append(style);
  function show(){
    if(document.querySelector('.mag-analytics-box'))return;
    const b=document.createElement('section');b.className='mag-analytics-box';b.setAttribute('aria-label','Preferencias de analítica');
    b.innerHTML='<strong>Preferencias de privacidad</strong><p>Usamos Google Analytics, de forma opcional, para medir visitas e interacciones y mejorar el sitio. No enviamos los datos escritos en el formulario a Analytics. Puedes cambiar tu elección en el pie de página.</p><div class="mag-analytics-actions"><button type="button">Aceptar analítica</button><button type="button">Rechazar analítica</button></div>';
    const [yes,no]=b.querySelectorAll('button');yes.onclick=()=>{setChoice('yes');start();b.remove();};no.onclick=()=>{setChoice('no');stop();b.remove();};document.body.append(b);
  }
  const footer=document.querySelector('footer');if(footer){const btn=document.createElement('button');btn.type='button';btn.className='mag-analytics-settings';btn.textContent='Preferencias de privacidad';btn.onclick=show;footer.append(btn);}
  if(getChoice()==='yes')start();else if(getChoice()!=='no')show();
  document.addEventListener('click',e=>{
    const a=e.target.closest('a,button');if(!a)return;
    const label=(a.textContent||'').trim();
    if(a.matches('#ductin-toggle')&&a.getAttribute('aria-expanded')==='true')event('ductin_open');
    if(a.matches('a')&&/solicitar propuesta/i.test(label))event('solicitar_propuesta');
    const href=a.getAttribute('href')||'';
    if(href.startsWith('mailto:')||href.startsWith('tel:'))event('contact_click',{contact_method:href.startsWith('tel:')?'phone':'email'});
  });
  document.addEventListener('mag:lead-success',()=>event('generate_lead'));
  const articles=['proyecto-de-basura.html','sala-de-basura.html','normativa-sanitaria.html','ductos-de-basura.html','centros-comerciales.html','reas.html'];
  if(articles.includes(location.pathname.split('/').pop())){
    const check=()=>{if(!enabled||readSent||Date.now()-activeSince<30000||document.visibilityState!=='visible')return;const h=document.documentElement.scrollHeight-innerHeight;if(h<=0||scrollY/h>=0.5){readSent=true;event('blog_read',{article:location.pathname.split('/').pop()});}};
    addEventListener('scroll',check,{passive:true});setInterval(check,5000);
  }
})();
