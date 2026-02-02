import styles from './ProductCardNew.module.css'

import { IoMdStar } from "react-icons/io";

import {useNavigate} from 'react-router-dom'

const ProductCardNew = ({OneProduct}) => {

  const prize = Number(OneProduct.Prize); 
  const formattedPrize = prize.toLocaleString('en-IN'); 

  const navigate = useNavigate();

  return (
    <>
      <div id={styles.productBox} onClick={()=>{navigate(`/product/${OneProduct._id}`)}}>
      <div id={styles.imgDivBox}>
        <img src={`http://localhost:5001${OneProduct.ProductImageURL}`} alt="image" />
      </div>
      <div id={styles.content}>
      <div id={styles.ProductName}>
        <p>{OneProduct.ProductName}</p>
      </div>
      <div id={styles.Ratings}>
        <div id={styles.number}>{OneProduct.Ratings}{<IoMdStar />}</div>
        <div id={styles.review}>{OneProduct.Reviews}</div>
      </div>
      <div id={styles.Price}>
        <h5>₹{formattedPrize}</h5>  
      </div>
      </div>
    </div> 
    </>
  )
}

export default ProductCardNew
