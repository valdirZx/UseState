import React, { useState } from 'react'

const DesafioInsano = () => {

    const [count, setCount] = useState(10)

    return (
        <div>
            <p>some e subtraia 5: {count}</p>
            <button onClick={() => setCount(count + 5)}>
                some +5
            </button>
            <button onClick={() => setCount(count - 5)}>
                subtraia -5
            </button>

            {count < 0 && setCount(0)}
        </div>
    )
}

export default DesafioInsano