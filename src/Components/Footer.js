import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { faCode, faHeart } from "@fortawesome/free-solid-svg-icons"

import { motion } from "framer-motion"

import { faFacebookF, faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons"

function Footer() {
  return (
    <motion.footer className="footer-section mt-5"
    initial={{ opacity: 0, y: 0 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true , amount:0.1}}
    transition={{ duration: 0.7 }}
    
    >

      <div className="container text-center text-light">

        <motion.h5 
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true , amount:0.1}}
          transition={{ duration: 0.7  }}
          className="footer-text"
        >
          Built with <FontAwesomeIcon icon={faHeart} className="heart-icon" /> 
          {" "}by <span className="name">Bassem Ali</span> 
          {" "} <FontAwesomeIcon icon={faCode} />

          <div className="fs-4 so-icon pt-3 ">
     <FontAwesomeIcon icon={faFacebookF} className="p-2"/>

     <FontAwesomeIcon icon={faGithub} className="p-2" />

     <FontAwesomeIcon icon={faLinkedinIn} className="p-2" />
    </div>
        </motion.h5>

        <p className="footer-year">
          © All Rights Reserved
        </p>


      </div>
    </motion.footer>
  )
}

export default Footer