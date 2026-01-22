import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { use, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { increaseTotalCart,
  decreaseTotalCart, increaseTotalCartByAmount


 } from '../store/actions/dataActions';


const HomeScreen = () => {

  const cartTotal = useSelector((state: RootState) => state.data.cartTotal);

const dispatch = useDispatch();
  const [amount, setAmount] = useState(25);
  
  return (
    <View style={styles.container}>
      <Text style={styles.text} >Home Screen</Text>
      <Text style={styles.text}>Cart Total:{cartTotal}</Text>
      <Pressable onPress={() => {
          dispatch(increaseTotalCart());
        }}
      
      >
        <Text style={{ fontSize: 22 }}>+</Text>

      </Pressable>
     <Pressable onPress={()=>{

      dispatch(decreaseTotalCart(amount));
     }



     }
     ><Text style={{ fontSize: 22 }}>-</Text></Pressable>
  
  <Pressable onPress={()=>{

      dispatch(increaseTotalCartByAmount(amount));
     }} 
     ><Text style={{ fontSize: 22 }}>+{amount}</Text></Pressable>
      
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({

container:{
  flex:1,
  justifyContent:"center",
  alignItems:"center",  
},
text:{
  fontSize:22,
  marginBottom:20,
},



})