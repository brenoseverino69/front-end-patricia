import { useState } from "react"
import "./Contador.css"

const Contador = () => {
    const [contador, setContador] = useState(0)

    return(
        <div>
            <h3>
                Contador: {contador}
            </h3>

            <button
                className="btn-incrementar"
                onClick={() => setContador(contador + 1)}
            >
                Incremento
            </button>
        </div>
    )
}

export default Contador