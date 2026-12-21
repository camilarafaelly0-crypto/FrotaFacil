import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react';
import { TesteSistema } from './TesteSistema.jsx';

const CHAVE_TEMA = 'frotafacil-tema';
const TEMAS = [
  { valor: 'original', nome: 'Original' },
  { valor: 'claro', nome: 'Claro' },
  { valor: 'escuro', nome: 'Escuro' },
  { valor: 'suave', nome: 'Suave' },
  { valor: 'alto-contraste', nome: 'Alto contraste' },
];

function lerTema() {
  try {
    const salvo = window.localStorage.getItem(CHAVE_TEMA);
    return TEMAS.some(tema => tema.valor === salvo) ? salvo : 'original';
  } catch {
    return 'original';
  }
}

function acompanharNavegacao(notificar) {
  window.addEventListener('hashchange', notificar);
  return () => window.removeEventListener('hashchange', notificar);
}

function estaNaPaginaDeTeste() {
  return window.location.hash === '#testar';
}

export function FrotaRecursos({ children }) {
  const [tema, definirTema] = useState(lerTema);
  const testando = useSyncExternalStore(acompanharNavegacao, estaNaPaginaDeTeste);

  useLayoutEffect(() => {
    const raiz = document.documentElement;
    if (tema === 'original') {
      delete raiz.dataset.ffTema;
    } else {
      raiz.dataset.ffTema = tema;
    }
  }, [tema]);

  useEffect(() => {
    if (!testando) return;
    const tituloAnterior = document.title;
    document.title = 'Testar o sistema | FrotaFácil';
    return () => { document.title = tituloAnterior; };
  }, [testando]);

  function alterarTema(novoTema) {
    definirTema(novoTema);
    try {
      window.localStorage.setItem(CHAVE_TEMA, novoTema);
    } catch {
      // A mudança também funciona quando o navegador bloqueia o armazenamento.
    }
  }

  return (
    <div className="ff-recursos">
      <div className="ff-utilitarios">
        <div className="ff-utilitarios-conteudo">
          <label className="ff-seletor-tema">
            <span>Tema</span>
            <select value={tema} onChange={evento => alterarTema(evento.target.value)}>
              {TEMAS.map(opcao => (
                <option key={opcao.valor} value={opcao.valor}>{opcao.nome}</option>
              ))}
            </select>
          </label>
          {testando ? (
            <a className="ff-link-utilitario" href="#">
              <span aria-hidden="true">←</span> Voltar ao início
            </a>
          ) : (
            <a className="ff-link-utilitario" href="#testar">
              Testar o sistema <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </div>
      {testando ? <TesteSistema/> : children}
    </div>
  );
}
