import {Action, AnyAction} from 'redux';

export interface State{
    cartTotal:number;
    username:string
}

const initialState:State={
    cartTotal:0,
    username:"Demet Meral"
}

export const dataReducer=(state=initialState, action:AnyAction):State=>{
    switch(action.type){
        case "INCREASE_TOTAL_CART": 
        return{
            ...state,
            cartTotal:state.cartTotal+1
        };
        case "DECREASE_TOTAL_CART":
        return{
            ...state,
            cartTotal:state.cartTotal-1
        };
        case "INCREASE_TOTAL_CART_BY_AMOUNT":
        return{
            ...state,
            cartTotal:state.cartTotal+action.payload
        };
        default:
        return state;
    }
};