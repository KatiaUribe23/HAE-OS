import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {report} from './rules.mjs';
import {prepare} from './analyst.mjs';
const read=name=>JSON.parse(readFileSync(new URL('./examples/'+name+'.json',import.meta.url)));
const state=report(read('nasa')).state;
const sample=read('simulation');
test('asks before planning and preserves both choices',()=>{
  const result=prepare(state,{...sample,choice:null});
  assert.equal(result.stage,'elegir');
  assert.match(result.text,/EarthTime/);
  assert.match(result.text,/Detective/);
  assert.doesNotMatch(result.text,/Plan de/);
});
test('explicit choice changes the plan and cuts work to fit',()=>{
  const result=prepare(state,sample);
  assert.equal(result.minutes,120);
  assert.match(result.text,/impacto visual/);
  assert.match(result.text,/Fuera por tiempo/);
  assert.match(result.text,/histórica/);
  assert.match(prepare(state,{...sample,choice:'b'}).text,/Plan de 120 min · Detective/);
  assert.equal(prepare(state,{...sample,budget:30}).stage,'reducir');
});
test('refuses invented evidence, mixed events and unknown decisions',()=>{
  for(const change of [{key:'otro'},{choice:'x'},{budget:0},{options:[{...sample.options[0],rule:'pesos'},sample.options[1]]}])
    assert.throws(()=>prepare(state,{...sample,...change}));
});
test('pending rules remain visible, conflicts pause the plan',()=>{
  assert.match(prepare(state,sample).text,/Pesos de evaluación/);
  const copy=structuredClone(state);
  copy.rows.at(-1).status='En conflicto';
  assert.equal(prepare(copy,sample).stage,'aclarar');
});
