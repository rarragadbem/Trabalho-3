import { useState } from "react";
import "./App.css";

function App() {
  const opcoes = ["✊", "✋", "✌️"];

  const [jogador, setJogador] = useState(null);
  const [pc, setPc] = useState(null);
  const [resultado, setResultado] = useState("");
  const [pontoJogador, setPontoJogador] = useState(0);
  const [pontoPc, setPontoPc] = useState(0);

  function jogar(escolhaDoJogador) {
    const escolhaPc = Math.floor(Math.random() * 3);
    setJogador(escolhaDoJogador);
    setPc(escolhaPc);

    if (escolhaDoJogador === escolhaPc) {
      setResultado("Empate!");
    } else if (
      (escolhaDoJogador === 0 && escolhaPc === 2) ||
      (escolhaDoJogador === 1 && escolhaPc === 0) ||
      (escolhaDoJogador === 2 && escolhaPc === 1)
    ) {
      setResultado("Você Venceu! 🎉");
      setPontoJogador(pontoJogador + 1);
    } else {
      setResultado("O PC venceu!");
      setPontoPc(pontoPc + 1);
    }
  }

  function resetar() {
    setJogador(null);
    setPc(null);
    setResultado("");
    setPontoJogador(0);
    setPontoPc(0);
  }

  return (
    <div className="tela">
      <div className="card">
        <h1>Jokenpô</h1>

        <div className="placar">
          <span>Você: {pontoJogador}</span>
          <span>PC: {pontoPc}</span>
        </div>

        <div className="vs-box">
          <div className="lado">
            <p>Você</p>
            <div className="emoji">{jogador !== null ? opcoes[jogador] : "❓"}</div>
          </div>

          <span className="vs">VS</span>

          <div className="lado">
            <p>PC</p>
            <div className="emoji">{pc !== null ? opcoes[pc] : "❓"}</div>
          </div>
        </div>

        <h2 className="resultado">{resultado}</h2>

        <div className="botoes">
          {opcoes.map((emoji, index) => (
            <button key={index} onClick={() => jogar(index)} className="btn-opcao">
              {emoji}
            </button>
          ))}
        </div>

        <button className="btn-restart" onClick={resetar}>
          Reiniciar Jogo
        </button>
      </div>
    </div>
  );
}

export default App;

