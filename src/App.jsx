import Home from "./pages/Home"
import ProductPage from "./pages/ProductPage"
import Cart from "./pages/Cart"
import Signup from "./pages/Signup"
import Login from "./pages/Login"

import AdminAddProduct from "./AdminPages/AdminAddProduct"

import {Route,Routes} from 'react-router-dom'
import {Toaster} from 'react-hot-toast'

const App = () => {
  return (
    <>
       <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/product/:id" element={<ProductPage />}></Route>
        <Route path="/product/cart" element={<Cart />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/signup" element={<Signup />}></Route>
        <Route path="/admin/add-product" element={<AdminAddProduct />}></Route>
      </Routes>
    </>
  )
}

export default App;
