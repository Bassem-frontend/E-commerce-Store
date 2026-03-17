import { useDispatch, useSelector } from "react-redux"

import { toast } from "react-toastify"

import { additem , removeitem , clearitem } from "../Redux/ActionReducers"

import { motion } from "framer-motion"

import { NavLink } from "react-router-dom"

function Cart(){


const ProductCarts = useSelector(state=>state.cartReducer.carts)


const dispatch = useDispatch()


if (ProductCarts.length === 0) {
  return (

    <motion.p className="text-center mt-5 pt-5 pt text-light fs-2"
    
      initial={{ opacity: 0, y: 60 }}

    whileInView={{ opacity: 1, y: 0 }}

    viewport={{ once: true }}

    transition={{ duration: 0.7 }}

    >
      Cart Is Empty

    </motion.p >
  );
}

const total = ProductCarts.reduce((acc , crr) => {

return acc + crr.price * crr.quantity 

}, 0)

return(

<>
 
<div className="container mt-5 pt-5 cons">

<motion.div className="row justify-content-lg-start justify-content-center  align-items-start" 
//  initial={{ opacity: 0, y: 80 }}

//     whileInView={{ opacity: 1, y: 0 }}

//     viewport={{ once: true , amount : 0.2 }}
    
//     transition={{ duration: 0.8 }}

>

<motion.div className="col-lg-8 col-md-12 col-12"

//  initial={{ opacity: 0, y: 80 }}

//     whileInView={{ opacity: 1, y: 0 }}

//     viewport={{ once: true , amount : 0.3 }}
    
//     transition={{ duration: 0.8 }}
>


 {

ProductCarts.map(item=>(

  <motion.div  className="mb-4" key={item.id}

   initial={{ opacity: 0, y: 80 }}

    whileInView={{ opacity: 1, y: 0 }}

    viewport={{ once: true , amount : 0.2 }}
    
    transition={{ duration: 0.8 , delay:0.5 }}
  
  >

 <div className="cart-products">

<img src={item.image} className="img-cart" />

 <h2 className="title-cart">{item.title}</h2>

 <p className="cart-price">

  ${item.price}

  <span className="old-price p-2">${(item.price * 1.3).toFixed(2)}</span>

  </p>   

  <div className="quantity mt-0 mt-lg-3 mt-md-3">

  <p className="mins" onClick={()=> dispatch(removeitem(item))}>-</p>

<p className="cart-quantity">{item.quantity}</p>


<p className="increase" onClick={()=> {if(item.quantity>=5){

toast.warning("Maximum quantity is 5")} 

dispatch(additem(item)) }} >+</p>

</div> {/*  quantity */}

</div>   {/* cart-products */}

</motion.div > //{/* mb-4 */}


))

 }

 </motion.div> {/* col-lg-8 col-md-6 col-12 */}

< motion.div className="col-lg-4 col-md-6 col-12"

   initial={{ opacity: 0, y: 80 }}

    whileInView={{ opacity: 1, y: 0 }}

    viewport={{ once: true , amount : 0.3 }}
    
    transition={{ duration: 0.7 }}

>

<p className="total-price">Total Price : ${total} </p>

<p className="remove-pro mb-3" onClick={()=> dispatch(clearitem())}>ClearProduct</p>

  <NavLink to="/login" className="so-btn" > Check Out </NavLink>


</motion.div>  {/* col-lg-4 col-md-6 col-12 */}

</motion.div>  {/* row */}

</div>  {/* container */}

</>

)





}

export default Cart






