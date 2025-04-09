import React, { useEffect, useState } from 'react'
import threedot from '../Assets/side.png'
import './CommentSection.css'
import axios from 'axios'
import sent from '../Assets/sent.png'
import { CommentItem } from '../ProductItem/CommentItem'
export const CommentSection = ({productid}) => {
    const[myComment, setMyComment]= useState('');
    const[allComment, setAllComment]=useState([]);
    const [number, setNumber]= useState(null);

    const Storeuser = localStorage.getItem("user");
    const user = JSON.parse(Storeuser);
    const userid = user.userid;
    const username = user.name;
    const imageUrl = user.imageUrl;

    const fetchComments=async()=>{
      try {
        const response = await axios.get(`http://localhost:5000/getcomment/${productid}`);
        console.log(response.data);
        setAllComment(response.data.comments);
        setNumber(response.data.ncom);
      } catch (error) {
        console.log(error);
      }
    }

    useEffect(()=>{
      fetchComments();
    },[productid]);
   
    const SendComment=async()=>{
  

           try {
            const response = await axios.post(`http://localhost:5000/addcomment/${productid}`,{
               userid,
               username,
               text: myComment,
               imageUrl
            });

            fetchComments();
            setMyComment('');
            console.log("Ok");
           
           } catch (error) {
            alert("Server Error :",error);
           }
    }

   
  return (
    <div className='CommentSection'>
        <h1>Comment <img src={threedot} alt="" />{number}</h1>
        <div className='commentbox'>
          
        {allComment.map((item, i) => (
           
          <CommentItem
            
            key={i}
            username={item.username}
            imageUrl={item.imageUrl}
            userid={item.userid}
            text={item.text}
            timestamp={new Date(item.timestamp).toLocaleDateString()}
            likedByUser={item.reactedby?.includes(userid)}
            react={item.react}
            onReactClick={async (isLiked) => {
              try {
                await axios.post(`http://localhost:5000/reactcomment/${productid}`,{
                  userid,
                  commentTimestamp: item.timestamp,
                  action: isLiked ? 'like' : 'unlike'
                });
                fetchComments(); 
              } catch (error) {
                console.log(error);
              }
            }}
          />
       
        ))}

        </div>
        <div className='urcom'>
         <span><input type="text" name="myComment"  placeholder='Enter Your Comment' value={myComment} onChange={(e)=>setMyComment(e.target.value)}/><img src={sent} alt="" onClick={SendComment}/></span>
        </div>
    </div>
  )
}
