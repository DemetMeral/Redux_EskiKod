export const increaseTotalCart=()=>({
   
        type:"INCREASE_TOTAL_CART",
});
export const decreaseTotalCart=(payload:number)=>({
        type:"DECREASE_TOTAL_CART",
        payload:payload,
    });

    export const increaseTotalCartByAmount=(payload:number)=>({
        type:"INCREASE_TOTAL_CART_BY_AMOUNT",
        payload:payload,
    });