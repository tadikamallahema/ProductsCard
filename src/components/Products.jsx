import React from 'react'
import items from './Data.jsx';
import '../assets/items.css';

const Products = () => {
  return (
    <div className='products-grid'>
      {items.map((item)=>(
        <div key={item.id} className='product-card'>
            <img src={item.image} alt={item.title}/>
            <h3>{item.title}</h3>
            <h2>{item.description}</h2>
            <p className='price'>{item.price}</p>
            <p>{item.rating}</p>
            <button>Add to Cart</button>
        </div>
      ))}
    </div>
  )
}

export default Products
