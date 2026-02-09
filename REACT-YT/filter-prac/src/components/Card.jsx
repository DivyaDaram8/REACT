import React from 'react'
import './Card.css'


function Card({product}) {
  return (
        <div className="card">
            <h3 className='card-title'>{product.title}</h3>
            <p className="card-description">{product.desc}</p>
            <i>Price: {product.price}</i>
        </div>
  )
}

export default Card;