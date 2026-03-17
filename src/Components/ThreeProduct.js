
import { useDispatch, useSelector } from "react-redux"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { faCartPlus, faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons"

import { motion } from "framer-motion"

import { toast } from "react-toastify"

import { additem } from "../Redux/ActionReducers"



function ThreeProducts (){



const {products} = useSelector(state=>state.items)

const dispatch = useDispatch()

const containerVariants = {
hidden: {},

visible : {}


}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8 },

  visible: { opacity: 1, scale: 1 }

}

const isMobile = window.innerWidth < 576


const handleClick = (item)=>{

dispatch(additem(item))

toast.success(`${item.title} Product Has Added To Cart`, {

  className:"mt-5 bro "
})


//  لما تيجي تبعت بيانات لازم بارميتر لازم تستخدم بارميتر وممكن تسمية اي اسم عادي 

// dispatch(removeitem(product)) لو هتبعت بيانات لازم بارميتر تبعتوة مع ديسباتش

// dispatch(additem(product)) لو هتحذف منتج معين او منتج واحد لازم برضو بارميتر 

// dispatch(clearitem())      هنا لو انت عايز تحذف منتج كلة يعني مش هتبعت بيانات ولا اكشن فمش هتحتاج بارميتر

}


return(

 <div className="container section-three mt-5">

<motion.div 

className="row align-items-center justify-content-center"

variants={containerVariants}

initial="hidden"

whileInView="visible"

viewport={{ once: true , amount: 0.3}}

>
<motion.h2 className="text-center text-light mb-4 fs-3" 

initial={{opacity : 0 , y:80}}

whileInView={{opacity:1 , y:0}}

viewport={{once:true , amount:0.2}}


  transition={{  duration: 0.55 , delay:0.68}}

>Top Rated Products</motion.h2>

{

products.slice(-3).map((item , index)=>(

<motion.div className="col-lg-4 col-md-6 col-12 mb-4 " 

  key={item.id}

  variants={!isMobile ? cardVariants : undefined}

  initial= {isMobile? {opacity:0 , y:80} :undefined}

  whileInView={isMobile?{opacity:1 , y:0} : undefined}

  transition={{  duration: 0.7,

delay: 0.63 + index * 0.35}}


>


 <div className="custom-card">

    <img src={item.image} className="product-img mb-3" />

    <h5>{item.title}</h5>

    <p>${item.price}</p>

    <div className="icons mt-2 mb-3">

<FontAwesomeIcon icon={faStar} />

  <FontAwesomeIcon icon={faStar} />

  <FontAwesomeIcon icon={faStarHalfStroke} />

    </div> {/* icons */}

  <button className="btns" onClick={()=> handleClick((item))}> Add To Cart <FontAwesomeIcon icon={faCartPlus} /> </button>

  </div> {/* custom-card */}

</motion.div> //{/* col-lg-4 col-md-6 col-12 mb-4 */}







 ))

}

    
</motion.div> {/* row */}

 </div> //{/* container */}



)

}


export default ThreeProducts