const fotoFrota = import.meta.env.BASE_URL + 'capa-frota.png';
const equipe = ['Camila', 'Matheus', 'Pâmela', 'Alan'];

export function EncerramentoFrota({ logo, mensagem, frase, rodape }) {
  return (
    <section className="ff-encerramento" aria-labelledby="ff-encerramento-titulo">
      <div className="ff-encerramento-corpo">
        <div className="ff-encerramento-texto">
          {logo && <div className="ff-encerramento-marca">{logo}</div>}
          <p className="ff-rotulo">Encerramento · Grupo 5</p>
          <h1 id="ff-encerramento-titulo">Agradecemos<br/><em>a atenção!</em></h1>
          <p>{mensagem}</p>
          {frase && <blockquote className="ff-encerramento-frase">{frase}</blockquote>}
          <a className="ff-botao-destaque" href="#testar">
            Testar o sistema <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="ff-encerramento-foto" aria-hidden="true">
          <img src={fotoFrota} alt=""/>
        </div>
      </div>
      <footer className="ff-encerramento-creditos">
        <ul aria-label="Integrantes do Grupo 5">
          {equipe.map(nome => <li key={nome}>{nome}</li>)}
        </ul>
        <p>{rodape}</p>
      </footer>
    </section>
  );
}
