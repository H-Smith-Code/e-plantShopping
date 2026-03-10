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
                                            <h3>{plant.name}</h3>
                                            <p>{plant.description}</p>
                                            <h3>{plant.price}</h3>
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