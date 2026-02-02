import toast from 'react-hot-toast';
import  styles from './ProductBoxCart.module.css'

import { IoMdStar } from "react-icons/io";

import {useNavigate} from 'react-router-dom'

import { useState } from 'react';

const ProductBoxCart = ({singleProduct}) => {

  const navigate = useNavigate();

  const [Token,setToken] = useState(sessionStorage.getItem("Token"));

   const [count,setCount] = useState(JSON.parse(sessionStorage.getItem("countNumber")));

  const handleRemoveProduct = async()=>{
   const res = await fetch(`http://localhost:5001/product/cart/delete/${singleProduct._id}`,{
    method:"DELETE",
    headers:{
      Authorization:`Bearer ${Token}`,
    }
   });

   const data = await res.json();
   toast.success(data.message);
   const num = count - 1;
   sessionStorage.setItem("countNumber",JSON.stringify(num));
  }

  return (
    <>
      <div id={styles["cart-main-box"]}>
       <div id={styles.imgDivBox}>
        <img src={`http://localhost:5001${singleProduct.ProductImageURL}`} alt="image" />
       </div>

       <div id={styles.content}>

         <div id={styles.name}>
          <p>{singleProduct.ProductName}</p>
         </div>

         <div id={styles.reviews}>
          <h5>{`₹${singleProduct?.Prize &&
             Number(singleProduct.Prize).toLocaleString('en-IN')}`}</h5>
          <p> <span>{singleProduct.Ratings}<IoMdStar /></span> {singleProduct.Reviews}</p>
         </div>

         <div id={styles.buttons}>
           <button id={styles.remove} onClick={handleRemoveProduct}>Remove Item</button>
           <button id={styles.view} onClick={()=>{navigate(`/product/${singleProduct.ProductID}`)}}>View Details</button>
         </div>
       </div>

      </div>
    </>
  )
}

export default ProductBoxCart
