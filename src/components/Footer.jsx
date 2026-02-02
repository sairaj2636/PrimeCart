import styles from './Footer.module.css'

import { FaHome } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { MdPhone } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <div id={styles.footerMain}>
       <div id={styles.footerMain1}><p>Get connected with us <FaArrowRight /></p></div>
       <div id={styles.footerMain2}>
       
       <div id={styles.part1}>
        <h4>PrimeCart</h4>
        <p>PrimeCart makes online shopping simple, reliable, and convenient by bringing quality products right to your fingertips. PrimeCart is a modern e-commerce platform designed for easy product discovery, secure shopping, and fast checkout, built to deliver a smooth online buying experience.</p>
       </div>

       <div id={styles.part2}>
        <h4>Categories </h4>
        <p>Electronics & Appliances</p>
        <p>Fashion</p>
        <p>Home & Furniture</p>
        <p>Beauty, Health & Personal Care</p>
        <p>Toys, Baby & Kids</p>
        <p>Sports & Fitness</p>
        <p>Automotive</p>
        <p>Pet Supplies</p>
        <p>Grocery & Essentials</p>
        <p>Entertainment</p>
       </div>

       <div id={styles.part3}>
       <h4>Help </h4>
        <p>Payemnts</p>
        <p>Shipping</p>
        <p>Return & Cancellation</p>
        <p>FAQ</p>
       </div>

       <div id={styles.part4}>
        <h4>Follow Us</h4>
        <p>Facebook</p>
        <p>Instagram</p>
        <p>Twitter</p>
        <p>Linkdin</p>
       </div>

        <div id={styles.part5}>
        <h4>Contact Us</h4>
        <p>{<FaHome />} Dombivali,Maharashtra</p>
        <p>{<MdPhone />} +91 9321235728</p>
        <p>{<MdEmail />} sairajshinde972@gmail.com</p>
        </div>
       </div>

       <div id={styles.footerMain3}>
        <p> <span><FaRegCopyright /> 2025 Copyright :</span> PrimeCart.com | Made with 🤍 by Sairaj Shinde</p>
       </div>

      </div>
    </>
  )
}

export default Footer
