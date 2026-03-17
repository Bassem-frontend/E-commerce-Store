import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axios from "axios";



export const FetchDates = createAsyncThunk(

"Clothes/Date"  ,

async(_ , thunkAPI) => {

try{

  const res = await axios.get("https://api.jsonbin.io/v3/b/699dc8a043b1c97be999f835")  

return res.data.record.products 

}

catch(error){

return thunkAPI.rejectWithValue(error.response?.data || error.message )

// error.response?.data دي ثابتة بتكتب كدة لانها بتيجي من مكتبة اجيكس كدة 

}

}

)




const DefaultsDates ={

products : [] ,

loading  : false , 

error    : null

} 


 const DatesAPI = createSlice(

  {
    name:"Clothes",
       
     initialState : DefaultsDates,
     
     extraReducers : (builder)=>{

    builder
     
      .addCase(FetchDates.pending , (state , action)=>{

         state.loading = true

         state.error  = null 
      })
        


      .addCase(FetchDates.fulfilled , (state , action)=> {

      state.products = action.payload

      state.loading = false 

      })
      

      .addCase(FetchDates.rejected, (state , action)=>{

       state.error = action.payload
       
        state.loading = false
      })


     }



  }  


)

export default DatesAPI.reducer

// هنا بنصدر الاحداث بتاعتنا في رديوسير عشان نخزنوة في الاستور 


