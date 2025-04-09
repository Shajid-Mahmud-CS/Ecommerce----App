import React from 'react'
import './Item.css'
export const Item = (props) => {
  return (
    <div className="item">
      
      <div className='Item-image'>
      <img src={props.imageUrl} alt="" />
      </div>
      <div className="item-price">
        <h1>{props.name}</h1>
        <h2 className='diet'>{props.newprice} $</h2>
        <h3>{props.oldprice} $</h3>
      </div>
      
    
      
      
    </div>
  )
}
