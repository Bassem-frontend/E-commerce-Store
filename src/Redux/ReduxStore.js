import { configureStore} from "@reduxjs/toolkit";

import productReducer from "./ProductsAPI"

import ActionReducers from "./ActionReducers"



export const store = configureStore({

reducer:{

items: productReducer , 

cartReducer: ActionReducers


}


})