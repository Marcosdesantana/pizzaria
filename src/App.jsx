import {BrowserRouter, Routes , Route , Link} from 'react-router-dom'
import Header from '../componets/header'
import Footer from '../componets/footer'
import Home from '../pages/home'
import Menu from '../pages/menu'
import Contact from '../pages/contact'


function App() {

  return (
    <>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
    </>
  )
}

export default App
