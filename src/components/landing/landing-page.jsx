import './landing-page.css'
import Products from '../products/products.jsx';
import { useSelector, useDispatch } from 'react-redux';
import { openProds } from '../slice/productSlice.jsx';

const Landing = () => {

    const dispatch = useDispatch()
    const showProducts = useSelector(state => state.products.prodReveal)

    return (
        <>
            <article className='landing-page'>
                <section className='landing-overlay'>
                    <section className='landing-left'>
                        <h1>Welcome to Paradise Nursery</h1>
                        <div className='line'></div>
                        <h2>Where Green Meets Scenery</h2>
                        <button onClick={() => dispatch(openProds())}>Get Started</button>
                    </section>
                    <section className='landing-right'>
                        <h2>
                            Explore a hand‑picked collection of vibrant, healthy plants designed to thrive in any home or workspace. 
                            Whether you’re just starting your plant journey or expanding your indoor jungle, 
                            we make it simple to find the perfect green companion.<br/><br/>
                            Why People Love Shopping Here<br/>
                            • 	🌱 Beautiful, thriving plants delivered with care<br/>
                            • 	🪴 Styles for every space — tropicals, succulents, air‑purifiers, and more<br/><br/>
                            Grow your sanctuary, one plant at a time.
                        </h2>
                    </section>
                </section>
            </article>
            <div className={`products-reveal ${showProducts ? 'visible' : ''}`}>
                <Products />
            </div>
        </>
    )
}

export default Landing