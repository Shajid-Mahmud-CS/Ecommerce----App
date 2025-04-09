import React, { useEffect, useState } from 'react'
import './CommentItem.css'
import heart from '../Assets/heart.png'
import red from '../Assets/red.png'
export const CommentItem = (props) => {
    const [liked, setLiked] = useState(props.likedByUser || false);
    const handleClick = () => {
        props.onReactClick(!liked); 
        setLiked(!liked);
      }
      useEffect(() => {
        setLiked(props.likedByUser); 
      }, [props.likedByUser]);
    
  return (
    <div className='comment-item'>
         <div className='first-div'>
           <div className='e'>
           <img src={props.imageUrl} alt="" />
           </div>
           <div className='f'>
           <p className='time1'>{props.username}</p>
           </div>
           <div className='f'>
           <p className='time'>{props.timestamp}</p>
           </div>
           
         </div>
         <div className='comm'>
            <p>{props.text}</p>
         </div>
         <div className='react'>
            <img src={liked ? red : heart}alt=""onClick={handleClick} />
            <span>{props.react}</span>
         </div>

    </div>
  )
}
