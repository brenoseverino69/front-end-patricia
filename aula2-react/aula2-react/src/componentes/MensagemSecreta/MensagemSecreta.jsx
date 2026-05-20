import "./MensagemSecreta.css";

const MensagemSecreta = ({ mostrar }) => {
    return(
        <>
            {mostrar && <h1>Essa é a mensagem secreta</h1>}
        </>
    )
}

export default MensagemSecreta