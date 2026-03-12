import './products.css'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, calcTotal, cartQuantity, closeProds, openCart } from '../slice/productSlice.jsx'
import cartImage from '../../images/icons8-cart-50.png'
import Cart from '../cart/cart.jsx'

const Products = () => {

    const dispatch = useDispatch();
    const getPlants = useSelector(state => state.products.plants);
    const cart = useSelector(state => state.products.cart);
    const cartNumber = useSelector(state => state.products.quantity);
    const showCart = useSelector(state => state.products.cartReveal);

    return (
        <>
            <article className='product-page'>
                <header>
                    <div onClick={() => dispatch(closeProds())}>
                        <h2>Welcome to Paradise Nursery</h2>
                        <h3>Where Green Meets Scenery</h3>
                    </div>
                    <div>
                        <h1>{showCart ? 'Cart' : 'Browse Our Catalogue'}</h1>
                    </div>
                    <div>
                        <h1 onClick={() => dispatch(openCart())}>
                            <img src={cartImage}/>
                            <span> {cartNumber}</span>
                        </h1>
                    </div>
                </header>
                <section classname='display-section'>
            
                        {
                            getPlants.map((element) => (
                                <div className='plant-categories'>
                                    <h1>{element.category}</h1>
                                    <div className='plants-box'>
                                    {element.plants.map((plant) => (
                                        <div className='plant-box' key={plant.id}>
                                            <img src={plant.image}/>
                                            <h2>{plant.name}</h2>
                                            <p>{plant.description}</p>
                                            <p>Price: {plant.cost}</p>
                                            <button
                                            className={`add-btn ${cart.some(item => item.id === plant.id) ? 'disabled' : ''}`}
                                            onClick={() => {
                                                dispatch(addToCart(plant))
                                                dispatch(calcTotal())
                                                dispatch(cartQuantity())
                                            }}
                                            disabled={cart.some(item => item.id === plant.id)} // Disable if already in cart
                                            >Add to cart</button>
                                        </div>
                                    ))}
                                    </div>
                                </div>
                            ))
                        }
                    
                </section>
            </article>
            <div className={`cart ${showCart ? 'visible' : ''}`}>
                <Cart />
            </div>
        </>
    )
}

export default Products