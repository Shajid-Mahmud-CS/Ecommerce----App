import './App.css';
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Navbar } from './Components/Navbar/Navbar';
import {Home} from './Pages/Home';
import {ShoeCategory} from './Pages/ShoeCategory'
import{ProductDetails} from './Pages/ProductDetails'
import {Profile} from './Pages/Profile'
import{LoginSIgnup} from './Pages/LoginSIgnup'
import{OrderDetails}from './Pages/OrderDetails'
import{Cart} from './Pages/Cart'
import { Footer } from './Components/Footer/Footer';
import { SignUp } from './Pages/SignUp';
import './Pages/CSS/LoginSIgnup.css'
import { ProtectedRoute } from './Components/ProtectedRoute/ProtectedRoute';

function App() {
  
  return (
    <div>
      <BrowserRouter>
       <Navbar/>
       <Routes>
         <Route path="/"element={<Home/>} />
         <Route path="/Addidas"element={<ShoeCategory category="Addidas"/>} />
         <Route path="/Nike"element={<ShoeCategory category="Nike"/>} />
         <Route path="/Puma"element={<ShoeCategory category="Puma"/>} />
         <Route path ="/ProductDetails/:category/:productid" element={<ProtectedRoute><ProductDetails/></ProtectedRoute>}/>
      
         <Route path='/ProfileSettings' element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
         <Route path ="/Login" element ={<LoginSIgnup/>}/>
         <Route path ="/Signup" element = {<SignUp/>}/>
         <Route path="/OrderRequest" element={<ProtectedRoute><OrderDetails /></ProtectedRoute>}/>
         <Route path ="/CartItem" element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
         <Route path='/LogOut' element={<LoginSIgnup/>}/>

       </Routes>
       <Footer/>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
