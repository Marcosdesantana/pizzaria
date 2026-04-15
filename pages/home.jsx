import imagem from '../imagens/pizzapng.png'
import {  FaFacebook, FaInstagram, FaTwitch, FaWhatsapp } from 'react-icons/fa';

function Home() {
  return (
    <div className='home'>
      <div className='div-text'>
        <h2>Bem-vindo à <spam>Pizzaria!</spam></h2>
        <h3>Experimente o sabor perfeito!</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas nulla architecto quia aspernatur necessitatibus assumenda id consequuntur magni nesciunt ad vitae, aliquid nostrum possimus eaque eligendi, quos saepe placeat ex!
        </p>
        <div className='redes'>
          <p><FaWhatsapp /></p>
          <p><FaFacebook /></p>
          <p><FaInstagram /></p>
          <p><FaTwitch /></p>
        </div>
      </div>
      <div className='div-image'>
        <img src={imagem} alt="pizza-home" />
      </div>
    </div>
  )
}

export default Home