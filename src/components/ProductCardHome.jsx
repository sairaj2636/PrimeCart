import styles from './ProductCardHome.module.css'

import { IoMdStar } from "react-icons/io";

import {useNavigate} from 'react-router-dom'

const ProductCardHome = ({singleProduct}) => {


  const navigate = useNavigate();

  return (
    <>
        <div id={styles.productBox} onClick={()=>{singleProduct ? navigate(`/product/${singleProduct._id}`) : navigate('/product/693fb5a26b07b228250bf746')}}>
      <div id={styles.imgDivBox}>
        <img src={ singleProduct ? `http://localhost:5001${singleProduct.ProductImageURL}` : "/images/product1.webp"} alt="image" />
      </div>
      <div id={styles.content}>
      <div id={styles.ProductName}>
        <p>{ singleProduct ? singleProduct.ProductName : 'TRIGGR Ultrabuds N5 with Latest BT v6.0, 40Hr Playtime, 13mm Dynamic Drivers, Rich Bass Bluetooth  (Jungle Green, True Wireless)' }</p>
      </div>
      <div id={styles.Ratings}>
        <div id={styles.number}>{singleProduct ? singleProduct.Ratings : 4.1}{<IoMdStar />}</div>
        <div id={styles.review}>{singleProduct ? singleProduct.Reviews : "4,68,107 Ratings & 27,852 Reviews"}</div>
      </div>
      <div id={styles.Price}>
        <h5>₹{singleProduct ? singleProduct?.Prize &&
             Number(singleProduct.Prize).toLocaleString('en-IN') : 599}</h5>
         {singleProduct?.Bestseller && <div id={styles.Bestseller}>Bestseller</div>}
         {singleProduct?.Show && <div id={styles.MinOff}>{`min.off ${singleProduct.Discount}%`}</div>}
      </div>
      </div>
    </div> 
    </>
  )
}

export default ProductCardHome
