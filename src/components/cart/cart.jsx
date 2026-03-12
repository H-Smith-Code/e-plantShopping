import { useSelector, useDispatch } from 'react-redux'
import './cart.css'
import { removeFromCart, increaseQuantity, decreaseQuantity, calcTotal, cartQuantity, closeCart, closeProds, openCheckOut, clearItems } from '../slice/productSlice'

const Cart = () => {
    const dispatch = useDispatch();
    const cartList = useSelector(state => state.products.cart)
    const total = useSelector(state => state.products.total)

    console.log("Cart list:", cartList);

    return (
        <>
            <article className='cart-page'>
                <div className='cart-box'>
                    <h1>Total: ${total}</h1>

                    {
                        cartList.map((plant) => (
                        <div className='cart-item' key={plant.id}>
                            <img src={plant.image}/>
                            <h2>{plant.name}</h2>
                            <p>{plant.description}</p>
                            <h2>{plant.price}</h2>
                            <div className='cart-btns'>
                                <button 
                                className='inc-btn'
                                onClick={() => {
                                    dispatch(increaseQuantity(plant.id))
                                    dispatch(calcTotal())
                                    dispatch(cartQuantity())
                                }}
                                >+</button>
                                <h2>{plant.quantity}</h2>
                                <button 
                                className='dec-btn'
                                onClick={() => {
                                    dispatch(decreaseQuantity(plant.id))
                                    dispatch(calcTotal())
                                    dispatch(cartQuantity())
                                }}
                                >-</button>
                                <button 
                                className='remove-btn'
                                onClick={() => {
                                    dispatch(removeFromCart(plant))
                                    dispatch(calcTotal())
                                    dispatch(cartQuantity())
                                }}
                                >Remove</button>
                            </div>
                        </div>
                        ))
                    }

                    <button className='cont-btn' onClick={() => dispatch(closeCart())}>Continue Shopping</button>

                    <button className='cont-btn' onClick={() => {
                        dispatch(clearItems())
                        dispatch(calcTotal())
                        dispatch(cartQuantity())
                        }}>Clear Cart</button>

                    <button className='cont-btn' onClick={() => dispatch(openCheckOut())}>Checkout</button>

                </div>
            </article>
        </>
    )
}

export default Cart