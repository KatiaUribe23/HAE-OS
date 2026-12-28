import {existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';

function slug(x){
  if(typeof x!=='string'||!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x)) throw Error('Identificador inválido');
  return x;
}
const scope=d=>[d.event,d.year,d.category].map(slug).join('/');
const clean=x=>String(x).replace(/[\r\n|]/g,' ');
export function report(data,previous){
  const key=scope(data);
  if(previous && previous.key!==key) throw Error('Otra edición o categoría');
  const rows=new Map((previous?.rows||[]).map(r=>[r.id,r]));
  const seen=new Set();
  for(const rule of data.rules){
    const id=slug(rule.id);
    if(seen.has(id)) throw Error('Regla duplicada: '+id);
    seen.add(id);
    const old=rows.get(id);
    const sources=rule.sources.filter(s=>s.year===data.year && s.category===data.category &&
      !s.unavailable && s.value?.trim() && s.section?.trim() && (/^https?:\/\//.test(s.url)||s.file?.trim()));
    const count=new Set(sources.map(s=>s.value.trim())).size;
    const status=['Pendiente','Confirmada'][count]||'En conflicto';
    const signature=JSON.stringify([rule.kind,rule.label,sources]);
    const changed=old && old.signature!==signature;
    const proof=rule.proof??old?.proof??'';
    const note=rule.note??old?.note??'';
    let task=old?.task||(['Obligación','Plazo','Elegibilidad'].includes(rule.kind)?'Por hacer':'Informativo');
    if(changed) task='Revisar';
    else if(rule.reviewed===true && proof.trim() && count===1) task='Cumplido';
    else if(rule.reviewed===false || (old?.task==='Cumplido' && proof!==old.proof)) task='Revisar';
    rows.set(id,{id,label:rule.label,kind:rule.kind,sources,status,signature,task,proof,note,date:data.date});
  }
  const lines=[];
  const alerts=[];
  for(const r of rows.values()){
    const refs=r.sources.map(s=>clean(s.value)+' — '+(s.file?clean(s.file)+' '+clean(s.section):'['+clean(s.section)+']('+encodeURI(s.url).replaceAll(')','%29')+')')).join(' / ');
    const action=!seen.has(r.id)?'Sin revisar en esta sesión':r.status==='Pendiente'?'Pedir texto oficial':r.status==='En conflicto'?'Consultar al organizador':r.task==='Revisar'?'Revisar evidencia':'';
    const detail=[refs,action].filter(Boolean).join(' · ');
    const title=clean(r.kind+' · '+r.label);
    lines.push('| '+[title,r.status,detail,r.task,clean(r.proof+' '+r.note),clean(r.date)].join(' | ')+' |');
    if(action||['Estado','Plazo','Elegibilidad','Descalificación','Obligación'].includes(r.kind)) alerts.push('- '+title+' · '+r.status+' · '+detail+' · '+r.task);
  }
  const summary='# '+key+'\n\n'+alerts.join('\n');
  const markdown=summary+'\n\n## Lista de verificación\n\n| Tema | Regla | Fuente y acción | Equipo | Evidencia y notas | Consulta |\n|---|---|---|---|---|---|\n'+lines.join('\n')+'\n';
  return {summary,markdown,state:{key,rows:[...rows.values()]}};
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const input=JSON.parse(readFileSync(process.argv[2],'utf8'));
  const dir=join('eventos',scope(input));
  const state=join(dir,'estado.json');
  const file=join(dir,'reglas.md');
  const result=report(input,existsSync(state)?JSON.parse(readFileSync(state,'utf8')):undefined);
  mkdirSync(dir,{recursive:true});
  if(existsSync(file)){
    const old=readFileSync(file,'utf8');
    if(old!==result.markdown) writeFileSync(join(dir,'reglas-'+Date.now()+'.md'),old,{flag:'wx'});
  }
  writeFileSync(state,JSON.stringify(result.state,null,2)+'\n');
  writeFileSync(file,result.markdown);
  console.log(result.summary+'\n'+file);
}
