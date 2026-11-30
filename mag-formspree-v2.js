const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
const guide=document.querySelector('#ductin-toggle'), panel=document.querySelector('#ductin-panel');
guide?.addEventListener('click',()=>{panel.hidden=!panel.hidden;guide.setAttribute('aria-expanded',String(!panel.hidden));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(panel&&!panel.hidden){panel.hidden=true;guide.setAttribute('aria-expanded','false');guide.focus();}if(nav?.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}}});
document.querySelector('#consulta')?.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.currentTarget;
  if (!f.reportValidity() || f.dataset.sending === 'true') return;
  const button = f.querySelector('button[type="submit"]');
  const status = f.querySelector('#estado');
  const original = button.innerHTML;
  const data = new FormData(f);
  data.set('_subject', 'Consulta MAG Proyectos');
  f.dataset.sending = 'true';
  f.setAttribute('aria-busy', 'true');
  button.disabled = true;
  button.textContent = 'Enviando consulta…';
  status.style.color = '#173F46';
  status.textContent = 'Enviando tu consulta…';
  try {
    const response = await fetch(f.action, {method:'POST', body:data, headers:{Accept:'application/json'}});
    if (!response.ok) throw new Error('No se pudo confirmar el envío');
    status.style.color = '#26745B';
    status.textContent = '✓ Consulta enviada. Gracias por contactarnos.';
    document.dispatchEvent(new CustomEvent('mag:lead-success'));
    f.reset();
  } catch (error) {
    status.style.color = '#B42318';
    status.textContent = 'No pudimos confirmar el envío. Revisa tu conexión e inténtalo nuevamente. Tus datos se conservan.';
  } finally {
    delete f.dataset.sending;
    f.removeAttribute('aria-busy');
    button.disabled = false;
    button.innerHTML = original;
  }
});
