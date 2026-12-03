import { useState, useEffect } from 'react'

function Navbar(){
    const [text, setText] =useState('MT-Taybii')
    useEffect(() => {
        console.log('Navbar Loaded')
    }, [])
    const name = 'Muhammad Tayyab'
    console.log(name[0])
    console.log(name[1])
    console.log(name[2])
    console.log(name[3])
    console.log(name[4])
    console.log(name[5])
    console.log(name[6])
    console.log(name[7])

    console.log(name[8])

    console.log(name[9])
    console.log(name[10])
    console.log(name[11])
    console.log(name[12])
    console.log(name[13])
    console.log(name[14])



    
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