
function Contact() {
  return (
    <div className='contact'>
      <div>
        <h1>Contato</h1>
        <h2>Entre em contato conosco!</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>  
      </div>
      <div className='contact-form'>
        <form>
          <input type="text" placeholder="Seu Nome" required/>
          <input type="number" placeholder="Seu Numero" required/>
          <textarea placeholder="Sua Mensagem" required></textarea>
          <button type="submit">Enviar</button>
        </form>
      </div>
    </div>
  )
}

export default Contact