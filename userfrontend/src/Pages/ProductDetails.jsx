import React from 'react'
import { DisplayProduct } from '../Components/DisplayProduct/DisplayProduct'
import { ProductDescriptionPath } from '../Components/ProductPath/ProductDescriptionPath'

export const ProductDetails = () => {
  return (
    <div>
       <ProductDescriptionPath/>
      <DisplayProduct/>
    </div>
  )
}
