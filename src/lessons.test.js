import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lessons,fields,cars} from './lessons.js';
const sources=Object.fromEntries(['ListaVeiculo.h','ListaVeiculo.c','main.c'].map(f=>[f,readFileSync(new URL('../c/'+f,import.meta.url),'utf8')]));
test('todos os capítulos, atributos e funções obrigatórias estão presentes',()=>{
 assert.equal(fields.length,5);assert.equal(lessons.length,23);
 for(const id of ['cria','libera','tamanho','vazia','cheia','busca','imprime','relatorio','main','veiculo','lista'])assert.ok(lessons.find(l=>l.id===id));
 assert.equal(lessons.filter(l=>l.group==='Inserção').length,3);
 assert.equal(lessons.filter(l=>l.group==='Remoção').length,3);
});
test('destaques referenciam o código C realmente entregue',()=>{
 for(const l of lessons)for(const f of l.frames){
  const file=l.id==='architecture'&&sources[f.fileFocus]?f.fileFocus:l.file;
  if(f.line)assert.ok(sources[file].includes(f.line),l.id+' | '+f.label+' | '+f.line);
  if(f.codeSignature)assert.ok(sources[l.file].includes(f.codeSignature));
 }
});
test('quadros finais das seis operações mostram a ordem correta',()=>{
 const insert=lessons.filter(l=>l.group==='Inserção').map(l=>l.frames.at(-1));
 assert.deepEqual(insert.map(f=>f.slots.slice(0,f.qtd)),[['X','A','B','C','D'],['A','B','X','C','D'],['A','B','C','D','X']]);
 const rem=lessons.filter(l=>l.group==='Remoção').map(l=>l.frames.at(-1));
 assert.deepEqual(rem.map(f=>f.slots.slice(0,f.qtd)),[['B','C','D'],['A','C','D'],['A','B','C']]);
});
test('cada cópia corresponde à atribuição e a contagem muda apenas no fim',()=>{
 for(const l of lessons.filter(l=>['Inserção','Remoção'].includes(l.group))){
  for(let i=1;i<l.frames.length;i++){
   const f=l.frames[i],before=l.frames[i-1];
   if(f.move){assert.equal(f.slots[f.to],before.slots[f.from]);assert.equal(f.qtd,before.qtd);}
  }
 }
});
test('relatório econômico inclui disponível no limite e exclui indisponíveis',()=>{
 const f=lessons.find(l=>l.id==='relatorio').frames.at(-1);
 assert.deepEqual(f.output,['101 · Fiat Argo · R$ 110','103 · Chevrolet Onix · R$ 150']);
});
