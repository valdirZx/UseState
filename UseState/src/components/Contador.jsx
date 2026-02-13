import React, { useState } from 'react'

const Contador = () => {
    const [count, setCount] = useState(0)
    return (
        <div>
            <p>Contador insano</p>
            <button onClick={() => setCount(count + 1)}>
                clique para aumentar em 1: {count}
            </button>
        </div>
    )
}

export default Contador