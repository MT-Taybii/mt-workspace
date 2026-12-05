import { useState, useEffect } from 'react'
function Navbar() {
    const [text, setText] = useState('M')
    const names = ['MT-TaYbii', 'Muhammad Tayyab']
    const [wordIndex, setWordIndex] = useState(0)
    const [index, setIndex] = useState(1)
    const [isDeleting, setIsDeleting] = useState(false)
    const name = names[wordIndex]
    const [navHeight, setNavHeight] = useState(70)

    useEffect(() => {


        const timer = setTimeout(() => {
            if (isDeleting) {
                if (index > 1) {
                    setText(text.slice(0, -1))
                    setIndex(index - 1)
                } else {
                    setText('')
                    setIndex(0)
                    setWordIndex((prev) => (prev + 1) % names.length)
                    setIsDeleting(false)

                }
            }
            else {
                if (index >= name.length) {
                    const pause = setTimeout(() => {
                        setIsDeleting(true)
                    }, 3500)
                    return () => clearTimeout(pause)
                }
                setText(name.slice(0, index + 1))
                setIndex(index + 1)

            }

        }, 250)
        return () => clearTimeout(timer)

    }, [index, isDeleting, text])
    return (
        <nav style={{ height: `${navHeight}px` }}>
            <div className="nav-logo">
                <h2>{text}
                    <span className='underscore'>_</span>
                </h2>
            </div>

            <div className='nav-links'>
                <a href="/">Home</a>
                <a href="/">Projects</a>
                <a href="/">Login</a>
            </div>

            <div className="height-controls">
                <button onClick={() => setNavHeight(navHeight + 10)}>up</button>
                <button onClick={() => setNavHeight(navHeight - 10)}>down</button>
            </div>
        </nav>
    )

}
export default Navbar