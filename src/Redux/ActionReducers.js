import { createSlice } from "@reduxjs/toolkit"




const cartProducts = {

 carts:[] 

}



const MaxQuantity = 5 

 const CartSlice = createSlice ({

name : "manyCarts",

initialState : cartProducts,


reducers:{

additem : (state , action)=>{

const getitem = state.carts.find(item=> item.id === action.payload.id)

if(getitem){

if(getitem.quantity < MaxQuantity){

getitem.quantity +=1

}

}


else{


state.carts.push({...action.payload , quantity:1})

}

},   
 

removeitem : (state , action)=>{

const getitem = state.carts.find(item=> item.id ===action.payload.id) 


if(!getitem) return;

if(getitem.quantity > 1 ){

getitem.quantity -= 1 

}

else{

state.carts = state.carts.filter(item=> item.id !== action.payload.id)
    
}


}, 


clearitem:(state)=>{

state.carts =[]


}



}


})


export const {additem , removeitem , clearitem } = CartSlice.actions

export default CartSlice.reducer