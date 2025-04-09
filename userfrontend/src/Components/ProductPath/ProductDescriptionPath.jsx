import React from 'react'
import './ProductDescriptionPath.css'
import { useParams } from 'react-router-dom'

export const ProductDescriptionPath = () => {
  const {category, productid} = useParams();
  return (
    <div className='path'>
        Product description / {category} / {productid}
    </div>
  )
}
