import React, { useState } from 'react'
import './InterruptorLuz.css'
function InterruptorLuz() {
    const [encendido,setEncendido] = useState('false');

    const iluminacion = ()=>{
        setEncendido(!encendido)
    }
    return (
        <div className={encendido ? 'luz-on' : 'luz-off'}>
            <h2>LUZ: {encendido ? 'Encendido' : 'Apagado'}</h2>
            <button onClick={iluminacion}>{encendido ? 'click Apagar': 'click Encender'}</button>
        </div>
    )
}

export default InterruptorLuz