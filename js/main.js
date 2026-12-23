let lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('cnm-lang')||'fr';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function setLang(l){lang=l;localStorage.setItem('cnm-lang',l);document.documentElement.lang=l;
 document.querySelectorAll('[data-fr]').forEach(e=>e.textContent=e.dataset[l]||e.dataset.fr);
 $('copyright').textContent=l==='fr'?'© 2026–2027 AMEN Asbl – Centre Neurochirurgical de Murhesa. Tous droits réservés.':'© 2026–2027 AMEN Asbl – Murhesa Neurosurgical Center. All rights reserved.';
 render();}
function render(){const d=window.CNM;
  $('domains').innerHTML=d.domains.map(x=>{const ic=/\.(png|jpe?g|webp|svg)$/i.test(x.icon||'')?`<img src="${esc(x.icon)}" alt="" loading="lazy" style="width:100%;height:180px;object-fit:cover;border-radius:12px;display:block" onerror="this.style.display='none'">`:'';return `<article class="card"><div class="icon">${ic}</div><h4>${esc(x[lang])}</h4></article>`}).join('');
  $('pillars').innerHTML=d.pillars.map(x=>{const ic=/\.(png|jpe?g|webp|svg)$/i.test(x.icon||'')?`<img src="${esc(x.icon)}" alt="" loading="lazy" style="width:100%;height:160px;object-fit:cover;border-radius:12px;display:block" onerror="this.style.display='none'">`:'';return `<article class="card"><div class="icon">${ic}</div><h4>${esc(x[lang][0])}</h4><p>${esc(x[lang][1])}</p></article>`}).join('');
 $('commitments').innerHTML=d.commitments[lang].map(x=>`<li>${esc(x)}</li>`).join('');
 $('serviceGrid').innerHTML=d.services.map(s=>{const ic=/\.(png|jpe?g|webp|svg)$/i.test(s[2]||'')?`<img src="${esc(s[2])}" alt="${esc(s[0])}" loading="lazy" style="width:100%;height:180px;object-fit:cover;border-radius:12px;display:block" onerror="this.style.display='none'">`:'';return `<article class="card"><div class="icon">${ic}</div><h4>${esc(lang==='fr'?s[0]:s[1])}</h4><a href="#contact">${lang==='fr'?'Contacter le centre':'Contact the centre'}</a></article>`}).join('');
 $('team').innerHTML=d.team.map(g=>`<h3>${esc(g[lang])}</h3><div class="grid">${g.members.map(m=>{const initials=m[0].replace(/^Dr\s+/,'').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();const photo=m[3]?`<img src="${esc(m[3])}" alt="${esc(m[0])}" loading="lazy" style="width:110px;height:110px;border-radius:50%;object-fit:cover" onerror="this.outerHTML='<div class=avatar>${initials}</div>'">`:`<div class="avatar">${initials}</div>`;return `<article class="card" style="text-align:center">${photo}<h4>${esc(m[0])}</h4><p>${esc(lang==='fr'?m[1]:m[2])}</p></article>`}).join('')}</div>`).join('');
 $('activityGrid').innerHTML=d.activities.map(a=>`<article class="card"><h4>${esc(a[lang][0])}</h4><p>${esc(a[lang][1])}</p></article>`).join('');
 $('partnerGrid').innerHTML=d.partners.map(p=>`<article class="card"><div class="photo-placeholder" style="border-color:#b9cfdd;color:#567">Logo</div><h4>${esc(p)}</h4></article>`).join('');
 loadNews();}
async function loadNews(){const q=($('newsSearch').value||'').toLowerCase();let items=[];
 if(window.sb){const{data}=await sb.from('news').select('*').eq('status','published').order('published_at',{ascending:false});items=data||[];}
 items=items.filter(n=>JSON.stringify(n).toLowerCase().includes(q));
 $('newsGrid').innerHTML=items.length?items.map(n=>`<article class="card">${n.image_url?`<img src="${esc(n.image_url)}" alt="" loading="lazy" style="width:100%;border-radius:12px">`:''}<h4>${esc(lang==='fr'?n.title_fr:n.title_en||n.title_fr)}</h4><p>${esc(lang==='fr'?n.summary_fr:n.summary_en||n.summary_fr)}</p></article>`).join('')
 :`<p>${lang==='fr'?'Aucune actualité publiée pour le moment.':'No news published yet.'}</p>`;}
$('newsSearch').addEventListener('input',loadNews);
$('burger').onclick=()=>$('nav').classList.toggle('open');
$('contactForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target);
 if(f.get('website'))return;
 if(!window.sb){$('contactMsg').textContent=lang==='fr'?'Supabase non encore configuré.':'Supabase not configured yet.';return;}
 const{error}=await sb.from('contact_messages').insert({name:f.get('name'),email:f.get('email'),phone:f.get('phone'),subject:f.get('subject'),body:f.get('body')});
 $('contactMsg').textContent=error?(lang==='fr'?'Erreur, réessayez.':'Error, please retry.'):(lang==='fr'?'Message envoyé. Merci.':'Message sent. Thank you.');
 if(!error)e.target.reset();});
setLang(lang);
