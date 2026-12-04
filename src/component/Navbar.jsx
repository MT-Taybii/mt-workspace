import { useState, useEffect } from 'react'
function Navbar(){
    const [text, setText] = useState('M')
    const name = 'Muhammad Tayyab'
    const [index, setIndex] = useState(1)
    useEffect(() => {
        const timer = setTimeout(() =>{
            setText(text + name[index])
            setIndex(index + 1)
        }, 500)
        return () => clearTimeout(timer)
        
    }, [index])
    
    return(
        <nav>
            <h2>{text}</h2>
            
            <div>
                <a href="/">Home</a>
                <a href="/">Login</a>
            </div>
        </nav>
    )
    
}
export default Navbar
   