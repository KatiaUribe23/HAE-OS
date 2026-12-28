import test from 'node:test';
import assert from 'node:assert/strict';
import {route} from './chat.mjs';

test('three starter phrases preserve the brief and select the right profile',()=>{
  for(const [name,types] of [['web',['web']],['IA',['ai-ml']],['web con IA',['web','ai-ml']]]){
    for(const cmd of ['Empezar','/start','HAE /start','$hae /start'])
      assert.deepEqual(route(cmd+' '+name+' Mi Reto'),{action:'start',profiles:types,detail:'Mi Reto'});
  }
  assert.deepEqual(route('/start').profiles,[]);
});
test('eight shortcuts match Spanish messages',()=>{
  for(const [i,action] of ['start','analyze','ideas','plan','build','review','pitch','resume'].entries()){
    const phrase=['Empezar','Analizar bases','Proponer ideas','Hacer un plan','Construir','Revisar','Preparar presentación','Retomar'][i];
    assert.deepEqual(route('HAE /'+action),route(phrase));
    assert.equal(route('/'+action).action,action);
  }
});
test('ignores unrelated and embedded commands',()=>{
  for(const msg of ['/planner','/publish','Lee /build','/build-now']) assert.equal(route(msg),null);
});
