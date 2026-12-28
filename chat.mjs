import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const phrases = {
  start: 'empezar', analyze: 'analizar bases', ideas: 'proponer ideas',
  plan: 'hacer un plan', build: 'construir', review: 'revisar',
  pitch: 'preparar presentación', resume: 'retomar'
};

export function route(message) {
  const text=message.trim().replace(/^(?:\$hae|hae)\s+/i,'');
  for (const [action,phrase] of Object.entries(phrases)) {
    const match=text.match(new RegExp('^(?:/'+action+'|'+phrase+')(?=\\s|$)','iu'));
    if(!match) continue;
    let detail=text.slice(match[0].length).trim();
    let profiles=[];
    if(action==='start'){
      const type=detail.match(/^(web\s+(?:con\s+)?(?:ia|ai)|web|ia|ai)(?=\s|$)/iu);
      if(type){
        const name=type[0].toLowerCase();
        profiles=name==='web'?['web']:name.includes('web')?['web','ai-ml']:['ai-ml'];
        detail=detail.slice(type[0].length).trim();
      }
    }
    return {action,profiles,detail};
  }
  return null;
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const result=route(process.argv.slice(2).join(' '));
  if(result) console.log(JSON.stringify(result));
  else {console.error('Mensaje no reconocido. Prueba Empezar web.');process.exitCode=1;}
}
