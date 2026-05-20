import { useState } from "react";
import Botao2 from "./Botao/Botao2";
import "./Contador2.css";

const Contador2 = () => {
  const [valor, setValor] = useState(0);

  const incrementar = () => setValor(valor + 1);
  const decrementar = () => setValor(valor - 1);
  const limpar = () => setValor(0);

  return (
    <div className="contador2-container">
      <h1 className="contador2-titulo">Valor: {valor}</h1>

      <div className="botoes2-container">
        <Botao2 texto="Mais" onClick={incrementar} tipo="incrementar" />
        <Botao2 texto="Menos" onClick={decrementar} tipo="decrementar" />
        <Botao2 texto="Zerar" onClick={limpar} tipo="limpar" />
      </div>
    </div>
  );
};

export default Contador2;