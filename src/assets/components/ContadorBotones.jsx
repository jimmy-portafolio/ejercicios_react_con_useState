import './ContadorBotones.css';
import { useState } from "react"


function ContadorBotones() {
    const [contador,setContador]=useState(0)

    const Incrementar = ()=>{
        setContador(contador + 1)
    }

    const Decrementar = () =>{
        setContador(contador  - 1)
    }

    const Resetear = ()=>{
        setContador(0)
    }
    return (
        <div className="contador">
            <h2>Contador {contador}</h2>
            <div className="botones">
                <button onClick={Incrementar}>Incrementar + 1</button>
                <button onClick={Decrementar}>Decrementar - 1</button>
                <button onClick={Resetear}>Resetear</button>
            </div>
        </div>
    )
}

export default ContadorBotones