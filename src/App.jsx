import {useState,useEffect,useRef} from 'react';
import {lessons,cars,fields} from './lessons.js';
import h from '../c/ListaVeiculo.h?raw';
import c from '../c/ListaVeiculo.c?raw';
import m from '../c/main.c?raw';
const source={'ListaVeiculo.h':h,'ListaVeiculo.c':c,'main.c':m};
const cover=import.meta.env.BASE_URL+'capa-frota.png';
const status={D:'Disponível',L:'Locado',M:'Manutenção'};
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function VehicleFields({vehicle}){
 const values=[
  ['id_veiculo',vehicle.id],
  ['modelo',vehicle.model],
  ['valor_diaria',money(vehicle.daily)],
  ['situacao',vehicle.status+' · '+status[vehicle.status]],
  ['ano_fabricacao',vehicle.year]
 ];
 return <dl className="vehicle-fields">{values.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}
function vehicleAt(key,overrides){return cars[key]?{...cars[key],...overrides?.[key]}:null;}

const groups=[...new Set(lessons.map(l=>l.group))];
const pad=n=>String(n).padStart(2,'0');
function Logo(){return <div className="brand"><svg viewBox="0 0 60 40" width="42" height="30" fill="none" aria-hidden="true"><path d="M3 28 10 17 22 7h18l12 10 5 11M8 28h44M15 17h30" stroke="#41e5ff" strokeWidth="3" strokeLinecap="round"/><circle cx="16" cy="30" r="5" fill="#41e5ff"/><circle cx="44" cy="30" r="5" fill="#41e5ff"/></svg><div>FROTA<span>FÁCIL</span><small>GESTÃO DE FROTAS</small></div></div>}
function ServiceIcon({kind}){
 const paths={
  car:<><path d="M5 18l2-6a4 4 0 0 1 4-3h10a4 4 0 0 1 4 3l2 6M4 18h24v9H4zM8 27v3m16-3v3M8 22h3m10 0h3"/><path d="M13 6h6m-3-3v6"/></>,
  search:<><circle cx="14" cy="14" r="9"/><path d="m21 21 8 8"/></>,
  status:<><path d="M4 16l3-7h18l3 7v10H4zM8 21h3m10 0h3M8 26v3m16-3v3"/><path d="m13 15 3 3 6-6"/></>,
  report:<><path d="M6 4h14l6 6v18H6zM20 4v7h6M10 23v-5m6 5v-9m6 9v-5"/><path d="M10 9h5"/></>
 };
 return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}
function Cover({start}){
 const services=[
  {kind:'car',title:'Cadastro de veículos',desc:'Organize sua frota e reúna todas as informações dos automóveis em um só lugar.',example:'Exemplo: Fiat Argo • 2023'},
  {kind:'search',title:'Busca de veículos',desc:'Encontre rapidamente o automóvel que procura pelo código de registro.',example:'Exemplo: veículo 103 • Chevrolet Onix'},
  {kind:'status',title:'Controle de frota',desc:'Acompanhe veículos disponíveis, locados ou em manutenção e organize as entradas e retiradas.',example:'Exemplo: Hyundai HB20 • Locado'},
  {kind:'report',title:'Relatórios e economia',desc:'Consulte a situação geral da frota e encontre opções de locação para diferentes orçamentos.',example:'Exemplo: diárias a partir de R$ 90'}
 ];
 return <main className="cover storefront">
  <header className="store-nav"><Logo/><span className="store-tag"><i/> LOCADORA FICTÍCIA</span></header>
  <section className="store-hero">
   <div className="store-copy"><p className="store-kicker">SISTEMA DE GESTÃO DE FROTAS</p><h1>Mais controle.<br/>Mais <em>mobilidade.</em></h1><p>Conheça o FrotaFácil: uma maneira simples e organizada de acompanhar sua frota, do cadastro à locação.</p><button className="primary store-cta" onClick={start}>Apresentação do código <span aria-hidden="true">→</span></button></div>
   <div className="store-visual" aria-label="Ilustração de carros em um showroom"><div className="store-photo"><img src={cover} alt="Automóveis em uma locadora iluminada em azul"/></div><div className="store-caption"><span className="store-caption-dot"/><span>FROTAFÁCIL</span><span>Gestão inteligente de veículos</span></div></div>
  </section>
  <section className="store-services" aria-labelledby="store-services-title"><div className="store-heading"><div><p className="store-kicker">NOSSOS SERVIÇOS</p><h2 id="store-services-title">Tudo para organizar sua frota.</h2></div><p>Conheça as possibilidades do FrotaFácil.</p></div>
   <div className="store-card-grid">{services.map(service=><article className="store-card" key={service.kind}><div className="store-icon"><ServiceIcon kind={service.kind}/></div><h3>{service.title}</h3><p>{service.desc}</p><div className="store-example">{service.example}</div></article>)}</div>
  </section>
  <footer className="store-footer"><span>FrotaFácil · Gestão de frotas</span><span>Vitrine fictícia · Informações ilustrativas</span></footer>
 </main>;
}
function getCode(file,signature){
 const raw=source[file];if(!signature||signature==='FULL')return {code:raw.trimEnd(),start:1};
 const begin=raw.indexOf(signature);if(begin<0)return {code:raw.trimEnd(),start:1};
 const end=raw.indexOf('\n}',begin);let finish=raw.indexOf('\n',end+2);if(finish===-1)finish=raw.length;
 if(signature==='struct lista {'){const alias=raw.indexOf('typedef struct lista Lista;',begin);finish=alias+'typedef struct lista Lista;'.length;}
 return {code:raw.slice(begin,finish),start:raw.slice(0,begin).split('\n').length};
}
// Coloração de sintaxe C para os painéis e as expressões das etapas.
const cTypes=new Set('int char float double long short unsigned signed void size_t struct typedef static const Veiculo Lista bool enum union'.split(' '));
const cKeywords=new Set('if else for while do switch case default break continue return sizeof'.split(' '));
const cConstants=new Set('NULL EOF EXIT_SUCCESS EXIT_FAILURE INT_MIN INT_MAX MAX stdin stdout stderr'.split(' '));
function tokenizeC(text){
 const input=String(text),tokens=[];
 // A ordem protege strings e comentários antes de reconhecer operadores e identificadores.
 const pattern=/\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#(?:\s*)[a-zA-Z]+|<[^<>\s]+\.h>|\b(?:0[xX][\da-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)[fFuUlL]*\b|[a-zA-Z_][\w]*|->|==|!=|<=|>=|&&|\|\||\+\+|--|[+\-*/%=!<>?:&|^~≤≥→]|[()[\]{};,\.]|\s+|./g;
 let previous='';
 for(const m of input.matchAll(pattern)){
  const value=m[0];
  let kind='plain';
  if(value.startsWith('//')||value.startsWith('/*'))kind='comment';
  else if(/^["']/.test(value)||/^<[^<>\s]+\.h>$/.test(value))kind='string';
  else if(value.startsWith('#'))kind='directive';
  else if(/^\d/.test(value))kind='number';
  else if(cTypes.has(value))kind='type';
  else if(cKeywords.has(value))kind='keyword';
  else if(cConstants.has(value)||/^[A-Z][A-Z_\d]+$/.test(value))kind='constant';
  else if(/^[a-zA-Z_]\w*$/.test(value)){
   if(/^\s*\(/.test(input.slice(m.index+value.length)))kind='function';
   else if(previous==='->'||previous==='.')kind='field';
   else kind='identifier';
  }else if(/^(?:->|==|!=|<=|>=|&&|\|\||\+\+|--|[+\-*/%=!<>?:&|^~≤≥→])$/.test(value))kind='operator';
  else if(/^[()[\]{};,.]$/.test(value))kind='punctuation';
  tokens.push({value,kind});
  if(value.trim())previous=value;
 }
 return tokens;
}
function Syntax({text}){
 return tokenizeC(text).map(({value,kind},i)=>kind==='plain'?value:<span key={i} className={'syntax-token syntax-'+kind}>{value}</span>);
}

function CodePanel({lesson,frame,reviewFile,setReviewFile}){
 const file=lesson.id==='architecture'&&source[frame.fileFocus]?frame.fileFocus:lesson.id==='review'?reviewFile:lesson.file;
 const signature=lesson.id==='architecture'||lesson.id==='review'?'FULL':frame.codeSignature||lesson.signature;
