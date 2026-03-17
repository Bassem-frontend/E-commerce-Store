
import './App.css';

import Header from './Components/Header';

import HeroSection from './Components/HeroSection';

import ShowProducts from './Components/ShowProducts';

import ThreeProducts from './Components/ThreeProduct';

import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { FetchDates } from './Redux/ProductsAPI';

import { Cursor, useTypewriter } from 'react-simple-typewriter';

import AboutUs from './Components/AboutUs';

import Section3 from './Components/Section3';

import Footer from './Components/Footer';

import { BrowserRouter as Bassem , Routes , Route } from 'react-router-dom';

import SectionMen from './Components/SectionMen';

import SectionWomen from './Components/SectionWomen';

import SectionKids from './Components/SectionKids';

import Login from './Components/SectionLogin';

import { ToastContainer } from 'react-toastify';

import "react-toastify/dist/ReactToastify.css";

import Cart from './Components/Cart';

import ProductDetaills from './Components/ProductDetails';

function App() {

const [text] = useTypewriter({

words : ["Loading..." , "Loading..."] ,
 
delaySpeed : 500 ,

deleteSpeed : 80

})

const dispatch = useDispatch()

useEffect(()=>{

dispatch(FetchDates())

}, [dispatch])





const {loading , error } = useSelector(state=>state.items)



if(loading)return (

<p className="text-center text-light mt-5 fs-3"> {text} <Cursor/> </p>   

)


if(error) return <p className="text-center text-light mt-5 fs-3"> Something went wrong. Please try again.</p>



return (
    
<>


<Bassem>

  <ToastContainer
    position="top-right"
    autoClose={2000}
    theme="dark"
  />

 <Header/>

<Routes>

<Route path='/' element={<>

 <HeroSection/>

<ShowProducts/>

<Section3/>

<ThreeProducts/>

 <AboutUs/>

<Footer/>

</> } />


<Route path='*' element={<h1 className='text-center mt-5 fs-3 pt-5 text-light'>This Page Is Not Found</h1>} />


<Route path='/home' element={<>
  
 <HeroSection/>

<ShowProducts/>

<Section3/>

<ThreeProducts/>

 <AboutUs/>

<Footer/>

  </>} />




  
<Route path='/men' element ={ <> <SectionMen/><Footer/> </> }  />

<Route path='/kids' element={<> <SectionKids/><Footer/> </>}/>

<Route path='/women' element={<> <SectionWomen/><Footer/> </>}/>

<Route path='/login'  element={<> <Login/><Footer/> </>} />

<Route path='/product/:id' element={<><div className='who'><ProductDetaills/><Footer/> </div> </>} />


<Route path='/cart' element={<> <div className='who'><div className='content'><Cart/></div><Footer/> </div> </>} />


</Routes>



</Bassem>

</>



  );
}

export default App;
