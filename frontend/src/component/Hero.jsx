
import './Hero.css'
import profileImage from '../assets/Muhammad Tayyab.png'

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">

                <span className="hero-brand">
                    MT-TaYbii
                </span>

                <h1>
                    Muhammad Tayyab
                </h1>

                <p>
                    Welcome to my professional portfolio.
                    I am Muhammad Tayyab, also known as MT-TaYbii.
                    This platform showcases my skills, projects,
                    technical work and the growing TaYbii brand.
                </p>

                <div className="hero-buttons">
                    <a href="#projects">Explore Projects</a>
                    <a href="/Muhammad Tayyab Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-btn"
                    > View Resume</a>
                    <a href="#contact">Contact Me</a>
                </div>

            </div>

            <div className="hero-image">
                <img
                    src={profileImage}
                    alt="Muhammad Tayyab, founder of the TaYbii brand"
                    width="400"
                    height="400"
                />
            </div>
        </section>
    )
}

export default Hero