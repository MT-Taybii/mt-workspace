import { useState, useEffect } from 'react'

function Navbar(){
    const [text, setText] =useState('MT-Taybii')
    useEffect(() => {
        console.log('Navbar Loaded')
    }, [])
    const name = 'Muhammad Tayyab'

    for (let i = 0; i < name.length; i++){
        console.log(name[i])
    }
    const name2 = 'Tayyab'
    console.log(name2.length)

    
    return(
        <nav>
            <h2>{text}</h2>
            <button onClick={() => setText('Muhammad Tayyab')}>
                Change name
            </button>
            <div>
                <a href="/">Home</a>
                <a href="/">Login</a>
            </div>
        </nav>
    )
    
}
export default Navbar
   