import image from '../imagens/pizza2.jpg'

function Menu() {
    const menuItems = [
        { id: 1, name: 'Pizza Margherita', price: 25.00 , description: 'Pizza com molho de tomate, mussarela e manjericão' },
        { id: 2, name: 'Pizza Pepperoni', price: 30.00, description: 'Pizza com molho de tomate, mussarela e pepperoni' },
        { id: 3, name: 'Pizza Vegetariana', price: 28.00, description: 'Pizza com molho de tomate, mussarela e vegetais' },
        { id: 1, name: 'Pizza Margherita', price: 25.00 , description: 'Pizza com molho de tomate, mussarela e manjericão' },
        { id: 2, name: 'Pizza Pepperoni', price: 30.00, description: 'Pizza com molho de tomate, mussarela e pepperoni' },
        { id: 3, name: 'Pizza Vegetariana', price: 28.00, description: 'Pizza com molho de tomate, mussarela e vegetais' },
        { id: 1, name: 'Pizza Margherita', price: 25.00 , description: 'Pizza com molho de tomate, mussarela e manjericão' },
        { id: 2, name: 'Pizza Pepperoni', price: 30.00, description: 'Pizza com molho de tomate, mussarela e pepperoni' },
        { id: 3, name: 'Pizza Vegetariana', price: 28.00, description: 'Pizza com molho de tomate, mussarela e vegetais' },
        { id: 1, name: 'Pizza Margherita', price: 25.00 , description: 'Pizza com molho de tomate, mussarela e manjericão' },
        { id: 1, name: 'Pizza Margherita', price: 25.00 , description: 'Pizza com molho de tomate, mussarela e manjericão' },
        { id: 2, name: 'Pizza Pepperoni', price: 30.00, description: 'Pizza com molho de tomate, mussarela e pepperoni' }
    ];
    return (
        <div className='menu'>
            <div>
                <h2>Menu</h2>
                <p>Confira nossas deliciosas opções de pizzas!</p>
            </div>
            <ul>
                {menuItems.map(item => (
                    <li className="item-sabores" key={item.id}>
                        <div className='item-image'>
                            <img src={image} alt={item.name} />
                        </div>

                        <div className='item-info'>
                            <div>
                                <h3>{item.name}</h3>
                                <h3>R$ {item.price.toFixed(2)}</h3>
                                <p>{item.description}</p>
                            </div>
                            <div>
                                <button className='btn-adicionar-carinho'>Adicionar ao Carrinho</button>
                            </div>   
                        </div>    
                    </li>
                ))
                }

            </ul>
        </div>
    )
}
export default Menu