import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function ImcScreen() {
    //
    const [peso, setPeso] = useState(0);

    const [altura, setAltura] = useState(0);

    function calcular(){
        let IMC = (peso)/(altura*altura)
        if (IMC <= 18) {
            Alert.alert("Riesgo", "Peso insuficiente")
        }else if(IMC >= 25){
            Alert.alert("PELIGROOO!!", "Posee sobrepeso")
        }else{
            Alert.alert("Felicidades", "Peso adecuado")
        }
    }


  return (
    <View style={styles.container}>
      <Text>IMC</Text>
      <TextInput
      placeholder='Ingrese su peso en Kg'
      keyboardType='numeric'
      style={styles.input}
      //al agregar un "+" delante se trasforma a numero
      onChangeText={(texto)=> setPeso( +texto)}

      />
      <TextInput
      placeholder='Ingrese su altura en m'
      keyboardType='numeric'
      style={styles.input}
    onChangeText={(texto)=> setAltura( +texto)}

      />

      <Button 
      title='calcular' 
      color={'#4b92f0ff'}
      //ingresams la funcion al oprimir el boton
      onPress={()=> calcular()}/>
    </View>
  )
}

const styles = StyleSheet.create({
    input:{
        fontSize:20,
        backgroundColor:"#dfd5e9ff",
        margin:5,
        borderRadius: 20,
        paddingHorizontal:20,
        borderWidth:5,
        width:"90%",
        height:70
    },
    container:{
        backgroundColor: "#aeeadc",
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    }

})