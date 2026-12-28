import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

export function prepare(state,input){
  const {key,mode,preferences,budget,choice,options}=input;
  if(key!==state.key || !Number.isSafeInteger(budget) || budget<1)
    throw Error('Revisa evento y minutos');
  if(options.length<2 || new Set(options.map(o=>o.id)).size!==options.length)
    throw Error('Faltan alternativas distintas');
  const lines=['# '+key+' · '+mode, preferences];
  const pending=state.rows.filter(r=>r.status!=='Confirmada');
  for(const r of pending) lines.push(r.status+' · '+r.kind+' · '+r.label);
  const finish=(stage,minutes=0)=>({stage,minutes,text:lines.join('\n\n')});
  if(pending.some(r=>r.status==='En conflicto')){
    lines.push('Resolver la contradicción antes de planear.');
    return finish('aclarar');
  }
  for(const o of options){
    const rule=state.rows.find(r=>r.id===o.rule && r.status==='Confirmada');
    if(!rule?.sources.length || ![o.id,o.name,o.demo,o.test,o.reason].every(s=>s?.trim()) ||
      !o.tasks?.length || !o.tasks.every(([m,t])=>Number.isSafeInteger(m)&&m>0&&t?.trim()))
      throw Error('Falta una fuente confirmada, una prueba o una tarea válida');
    const ref=rule.sources[0];
    lines.push('## '+o.id+' · '+o.name,o.demo,o.reason,'Prueba propuesta: '+o.test,
      'Base: '+ref.value+' — '+ref.section+' · '+(ref.url||ref.file));
  }
  if(!choice){
    lines.push('¿Qué alternativa prefieres?');
    return finish('elegir');
  }
  const selected=options.find(o=>o.id===choice);
  if(!selected) throw Error('Elección desconocida');
  const tasks=selected.tasks;
  const sum=items=>items.reduce((total,[m])=>total+m,0);
  let n=tasks.length;
  while(n>1 && sum(tasks.slice(0,n))>budget) n--;
  if(n<selected.required || !Number.isInteger(selected.required) || selected.required<1 || sum(tasks.slice(0,n))>budget){
    lines.push('El tiempo no alcanza para las tareas esenciales. ¿Qué alcance reducimos?');
    return finish('reducir');
  }
  const minutes=sum(tasks.slice(0,n));
  lines.push('## Plan de '+minutes+' min · '+selected.name,
    ...tasks.slice(0,n).map(([m,t])=>'- '+m+' min · '+t));
  if(n<tasks.length) lines.push('Fuera por tiempo: '+tasks.slice(n).map(t=>t[1]).join(', '));
  lines.push('Propuesta pendiente de aprobación. ¿La aceptas o quieres ajustarla?');
  return finish('aprobar',minutes);
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const read=p=>JSON.parse(readFileSync(p,'utf8'));
  const result=prepare(read(process.argv[2]),read(process.argv[3]));
  console.log(result.text);
}
