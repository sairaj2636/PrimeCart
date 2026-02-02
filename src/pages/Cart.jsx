import './Cart.css'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductBoxCart from '../components/ProductBoxCart'

import toast from 'react-hot-toast';

import { useState } from 'react';
import { useEffect } from 'react';
import {useNavigate} from 'react-router-dom'

const Cart = () => {

  const [Token,setToken] = useState(sessionStorage.getItem("Token"));

  const [cartItems,setCartItems] = useState([]);

  const itemDiscount = cartItems.length > 0 ? cartItems.map((product)=>{
   return product.Discount
  }) : null;

  const totalPrizeArray = cartItems.map((product)=>{ return Number(product.Prize)});

  
  const prize = totalPrizeArray.reduce((acc, curr) => {
  return acc + curr;
  }, 0);
  
  const totalAmount = prize > 500 ? prize + 7 : prize > 0 ? prize + 40 : 0;

  const navigate = useNavigate();

  // useEffect(() => {
  //  window.scrollTo(0, 0);
  //  }, []);

  const handleLogin = () =>{
  toast.loading('Wait page is load...');
  setTimeout(()=>{
  toast.dismiss();
  navigate('/login');
  },2000)
  }

  if(Token){
    useEffect(()=>{
    const fetchData = async()=>{
     const res = await fetch('http://localhost:5001/product/cart/items',{
      method:"GET",
      headers:{
        Authorization:`Bearer ${Token}`
      }
     });

     const data = await res.json();
     
     if(data.addedProducts){
      setCartItems(data.addedProducts);
     }else if(data.errMessage){
       toast.error("Please login again!.");
     }

    }
    fetchData();
    },[]);
  }


  return (
    <>
      <div id="cart-main">
        <Navbar />
        <div id="cart-main-box">
            <div id="inner-main-box">
                <div id="inner-part1">
                    {cartItems.map((product)=>{
                     return <ProductBoxCart key={product._id} singleProduct={product}/> 
                    })}

                    {Token && cartItems.length === 0 && <div id="empty-cart">
                      <h4>Oops ! the cart is empty , add products...</h4>
                      <br />
                       { !Token && <button onClick={handleLogin}>Login</button>}
                    </div>}
                    
                    {!Token && <div id="empty-cart">
                      <h4>Oops ! the cart is empty , add products...</h4>
                      <br />
                       { !Token && <button onClick={handleLogin}>Login</button>}
                    </div>}
                    

                </div>


                <div id="inner-part2">
                    <div id="inner-part2-box">
                        <h4>Order Summary</h4>

                        <div className="items-main">
                         <div className="items-main-inner1">
                          <p>Prize ({cartItems.length} items)</p>
                         </div>
                         <div className="items-main-inner2">
                          <p>₹{prize ? Number(prize).toLocaleString('en-IN'):"0"}</p>
                         </div>
                        </div>

                       {cartItems.length < 2 && <div className="items-main">
                         <div className="items-main-inner1">
                          <p>Discount</p>
                         </div>
                         <div className="items-main-inner2">
                          <p>%{itemDiscount ? itemDiscount : "0"}</p>
                         </div>
                        </div>}
                        
                        {prize > 500 && <div className="items-main">
                         <div className="items-main-inner1">
                          <p>Handling Charges</p>
                         </div>
                         <div className="items-main-inner2">
                          <p>₹7</p>
                         </div>
                        </div>}

                        <div className="items-main">
                         <div className="items-main-inner1">
                          <p className={prize > 500 ? "cancel" : ""}>Delivery Charges</p>
                         </div>
                         <div className="items-main-inner2">
                          <p>₹{prize ? prize > 500 ? "0" : "40" : "0"}</p>
                         </div>
                        </div>

                        <hr />
                        <div className="items-main">
                         <div className="items-main-inner1">
                          <p id='total-amount'>Total amount</p>
                         </div>
                         <div className="items-main-inner2">
                          <p id='total-amount'>₹{totalAmount ? `${Number(totalAmount).toLocaleString('en-IN')}`: "0"}</p>
                         </div>
                        </div>
                        <hr />
                        {cartItems.length === 1 &&  <p id='discount-statement'>You will get {itemDiscount}% discount on this order.</p>}
                        {cartItems.length >= 2 &&  <p id='discount-statement'>You will get maximum discount on this order.</p>}

                        {cartItems.length > 0 && <div id="cart-buttons">
                          <button id='placeBtn'>Place Order</button>
                          <button id='changeBtn'>Change Address</button>
                        </div>}
                        
                    </div>
                </div>
            </div>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Cart
