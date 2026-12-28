import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,rmSync,readFileSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const cli=fileURLToPath(new URL('./coordinator.mjs',import.meta.url));
const key='demo/2024/web';
const results=['Analista','Diseño'].map(author=>({author,result:'Comparar dos fechas',evidence:'Ficha §1',limits:'Faltan imágenes'}));
function setup(t){
  const cwd=mkdtempSync(join(tmpdir(),'hae-'));
  t.after(()=>rmSync(cwd,{recursive:true,force:true}));
  function call(action='ver',rev='',input=results,event=key,fail=false){
    const r=spawnSync(process.execPath,[cli,event,action,rev],{cwd,encoding:'utf8',input:JSON.stringify(input)});
    if(fail) return assert.equal(r.status,1,r.stdout);
    assert.equal(r.status,0,r.stderr);
    return JSON.parse(r.stdout);
  }
  return {call,file:join(cwd,'eventos',key,'sesion.json')};
}
test('new processes recover both authors, one question and pause',t=>{
  const {call}=setup(t);
  const a=call('reunir');
  assert.deepEqual(a.results,results);
  assert.equal(typeof a.question,'string');
  assert.deepEqual(call(),a);
  assert.equal(call('pausar',a.revision,'Más tarde').question,a.question);
  assert.equal(call().stage,'Reglas');
  assert.equal(call().paused,true);
});
test('adjustment invalidates approval, duplicate replies cannot advance',t=>{
  const {call}=setup(t);
  const a=call('reunir');
  call('ajustar',a.revision,'Cambiar fechas');
  assert.equal(call().stage,'Reglas');
  const b=call('reunir');
  call('aprobar',a.revision,'Sí',key,true);
  call('aprobar',b.revision,'Sí');
  call('aprobar',b.revision,'Sí',key,true);
  assert.equal(call().stage,'Ideas');
  assert.equal(call().history.length,2);
});
test('events are isolated and conflicts block approval',t=>{
  const {call}=setup(t);
  const a=call('reunir');
  const b=call('reunir','',[{...results[0],conflict:true}],'demo/2025/web');
  for(const token of [a.revision,b.revision]) call('aprobar',token,'Sí','demo/2025/web',true);
  call('ver','',null,'../otro/web',true);
  assert.deepEqual(call(),a);
});
test('full cycle closes locally without publication',t=>{
  const {call}=setup(t);
  for(let i=0;i<7;i++){
    const a=call('reunir');
    call('aprobar',a.revision,'De acuerdo');
  }
  assert.equal(call().stage,'Cerrada');
  assert.equal(call().history.length,7);
});
test('corrupt state is never overwritten',t=>{
  const {call,file}=setup(t);
  call('reunir');
  writeFileSync(file,'{');
  call('reunir','',results,key,true);
  assert.equal(readFileSync(file,'utf8'),'{');
});
