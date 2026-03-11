import './products.css'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, calcTotal, cartQuantity } from '../slice/productSlice.jsx'
import Cart from '../cart/cart.jsx'
import { useState } from 'react'

const Products = () => {

    const dispatch = useDispatch();
    const getPlants = useSelector(state => state.products.plants);
    const cart = useSelector(state => state.products.cart);
    const cartNumber = useSelector(state => state.products.quantity);

    const [ShowCart, setShowCart] = useState(false)

    const goToCart = () => {
        if(ShowCart) {
            setShowCart(false)
        }
        else{
            setShowCart(true)
        }
    }

    return (
        <>
            <article className='product-page'>
                <header>
                    <div>
                        <h2>Welcome to Paradise Nursery</h2>
                        <h3>Where Green Meets Scenery</h3>
                    </div>
                    <div>
                        <h1>Browse Our Catelogue</h1>
                    </div>
                    <div>
                        <h1 onClick={() => goToCart()}>🛒<span>{cartNumber}</span></h1>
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
            <div className={`cart ${ShowCart ? 'visible' : ''}`}>
                <Cart />
            </div>
        </>
    )
}

export default Products