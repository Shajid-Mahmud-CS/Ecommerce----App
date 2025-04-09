import React ,{useState}from 'react'
import './CSS/UploadBanner.css'
import axios from 'axios';
export const UploadBanner = () => {
    //nikebanner, pumabanner, addidasbanner,newcollectionbanner,popularbanner

     const [formData,setFormData] = useState({
       
        image: null,
        nikebanner: false,
        pumabanner: false,
        addidasbanner: false,
        newcollectionbanner: false,
        popularbanner: false,
    
      });
    
      
      const handleFileChange =(e)=>{
        setFormData({...formData, image:e.target.files[0]});
      }
    
      const handleSubmit=async(e)=> {
          e.preventDefault();
    
          if ( !formData.image ) {
            alert("Please fill in all fields.");
            return;
          }
          
          const data = new FormData();
          
          data.append("image", formData.image);
          data.append("nikebanner", formData.nikebanner ? "true" : "false");
          data.append("pumabanner", formData.pumabanner ? "true" : "false");
          data.append("addidasbanner", formData.addidasbanner ? "true" : "false");
          data.append("popularbanner", formData.popularbanner ? "true" : "false");
          data.append("newcollectionbanner", formData.newcollectionbanner ? "true" : "false");
    
          try {
    
            const response = await axios.post("http://localhost:5000/uploadbanner", data , {headers: {"Content-Type":"multipart/form-data"},});
    
              setFormData({  image: null });
              alert("Banner Uploaded Successfull");
          
          } catch (error) {
            console.log("Upload Error : ", error);
            alert("Upload Failed !!");
          }
    
    
      }
  return (
    <div className='Upload'>
      <div className="formban">
      <div className="box">
        <input type="checkbox" name="nikebanner" checked={formData.nikebanner} onChange={(e)=>setFormData({...formData,nikebanner:e.target.checked})}/>
        <p>Nike</p>
      </div>
      <div className="box">
        <input type="checkbox" name="pumabanner" checked={formData.pumabanner} onChange={(e)=>setFormData({...formData,pumabanner:e.target.checked})}/>
        <p>Puma</p>
      </div>
      <div className="box">
        <input type="checkbox" name="addidasbanner" checked={formData.addidasbanner} onChange={(e)=>setFormData({...formData,addidasbanner:e.target.checked})}/>
        <p>Addidas</p>
      </div>
      <div className="box">
        <input type="checkbox" name="popularbanner" checked={formData.popularbanner} onChange={(e)=>setFormData({...formData,popularbanner:e.target.checked})}/>
        <p>Popular</p>
      </div>
      <div className="box">
        <input type="checkbox" name="newcollectionbanner" checked={formData.newcollectionbanner} onChange={(e)=>setFormData({...formData,newcollectionbanner:e.target.checked})}/>
        <p>New Collection</p>
      </div>
      <div className='hello1'>
      <input type='file' accept="image/*" onChange={handleFileChange}/>
      </div>
      <div className="upload">
        <button onClick={handleSubmit}>Upload To Database</button>
      </div>
        </div> 
    </div>
  )
}
