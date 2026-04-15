import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <h1>Pizzaria</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <div className='btn-div'>
            <button className='btn-login'>Login</button>
            <button className='btn-signup'>Sign Up</button>
      </div>
    </header>
  )
}

export default Header