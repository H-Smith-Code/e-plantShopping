import { useSelector, useDispatch } from 'react-redux'
import './cart.css'
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../slice/productSlice'

const Cart = () => {
    const dispatch = useDispatch();
    const cartList = useSelector(state => state.products.cart)

    console.log("Cart list:", cartList);

    return (
        <>
            <article className='cart-page'>
                <div className='cart-box'>
                    {
                        cartList.map((plant) => (
                        <div className='plant-box' key={plant.id}>
                            <img src={plant.image}/>
                            <h2>{plant.name}</h2>
                            <p>{plant.description}</p>
                            <h2>{plant.price}</h2>
                            <div className='cart-btns'>
                                <button 
                                className='inc-btn'
                                onClick={() => dispatch(increaseQuantity(plant.id))}
                                >+</button>
                                <h2>{plant.quantity}</h2>
                                <button 
                                className='dec-btn'
                                onClick={() => dispatch(decreaseQuantity(plant.id))}
                                >-</button>
                                <button 
                                className='remove-btn'
                                onClick={() => dispatch(removeFromCart(plant))}
                                >Remove</button>
                            </div>
                        </div>
                        ))
                    }
                </div>
            </article>
        </>
    )
}

export default Cart