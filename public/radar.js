const $=id=>document.getElementById(id);
export function setupRadar({api,line,btn,msg}){
 async function loadRadar(){const rows=await api('radar');$('radar-list').replaceChildren();$('radar-count').textContent=rows.filter(x=>x.status==='pending').length+' pendentes (até 200 registros exibidos)';for(const p of rows){const d=line($('radar-list'),p.score+'/100 • '+p.title+' • '+p.store+' • '+p.status+' • '+new Date(p.observed).toLocaleDateString('pt-BR'));const a=document.createElement('a');a.href=p.evidence;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Fonte';d.append(a);btn(d,'Preparar cadastro',()=>{const f=$('form');f.reset();f.elements.title.value=p.title;f.elements.store.value=p.store;f.elements.category.value=p.category;f.scrollIntoView({behavior:'smooth'});msg('Gere o link oficial de afiliada, confira os dados e salve.');});for(const [status,label] of [['reviewed','Revisado'],['discarded','Descartar']])btn(d,label,async()=>{try{await api('radar','PATCH',{link:p.link,status});await loadRadar();}catch(e){msg(e.message);}});}}
 async function run(fn){try{await fn();await loadRadar();}catch(e){msg(e.message);}}
 $('radar-refresh').onclick=()=>run(async()=>{});
 $('radar-scan').onclick=()=>run(async()=>{const r=await api('radar/scan','POST');msg('Radar: '+r.status+' • '+r.count+' oportunidades');});
 $('radar-import').onclick=()=>run(async()=>{const rows=JSON.parse($('radar-json').value);const r=await api('radar','POST',rows);msg(r.count+' oportunidades recebidas para revisão.');});
 return loadRadar;
}
