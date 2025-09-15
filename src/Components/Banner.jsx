import logo from '../assets/logo.jpg'
import '../styles/Banner.css'

function Banner(){
    return(
        <header className="banner">
            <img src={logo} className="banner-logo" alt="logo Sneakers" />
            <div className="banner-content">
                <h1>Sneakers Store</h1>
                <p>Trouver les sneakers de vos rêves</p>
            </div>
        </header>
    )
}
export default Banner ;