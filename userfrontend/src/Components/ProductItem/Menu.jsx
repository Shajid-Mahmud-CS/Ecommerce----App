import React from 'react'
import './Menu.css'
import del from "../Assets/delete.png"
export const Menu = (props) => {
  const handleChange=(e)=>{
    e.stopPropagation(); 
    props.onClick(props._id);
  }
  return (
    <div className="menu-item">
      
    <div className='menu-img'>
    <img src={props.imageUrl} alt="" />
    </div>
    <div className="menu-item-price">
      <p>{props.name}</p>
      <p>{props.newprice} $</p>
      <p className='divide'><span>{props.oldprice} $</span><span><img src={del} alt="" onClick={handleChange} /></span></p>
    </div>
  
    
    
  </div>
  )
}
