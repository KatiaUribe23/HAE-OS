import {readFileSync,writeFileSync,existsSync,renameSync,mkdirSync,openSync,closeSync,unlinkSync} from 'node:fs';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';

const stages=['Reglas','Ideas','Plan','Diseño','Construcción','Evaluación','Entrega','Cerrada'];
const questions=[
  '¿Confirmas los requisitos para comparar ideas?',
  '¿Qué idea eliges para preparar el plan?',
  '¿Apruebas el alcance y el tiempo para pasar al diseño?',
  '¿Apruebas el diseño y las tecnologías para construir?',
  '¿Pasamos a evaluar el prototipo?',
  '¿Preparamos la entrega para tu revisión?',
  '¿Cerramos la sesión local sin publicar ni enviar nada?'
];
const nonempty=x=>typeof x==='string' && x.trim().length>0;
function run(){
  const [key,action='ver',revision]=process.argv.slice(2);
  const parts=key?.split('/')??[];
  if(parts.length!==3 || parts.some(p=>!(/^[a-z0-9]+(-[a-z0-9]+)*$/).test(p))) throw Error('Usa evento/año/categoria');
  const dir=join('eventos',...parts);
  const file=join(dir,'sesion.json');
  const lock=file+'.lock';
  function load(){
    if(!existsSync(file)) return {key,stage:stages[0],history:[],question:null,results:[],paused:false};
    const s=JSON.parse(readFileSync(file,'utf8'));
    if(s.key!==key || !stages.includes(s.stage) || !Array.isArray(s.history) || !Array.isArray(s.results)
       || !nonempty(s.revision) || Boolean(s.question)!==Boolean(s.results.length)) throw Error('Revisa la sesión guardada');
    return s;
  }
  if(action==='ver') return load();
  const input=JSON.parse(readFileSync(0,'utf8').replace(/^\uFEFF/,''));
  mkdirSync(dir,{recursive:true});
  const fd=openSync(lock,'wx');
  try{
    const s=load();
    const i=stages.indexOf(s.stage);
    if(i===questions.length) throw Error('Sesión cerrada');
    if(action==='reunir'){
      if(s.question) throw Error('Hay una pregunta pendiente');
      if(!Array.isArray(input)||!input.length||input.some(x=>!x||![x.author,x.result,x.evidence,x.limits].every(nonempty)))
        throw Error('Cada aporte necesita autor, resultado, evidencia y límites');
      s.results=input;
      s.question=input.some(x=>x.conflict)?'¿Cómo resolvemos las discrepancias antes de avanzar?':questions[i];
    }else{
      if(!s.question || revision!==s.revision || !nonempty(input)) throw Error('Revisa la pregunta y la revisión actual');
      if(!['pausar','ajustar','aprobar'].includes(action)) throw Error('Acción desconocida');
      if(action==='aprobar' && s.results.some(x=>x.conflict)) throw Error('Resuelve la contradicción primero');
      const {history,...snapshot}=s;
      history.push({...snapshot,action,answer:input,at:new Date().toISOString()});
      s.paused=action==='pausar';
      if(!s.paused){
        s.results=[];
        s.question=null;
        if(action==='aprobar') s.stage=stages[i+1];
      }
    }
    s.revision=randomUUID();
    const temp=file+'.'+s.revision+'.tmp';
    writeFileSync(temp,JSON.stringify(s,null,2)+'\n',{flag:'wx'});
    renameSync(temp,file);
    return s;
  }finally{
    closeSync(fd);
    unlinkSync(lock);
  }
}
try{console.log(JSON.stringify(run(),null,2));}
catch(e){console.error(e.message);process.exitCode=1;}
