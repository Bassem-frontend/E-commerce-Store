import { motion } from "framer-motion"


function Section3 (){


return(

<motion.div className="background mt-5"
 initial={{opacity:0 , y:80}}

whileInView={{opacity:1 , y:0}}

 transition={{  duration: 0.55 , delay:0.6}}

>

<motion.div className="section-3"




>

<div className="rapper-img order-1 order-lg-2 order-md-2">

<img src="/Images/pic51.png" className="random-img" />

</div> {/* rapper-img   */}


<div className="all-info  order-2 order-lg-1 order-md-1">

 <h3>Exsuilve offers for you</h3>

 <p>only on best sellers products</p>

<span className="ex">Enjoy Our Products<span className="animations">👇</span> </span>

</div> {/* all-info  */}

</motion.div> {/* section-3 */}

</motion.div> //{/* background */}
    

)


}


export default Section3