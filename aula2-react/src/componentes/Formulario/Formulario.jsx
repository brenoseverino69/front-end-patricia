import { useState } from "react";
import "./Formulario.css";

const Formulario = () => {
  const [dados, setDados] = useState({
    nome: "",
    email: "",
    telefone: ""
  });

  const mudarCampo = (evento) => {
    const nomeDoCampo = evento.target.name;
    const valorDigitado = evento.target.value;

    setDados({
      ...dados,
      [nomeDoCampo]: valorDigitado
    });
  };

  const enviarFormulario = (evento) => {
    evento.preventDefault();
    
    alert(`Cadastro Realizado!\n\nNome: ${dados.nome}\nEmail: ${dados.email}\nTelefone: ${dados.telefone}`);
    
    setDados({ nome: "", email: "", telefone: "" });
  };

  return (
    <div className="formulario-container">
      <form onSubmit={enviarFormulario}>
        <div className="campo">
          <label>Nome:</label>
          <input 
            type="text" 
            name="nome"
            value={dados.nome} 
            onChange={mudarCampo} 
            required 
          />
        </div>

        <div className="campo">
          <label>Email:</label>
          <input 
            type="email" 
            name="email"
            value={dados.email} 
            onChange={mudarCampo} 
            required 
          />
        </div>

        <div className="campo">
          <label>Telefone:</label>
          <input 
            type="tel" 
            name="telefone"
            value={dados.telefone} 
            onChange={mudarCampo} 
            required 
          />
        </div>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
};

export default Formulario;