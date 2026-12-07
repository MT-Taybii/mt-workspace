import './Hero.css'
import profileImage from '../assets/muhammad-tayyab-profile.jpeg'

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Muhammad Tayyab</h1>
                <p>
                    Welcome to my personal portfolio.
                    Explore my skills, projects and work.
                </p>
                
                <div className="hero-buttons">
                <button>Get Started</button>
                <button>Explore Projects</button>
                </div>

                
            </div>
            <div className="hero-image">
                    <img 
                    src={profileImage}
                    alt="Muhammad Tayyab - Personal Portfolio"
                    width="400"
                    height="400" 
                    />
                </div>
        </section>
    )
}

export default Hero