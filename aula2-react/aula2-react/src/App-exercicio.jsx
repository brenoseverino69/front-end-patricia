import "./App.css";
import BoasVindas from "./componentes/BoasVindas/BoasVindas";
import MensagemSecreta from "./componentes/MensagemSecreta/MensagemSecreta";
import CartaoProduto from "./componentes/CartaoProduto/CartaoProduto";

const App = () => {
  return (
    <>
      <BoasVindas nome="Breno" />

      <MensagemSecreta mostrar={true} />
      <MensagemSecreta mostrar={false} />

      <hr />
      
      <h2>Nossos Produtos</h2>
      
     
      <div className="container-produtos">
        <CartaoProduto 
          nome="Casa Inteligente" 
          preco="5.499,00" 
          imagem="casa11.jpg" 
        />
        
        <CartaoProduto 
          nome="Casa de Luxo" 
          preco="7.200,00" 
          imagem="casa2.jpg" 
        />
        
        <CartaoProduto 
          nome="Casa Foda" 
          preco="899,90" 
          imagem="casa3.jpg" 
        />
      </div>
    </>
  );
};

export default App;