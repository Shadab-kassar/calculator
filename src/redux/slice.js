import { createSlice } from "@reduxjs/toolkit"
import { evaluate } from "mathjs"
import { useDispatch } from "react-redux"

const initialState={
    data:""
}


let Calculator = createSlice({

    name:"operations",
    initialState,
    reducers:{

        clearall:(state)=>{
            state.data = ""
        },

        setsdata:(state,action)=>{
            state.data=action.payload;
        },

        clearone:(state)=>{
            if(state.data=="Invalid"){
                state.data=""
            }
            if(state.data!==0 || state.data !== ""){
            state.data = state.data.slice(0,state.data.length-1)
            }
        },

        operand:(state)=>{
            try{
                state.data= `Ans: ${evaluate(state.data)}`
            }catch(error){
                state.data= `Invalid`
            }
        }

    }
})

export const {clearall, setsdata, clearone, operand} = Calculator.actions;
export default Calculator.reducer;

