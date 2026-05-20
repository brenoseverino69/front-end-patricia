import "../Contador2.css";

const Botao2 = ({ texto, onClick, tipo }) => {
  const classeBotao = `btn2 btn2-${tipo}`;

  return (
    <button className={classeBotao} onClick={onClick}>
      {texto}
    </button>
  );
};

export default Botao2;