import "./App.css";
import BoasVindas from "./componentes/BoasVindas/BoasVindas";
import MensagemSecreta from "./componentes/MensagemSecreta/MensagemSecreta";
import CartaoProduto from "./componentes/CartaoProduto/CartaoProduto";
import Contador2 from "./componentes/Contador2/Contador2";
import Formulario from "./componentes/Formulario/Formulario";

const App = () => {
  return (
    <>
      <BoasVindas nome="Breno" />

      <MensagemSecreta mostrar={true} />
      <MensagemSecreta mostrar={false} />

      <h2>Nossos Produtos</h2>
      
      <div className="container-produtos">
        <CartaoProduto 
          nome="Casa Inteligente" 
          preco={5499.00} 
          imagem="casa11.jpg" 
        />
        
        <CartaoProduto 
          nome="Casa de Luxo" 
          preco={7200.00} 
          imagem="casa2.jpg" 
        />
        
        <CartaoProduto 
          nome="Casa Foda" 
          preco={899.90} 
          imagem="casa3.jpg" 
        />
      </div>

       <hr />
      
      <h2> Contador 2</h2>
      <Contador2 />

      <hr />

      <h2>Formulário de Cadastro</h2>
      <Formulario />

      <hr />
    </>
  );
};

export default App;