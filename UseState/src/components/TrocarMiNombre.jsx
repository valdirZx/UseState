import React, { useState } from 'react'

const TrocarMiNombre = () => {
    const [name, trocanome] = useState("maria")
    return (
        <div>
            <p>Mi nombre es: {name}</p>
            <button onClick={() => trocanome("joão")}>
                aperte para trocar pra joão
            </button>
        </div>
    )
}

export default TrocarMiNombre