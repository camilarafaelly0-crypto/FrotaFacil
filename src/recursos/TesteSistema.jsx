import { useEffect, useRef } from 'react';

const downloads = import.meta.env.BASE_URL + 'downloads/';

// Opções na ordem em que o programa em C as imprime no terminal.
const menuPrincipal = [
  [1, 'Cadastrar veiculo (inicio, meio ou final)'],
  [2, 'Consultar veiculo pelo ID'],
  [3, 'Listar toda a frota'],
  [4, 'Alterar situacao (alugado / disponivel / manutencao)'],
  [5, 'Relatorio de veiculos economicos'],
  [6, 'Remover veiculo (inicio, meio, final ou ID)'],
  [7, 'Carregar veiculos de exemplo'],
  [8, 'Ajuda'],
  [9, 'Consultar tamanho e estado da lista'],
  [0, 'Sair'],
];

export function TesteSistema() {
  const titulo = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    titulo.current?.focus({ preventScroll: true });
  }, []);

  return (
    <main className="ff-teste">
      <div className="ff-teste-largura">
        <section className="ff-teste-hero" aria-labelledby="ff-teste-titulo">
          <div className="ff-teste-intro">
            <p className="ff-rotulo">FrotaFácil · Programa em C</p>
            <h1 ref={titulo} id="ff-teste-titulo" tabIndex={-1}>Teste o sistema</h1>
            <p>Abra o FrotaFácil no terminal para cadastrar, buscar, listar e remover veículos.</p>
            <p className="ff-plataforma">Windows 10 ou 11 · Programa de 32 bits (x86)</p>
            <div className="ff-acoes">
              <a className="ff-botao-destaque" href={downloads + 'FrotaFacil.exe?v=3038c464fa00'} download="frota.exe">
                Baixar executável <span aria-hidden="true">↓</span>
              </a>
              <a className="ff-botao-secundario" href={downloads + 'FrotaFacil_Codigo_Fonte.zip'} download="FrotaFacil_Codigo_Fonte.zip">
                Baixar código-fonte
              </a>
            </div>
            <details className="ff-compilar">
              <summary>Como compilar no Windows</summary>
              <p>Se o navegador bloquear o executável, baixe e extraia o código-fonte. Abra o terminal na pasta com <code>main.c</code> e <code>ListaVeiculo.c</code>. Com o GCC para Windows disponível, execute estes comandos.</p>
              <pre><code>{'gcc -std=c11 -Wall -Wextra main.c ListaVeiculo.c -o frota.exe -lm\n.\\frota.exe'}</code></pre>
            </details>
          </div>
          <figure className="ff-terminal">
            <figcaption>FROTAFACIL - MENU PRINCIPAL</figcaption>
            <div className="ff-terminal-frota">
              <p>Frota: 0 de 100 veiculos</p>
              <p>Disponiveis: 0 | Locados: 0 | Em manutencao: 0</p>
            </div>
            <ul aria-label="Opções do menu">
              {menuPrincipal.map(([numero, descricao]) => (
                <li key={numero}>
                  <code>{numero} -</code>
                  <span>{descricao}</span>
                </li>
              ))}
            </ul>
            <p className="ff-terminal-prompt">Digite o numero da opcao desejada:</p>
          </figure>
        </section>
        <section className="ff-roteiro-teste" aria-labelledby="ff-roteiro-titulo">
          <h2 id="ff-roteiro-titulo">Primeiro teste</h2>
          <ol>
            <li>
              <strong>Abra o programa</strong>
              <p>Na pasta Downloads, dê dois cliques em <code>frota.exe</code>. Pressione Enter na tela de boas-vindas.</p>
            </li>
            <li>
              <strong>Carregue os exemplos</strong>
              <p>Digite <kbd>7</kbd>, confirme com <kbd>S</kbd> e pressione Enter quando o programa pedir para continuar.</p>
            </li>
            <li>
              <strong>Confira a frota</strong>
              <p>Use <kbd>3</kbd> para listar os veículos ou <kbd>2</kbd> para consultar o ID <kbd>101</kbd>. Para sair, use <kbd>0</kbd> e confirme com <kbd>S</kbd> se houver registros.</p>
            </li>
          </ol>
          <p className="ff-teste-nota">Os registros do teste ficam na memória e são apagados ao fechar o programa.</p>
        </section>
      </div>
    </main>
  );
}
