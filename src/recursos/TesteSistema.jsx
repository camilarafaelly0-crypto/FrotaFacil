import { useEffect, useRef } from 'react';

const downloads = import.meta.env.BASE_URL + 'downloads/';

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
          </div>
          <figure className="ff-terminal">
            <figcaption>Trecho do menu do programa</figcaption>
            <ul>
              <li><code>1</code> Cadastrar veículo</li>
              <li><code>2</code> Consultar veículo pelo ID</li>
              <li><code>3</code> Listar toda a frota</li>
              <li><code>5</code> Relatório de veículos econômicos</li>
              <li><code>6</code> Remover veículo</li>
              <li><code>7</code> Carregar veículos de exemplo</li>
            </ul>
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
