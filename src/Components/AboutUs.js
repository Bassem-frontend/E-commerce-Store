

import { motion } from "framer-motion"

function AboutUs (){



// ✔ Unique, long-lasting fragrances for everyone.

// ✔ Expertly crafted with premium ingredients.

// ✔ Exceptional quality with affordable prices.

// ✔ Dedicated to outstanding customer satisfaction
return(

<div className="container mt-5 pt-3 about-us-bro">

<div className="row align-items-stretch">

 <motion.div className="col-lg-6 col-md-6 col-12 order-lg-2 order-2 text-center"
 
 initial={{opacity:0 , y:80}}

whileInView={{opacity:1 , y:0}}

 transition={{  duration: 0.55 , delay:0.6}}
 >

 <div className="wrapper-img">
  
<img src="/Images/pic48.jpg" className="img-so" />

 </div>  {/* wrapper-img */}


</motion.div>  {/* col-lg-4 col-md-6 col-12  */}

 <motion.div className="col-lg-6 col-md-6 col-12 order-lg-1 order-1 mb-lg-5 mb-1" 
 
 initial={{opacity:0 , y:80}}

whileInView={{opacity:1 , y:0}}

 transition={{  duration: 0.55 , delay:0.6}}>

 <div className="some-info">

 <h3 className="about-us text-center">Why Choose Us</h3> 

  <ul className="partent-ul">

 i do not know what i have to say but iam so happy with that field of working hoping that it lasts forevere god willing

<li>Unique, long-lasting fragrances for everyone.</li>

<li>Expertly crafted with premium ingredients..</li>

<li> Exceptional quality with affordable prices.</li>

<li>Dedicated to outstanding customer satisfaction.</li>

  </ul>   {/* ul  */}

 </div>  {/* some-info  */}

</motion.div> {/* col-lg-6 col-md-6 col-12  */}

</div> {/* row */}

 </div> //{/* container */}


)



}


export default AboutUs