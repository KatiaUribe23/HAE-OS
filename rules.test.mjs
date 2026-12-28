import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {report} from './rules.mjs';
const nasa=JSON.parse(readFileSync(new URL('./examples/nasa.json',import.meta.url)));
const source=(value,year='2025')=>({year,category:'general',url:'https://example.org/'+year,section:'Art. 2',value});
function fixture(...sources){
  return {event:'demo',year:'2025',category:'general',date:'2026-12-27',rules:[{id:'video',label:'Video',kind:'Obligación',sources}]};
}
test('NASA: alcance, alternativas y pesos',()=>{
  const {summary,markdown}=report(nasa);
  for(const term of ['cerrada','audiovisual','satélites','sistemas','Details','web','Pendiente','https://www.nasa.gov']) assert.ok(markdown.includes(term),term);
  assert.doesNotMatch(markdown,/\d+%/);
  assert.match(summary,/Pendiente/);
  assert.match(markdown,/Opción.*web/);
});
test('A: aclaración de la edición correcta',()=>{
  const {markdown}=report(fixture(source('3 min','2024'),source('90 s')));
  assert.match(markdown,/Confirmada.*90 s.*Art. 2/);
  assert.doesNotMatch(markdown,/3 min/);
});
test('B: cierres contradictorios',()=>{
  const input=fixture(source('17:00 UTC'),{...source('18:00 UTC'),section:'FAQ'});
  input.rules[0].label='Cierre';
  const {summary}=report(input);
  for(const x of ['En conflicto','17:00 UTC','18:00 UTC','FAQ','organizador']) assert.ok(summary.includes(x));
});
test('C: fuente inaccesible',()=>{
  const {summary}=report(fixture({...source('Inventado'),unavailable:true}));
  assert.match(summary,/Pendiente.*texto/);
  assert.doesNotMatch(summary,/Inventado|Art. 2/);
});
test('D: evidencia revisada independiente de la regla',()=>{
  const data=fixture(source('Obligatorio'));
  const a=report(data);
  assert.match(a.markdown,/Confirmada.*Por hacer/);
  data.rules[0].proof='video revisado';
  assert.match(report(data,a.state).markdown,/Por hacer/);
  data.rules[0].reviewed=true;
  assert.match(report(data,a.state).markdown,/Confirmada.*Cumplido.*video revisado/);
});
test('E: otra sesión y otra edición',()=>{
  const data=fixture(source('90 s'));
  Object.assign(data.rules[0],{note:'guardar',proof:'demo',reviewed:true});
  const a=report(data);
  const b=report(fixture(source('90 s')),a.state);
  assert.equal(b.markdown,a.markdown);
  assert.match(report(fixture(source('60 s')),b.state).markdown,/Revisar.*guardar/);
  assert.throws(()=>report({...data,year:'2026'},a.state));
  assert.throws(()=>report({...data,event:'../otro'}));
});
