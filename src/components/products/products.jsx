import './products.css'
import { useDispatch, useSelector } from 'react-redux'

const Products = () => {

    const getPlants = useSelector(state => state.products.plants);

    return (
        <>
            <article className='product-page'>
                <header>
                    <div>

                    </div>
                    <div>

                    </div>
                    <div>
                        <img src=''/>
                    </div>
                </header>
                <section classname='display-section'>
            
                        {
                            getPlants.map((element) => (
                                <div className='plant-categories'>
                                    <h1>{element.category}</h1>
                                    <div className='plants-box'>
                                    {element.plants.map((plant) => (
                                        <div className='plant-box'>
                                            <img src={plant.image}/>
                                            <h2>{plant.name}</h2>
                                            <p>{plant.description}</p>
                                            <h2>{plant.price}</h2>
                                            <div className='plant-btns'>
                                                <button className='add-btn'>+</button>
                                                <h2>AMT</h2>
                                                <button className='sub-btn'></button>
                                            </div>
                                        </div>
                                    ))}
                                    </div>
                                </div>
                            ))
                        }
                    
                </section>
            </article>
        </>
    )
}

export default Products