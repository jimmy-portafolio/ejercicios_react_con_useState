import React, { useState } from 'react'
import './ContadorClick.css'

function ContadorClick() {
    const [clicks, setClicks] = useState(0)

    const hacerClick = () => setClicks(clicks + 1)

    return (
        <div className="click-counter">
            <h2>Contador de Clicks</h2>
            <div 
                className="click-area"
                onClick={hacerClick}
            >
                <p>Haz click aquí</p>
                <span className="contador-numero">{clicks}</span>
            </div>
            <button onClick={() => setClicks(0)}>Reiniciar</button>
        </div>
    )
}

export default ContadorClick