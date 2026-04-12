import { createSlice } from "@reduxjs/toolkit";

const initialState={
    items:[],
}
const favSlice=createSlice({
    name:"fav",
    initialState,
    reducers:{
        addToFav:(state,action)=>{
            const exist =state.items.find(item=>item.id==action.payload.id)
            if(!exist){
                console.log("addToFav" +action.payload.id)
                state.items.push(action.payload)
                localStorage.setItem("fav", JSON.stringify(state.items));
            }else{
                console.log("oready on fav  list ")
            }
        },
        removeFromFav:(state,action)=>{
            state.items=state.items.filter(item=>action.payload.id!=item.id)
            localStorage.setItem("fav", JSON.stringify(state.items));
        }
    }
})
export const {addToFav} =favSlice.actions
export default favSlice.reducer