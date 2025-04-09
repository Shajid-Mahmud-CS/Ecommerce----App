import React from 'react'
import './Subscribe.css'
export const Subscribe = () => {
  return (
    <div className='subscribe'>
        <p>Latest Product</p>
        <p>You dont want to miss</p>
        <p>For More Update Subscribe</p>
        <div className='mail'>
            <input type="email" name='email'placeholder='Enter email' />
            <button>Subscribe</button>
        </div>
    </div>
  )
}
