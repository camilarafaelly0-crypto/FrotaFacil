import {useState,useEffect,useRef} from 'react';
import {lessons as aulasOriginais,encerramento,cars,fields} from './lessons.js';
import {EncerramentoFrota} from './recursos/EncerramentoFrota.jsx';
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

const lessons = [...aulasOriginais, encerramento];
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
 const {code,start}=getCode(file,signature);const lines=code.split('\n');
 const exact=lines.findIndex(line=>line.trim()===frame.line);
 const highlighted=exact>=0?exact:frame.line?lines.findIndex(line=>line.includes(frame.line)):-1;
 const scroll=useRef(null),mark=useRef(null),[copyState,setCopyState]=useState("Copiar trecho");
 useEffect(()=>{if(mark.current&&scroll.current)scroll.current.scrollTo({top:Math.max(0,mark.current.offsetTop-scroll.current.offsetTop-scroll.current.clientHeight*.35),behavior:'smooth'});else if(scroll.current)scroll.current.scrollTop=0;},[file,signature,highlighted]);
 return <section className="code-panel"><div className="panel-head"><div className="window"><i/><i/><i/></div><div><b>{file}</b><small>CÓDIGO-FONTE C</small></div><span className="tag">C</span></div>
 {lesson.id==='review'&&<div className="file-buttons">{Object.keys(source).map(f=><button className={reviewFile===f?'on':''} key={f} onClick={()=>setReviewFile(f)}>{f}</button>)}</div>}
 <div className="code-scroll" ref={scroll}>{lines.map((line,i)=><div key={i} ref={i===highlighted?mark:null} className={'code-line '+(i===highlighted?'highlight':'')}><span>{start+i}</span><code className="syntax-code"><Syntax text={line||' '}/></code></div>)}</div>
 <div className="code-foot"><span className="dot cyan"/>{highlighted>=0?'Linha '+(start+highlighted)+' em destaque': 'Arquivo de referência'}<button onClick={async()=>{try{await navigator.clipboard.writeText(code);setCopyState("Copiado!")}catch{setCopyState("Selecione o texto")}}} className="text-button">{copyState}</button></div></section>
}
function Memory({frame:f,token}){
 const slots=f.slots,known=typeof f.qtd==='number';

 return <section className="visual-panel"><div className="panel-head"><span className="dot cyan"/><b>Memória e variáveis</b><span className="tag">MAX = 100</span></div><div className="visual-body">
 <div className="memory-header"><div className="pointer"><small>Lista *li</small><b>{f.pointer||'Endereço da lista'}</b></div><span className="pointer-arrow">→</span><div className="counter"><small>li-&gt;qtd</small><b key={String(f.qtd)} className="change">{f.qtd??'—'}</b></div></div>
 <div className="variables">{[['pos',f.pos],['i',f.i],['Resultado',f.ret],['Condição / valor',f.extra]].filter(x=>x[1]!==undefined).map(([label,value])=><div key={label} className={label==='Resultado'?'result':''}><small>{label}</small><strong key={value} className="change">{label==='Condição / valor'||typeof value==='number'?<span className="syntax-code"><Syntax text={value}/></span>:value}</strong></div>)}</div>
 {f.expr&&<div className="equation current-assignment" key={token}><code className="syntax-code"><Syntax text={f.expr}/></code></div>}{slots?<><div className="vector-title"><b>li-&gt;dados[MAX]</b><span>cada posição = struct Veiculo</span></div><div className="vector">{slots.map((key,i)=>{
 const v=vehicleAt(key,f.override),isValid=known&&i<f.qtd,active=f.to===i,from=f.from===i;
 return <div key={i} className={'cell '+(isValid?'valid':'free')+(active?' dest':'')+(from?' origin':'')}><small>{i}</small><div className={'cell-inner '+(active&&f.move?'moving':'')+(active&&f.write?'writing':'')} key={active&&(f.move||f.write)?token:'static'} style={{'--dx':f.from!=null?f.from%3-i%3:0,'--dy':f.from!=null?Math.floor(f.from/3)-Math.floor(i/3):0,'--dx-mobile':f.from!=null?f.from%2-i%2:0,'--dy-mobile':f.from!=null?Math.floor(f.from/2)-Math.floor(i/2):0}}>{v?<VehicleFields vehicle={v}/>:<div className="empty-record"><b>—</b><span>{known?'Sem registro válido':'Não inicializado'}</span></div>}</div><em>{from?'ORIGEM':active?'DESTINO':isValid?'válido':'fora qtd'}</em></div>})}</div>
 <div className="vector-tail"><span>···</span><span>Índices 6–99 {f.qtd===100?'ocupados (registros não detalhados)':'fora de qtd'}</span></div>
 <div className="legend"><span><i className="valid-dot"/> válido</span><span><i className="free-dot"/> fora de qtd</span><span><i className="origin-dot"/> origem</span><span><i className="dest-dot"/> destaque</span></div></>:<div className="released"><div>▧</div><b>{f.pointer}</b><p>Não há vetor acessível neste estado.</p></div>}
 {f.incoming&&<div className="incoming"><b>Novo registro (veic) · 5 atributos</b><VehicleFields vehicle={vehicleAt(f.incoming,f.override)}/></div>}

 <p className="vector-help">Cada célula contém os cinco campos. A atribuição entre posições copia o registro inteiro, não apenas o ID. Células fora de qtd não fazem parte da lista lógica.</p>
 {f.check&&<div className="checks">{['situacao == D','diária <= teto'].map((v,i)=><div key={v}><small>{v}</small><b className={f.check[i]==='Verdadeiro'?'yes':f.check[i]==='Falso'?'no':''}>{f.check[i]}</b></div>)}</div>}
 {f.output&&<div className="terminal"><small>SAÍDA DO PROGRAMA</small>{f.output.length?f.output.map((s,i)=><div key={i}>{s}</div>):<div className="muted">Aguardando saída...</div>}</div>}
 </div></section>
}
function Record({frame}){return <section className="visual-panel"><div className="panel-head"><span className="dot cyan"/><b>Registro Veiculo</b><span className="tag">struct</span></div><div className="visual-body"><p className="kicker">EXEMPLO · FIAT ARGO</p><div className="record-card">{fields.map(([name,line,value,type],i)=><div key={name} className={'attribute '+(frame.field===i?'attr-active':'')+'revealed'}><span className="attr-num">{pad(i+1)}</span><div><b className="syntax-code"><Syntax text={name}/></b><small className="syntax-code"><Syntax text={type}/></small></div><strong>{value}</strong></div>)}</div><p className="muted">Os cinco atributos compõem um único registro. Atribuir uma struct a outra copia todos eles.</p></div></section>}
function FilesVisual({frame}){return <section className="visual-panel"><div className="panel-head"><span className="dot cyan"/><b>Arquitetura do TAD</b><span className="tag">3 arquivos</span></div><div className="visual-body"><div className="architecture-flow">{[['ListaVeiculo.h','DEFINIÇÕES','MAX, structs, protótipos'],['ListaVeiculo.c','IMPLEMENTAÇÃO','Algoritmos da lista'],['main.c','PROGRAMA','Menu e chamadas']].map(([file,tag,desc])=><div className={'file-node '+(frame.fileFocus===file?'node-active':'')} key={file}><span className="file-icon">{file.endsWith('.h')?'H':'C'}</span><div><small>{tag}</small><b>{file}</b><p>{desc}</p></div></div>)}</div><div className="compile-arrow">↓ compilação + ligação</div><div className={'result-node '+(frame.fileFocus==='programa'?'node-active':'')}>FrotaFácil em C</div><p className="muted">React exibe a demonstração. Não executa o compilado C.</p></div></section>}
function MenuVisual({frame}){
 const opts=[['1','Inserir'],['2','Buscar'],['3','Remover'],['4','Imprimir'],['5','Relatório'],['6','Alterar status'],['0','Sair']];
 return <section className="visual-panel"><div className="panel-head"><span className="dot cyan"/><b>Fluxo do programa</b><span className="tag">Exemplo fixo</span></div><div className="visual-body"><div className={'result-node '+(frame.menu==='start'?'node-active':'')}>cria_lista()</div><div className="compile-arrow">↓</div><div className="terminal menu-terminal"><small>FROTAFÁCIL | MENU C</small>{opts.map(([n,t])=><div key={n} className={frame.menu===n||frame.menu==='menu'?'focus-menu':''}><span>{n}.</span> {t}</div>)}<div className="prompt">Opção: {frame.menu==='1'?'1':frame.menu==='0'?'0':'_'}</div></div>{frame.note2&&<div className="equation"><code className="syntax-code"><Syntax text={frame.note2}/></code></div>}<div className="compile-arrow">↓</div><div className={'result-node '+(frame.menu==='end'||frame.menu==='0'?'node-active':'')}>switch/case → TAD → menu ou free</div><p className="muted">Representação visual do fluxo de execução, sem digitação de dados reais.</p></div></section>
}
function Review({frame}){return <section className="visual-panel"><div className="panel-head"><span className="dot cyan"/><b>Roteiro para defesa</b><span className="tag">Grupo 5</span></div><div className="visual-body">{['Arquitetura e atributos','Memória e inserção','Remoção e busca','Relatório e menu','Conclusão coletiva'].map((v,i)=><div key={v} className={'review-row '+(frame.review===i?'node-active':'')}><span>{pad(i+1)}</span><b>{v}</b></div>)}<div className="equation">NFP = (Código + Defesa) / 2</div></div></section>}
export default function App(){
 const abrirAgradecimentos = window.location.hash === '#agradecimentos';
 const [active,setActive]=useState(abrirAgradecimentos),[chapter,setChapter]=useState(abrirAgradecimentos ? lessons.length - 1 : 0),[step,setStep]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState('2400'),[focus,setFocus]=useState(false),[reviewFile,setReviewFile]=useState('ListaVeiculo.h');
 const lesson=lessons[chapter],frame=lesson.frames[step],token=chapter+'-'+step;
 const encerrando = lesson.id === encerramento.id;
 const palcoRef = useRef(null);
 const modoRef = useRef(null);
 const estavaEmModoApresentacao = useRef(false);

 useEffect(() => {
  palcoRef.current?.scrollTo(0, 0);
 }, [chapter, active, focus]);

 useEffect(() => {
  if (focus) {
   palcoRef.current?.focus({ preventScroll: true });
  } else if (active && estavaEmModoApresentacao.current) {
   modoRef.current?.focus({ preventScroll: true });
  }
  estavaEmModoApresentacao.current = focus;
 }, [active, focus]);
 const go=(i)=>{setChapter(Math.min(lessons.length-1,Math.max(0,i)));setStep(0);setPlaying(false)};
 const prev=()=>{if(step>0){setStep(s=>s-1);setPlaying(false)}else if(chapter>0){setChapter(chapter-1);setStep(lessons[chapter-1].frames.length-1);setPlaying(false)}};
 const next=()=>{if(step<lesson.frames.length-1)setStep(s=>s+1);else if(chapter<lessons.length-1)go(chapter+1)};
 const start=()=>{setActive(true);window.scrollTo(0,0)};
 const voltarACapa = () => {
  setActive(false);
  setPlaying(false);
  setFocus(false);
  if (window.location.hash === '#agradecimentos') {
   window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
 };
 useEffect(()=>{if(!playing)return;if(step===lesson.frames.length-1){setPlaying(false);return;}const t=setTimeout(()=>setStep(s=>s+1),Number(speed));return ()=>clearTimeout(t)},[playing,chapter,step,speed,lesson.frames.length]);
 const voltarAoInicio = () => { go(0); voltarACapa(); };
 const sairDoModoApresentacao = () => {
  setFocus(false);
  setPlaying(false);
 };

 useEffect(() => {
  if (!active) return;
  const aoPressionarTecla = evento => {
   if (evento.key === 'Escape') {
    sairDoModoApresentacao();
    return;
   }
   if (evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;

   const alvo = evento.target instanceof Element ? evento.target : null;
   if (alvo?.closest('select, input, textarea, [contenteditable="true"]')) return;
   const controle = alvo?.closest('button, a, summary');
   if (controle && !focus) return;

   if (evento.key === 'ArrowRight') {
    evento.preventDefault();
    next();
   } else if (evento.key === 'ArrowLeft') {
    evento.preventDefault();
    prev();
   } else if (evento.key === ' ' && !encerrando && !controle) {
    evento.preventDefault();
    if (step === lesson.frames.length - 1) setStep(0);
    setPlaying(v => !v);
   }
  };
  window.addEventListener('keydown', aoPressionarTecla);
  return () => window.removeEventListener('keydown', aoPressionarTecla);
 }, [active, chapter, step, lesson.frames.length, encerrando, focus]);

 if(!active)return <Cover start={start}/>;
 return <div className={'workspace '+(focus?'focus-mode':'')}><header className="topnav"><Logo/><div className="nav-meta"><span>GRUPO 5</span><b>Estrutura de Dados I</b></div><div className="top-actions"><button className="ghost" onClick={voltarACapa}>⌂ Capa</button><button ref={modoRef} className="ghost" onClick={()=>setFocus(true)}>▣ Modo apresentação</button></div></header>
 <div className="layout"><aside className="chapters"><p className="kicker">ROTEIRO TÉCNICO</p>{groups.map(g=><div className="group" key={g}><p>{g}</p>{lessons.map((l,i)=>l.group===g?<button key={l.id} className={chapter===i?'selected':''} onClick={()=>go(i)}><span>{pad(i+1)}</span>{l.title}</button>:null)}</div>)}</aside>
 <main ref={palcoRef} className="stage" tabIndex={-1}>
 {encerrando ? (
  <EncerramentoFrota
   logo={<Logo/>}
   mensagem={frame.closingText}
   frase={frame.closingQuote}
   rodape={frame.closingFooter}
  />
 ) : <>
 <div className="lesson-bar"><div><p className="kicker">CAPÍTULO {pad(chapter+1)} / {lessons.length} · {lesson.group.toUpperCase()}</p><h1>{lesson.title}</h1><p>{lesson.subtitle}</p></div><select aria-label="Selecionar capítulo" value={chapter} onChange={e=>go(Number(e.target.value))}>{lessons.map((l,i)=><option key={l.id} value={i}>{pad(i+1)} · {l.title}</option>)}</select></div>
 <div className="step-banner"><span className="step-number">{pad(step+1)}<small> / {pad(lesson.frames.length)}</small></span><div key={token} className="step-text"><h2>{frame.label}</h2><p>{frame.note}</p>{frame.line&&<code className="step-code syntax-code"><Syntax text={frame.line}/></code>}</div><span className="live-label"><i/> PASSO A PASSO</span></div>
 <div className="two-panels"><CodePanel lesson={lesson} frame={frame} reviewFile={reviewFile} setReviewFile={setReviewFile}/>{lesson.visual==='memory'?<Memory frame={frame} token={token}/>:lesson.visual==='record'?<Record frame={frame}/>:lesson.visual==='files'?<FilesVisual frame={frame}/>:lesson.visual==='menu'?<MenuVisual frame={frame}/>:<Review frame={frame}/>}</div>
 <div className="takeaway"><span>✦ PONTO-CHAVE</span><p>{lesson.summary}</p></div>
 </>}
 </main></div>
 {focus ? (
  <nav className="controls focus-controls" aria-label="Navegação no modo apresentação">
   <button className="ghost" onClick={sairDoModoApresentacao} title="Sair do modo apresentação (Esc)" aria-keyshortcuts="Escape">
    Sair do modo
   </button>
   <div className="control-group">
    <button className="ghost" onClick={prev} disabled={chapter === 0 && step === 0} aria-keyshortcuts="ArrowLeft">
     ← Voltar
    </button>
    {encerrando ? (
     <button className="primary" onClick={voltarAoInicio}>Voltar à capa</button>
    ) : (
     <button className="primary" onClick={next} aria-keyshortcuts="ArrowRight">
      {step === lesson.frames.length - 1 ? 'Próximo capítulo' : 'Próxima etapa'} →
     </button>
    )}
   </div>
  </nav>
 ) : encerrando ? (
  <div className="controls">
   <div className="controls-inner">
    <button className="ghost" onClick={prev}>← Voltar à revisão</button>
    <button className="primary" onClick={voltarAoInicio}>Voltar à capa</button>
   </div>
  </div>
 ) : (
 <div className="controls"><div className="timeline">{lesson.frames.map((_,i)=><button title={'Etapa '+(i+1)} aria-label={'Ir à etapa '+(i+1)} key={i} className={i<=step?'done':''} onClick={()=>{setStep(i);setPlaying(false)}}/>)}</div><div className="controls-inner"><div className="control-group"><button className="ghost" title="Reiniciar o capítulo" onClick={()=>{setStep(0);setPlaying(false)}}>↺ <span>Reiniciar</span></button><button className="ghost" onClick={()=>{if(step===lesson.frames.length-1)setStep(0);setPlaying(!playing)}}>{playing?'Ⅱ Pausar':'▶︎ Reproduzir'}</button><label className="speed"><span>Velocidade</span><select aria-label="Velocidade da reprodução" value={speed} onChange={e=>setSpeed(e.target.value)}><option value="3600">0,7×</option><option value="2400">1×</option><option value="1400">1,7×</option></select></label></div><div className="control-group"><button className="ghost" disabled={chapter===0&&step===0} onClick={prev}>← Voltar</button><button className="primary" disabled={chapter===lessons.length-1&&step===lesson.frames.length-1} onClick={next}>{step===lesson.frames.length-1?'Próximo capítulo':'Próxima etapa'} →</button></div></div></div>
 )}
 </div>
}
