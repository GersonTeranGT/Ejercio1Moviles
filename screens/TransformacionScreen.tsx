import { Alert, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
//nrfs: crear nuevo screeen
//crear una app que transforme de grados celcious a farengeid

export default function TransformacionScreen() {
    const [centigrados, setcentigrados] = useState(0)
    const [farenheid, setfarenheid] = useState(0)
    const [ver, setVer] = useState(true)
    function calcularTem(){
        let faren= (centigrados * 1.8) + 32;
        Alert.alert("La temperatura es: " + faren +"°F")
    }

    function calcularTemC(){
        let celsi= (farenheid - 32) / 1.8;
        Alert.alert("La temperatura es: " + celsi +"°C")
    }
    return (
    <View style={styles.container}>


    <Switch value={ver} onChange={()=> setVer(!ver)}/>

    {ver ? 
    <View>

      <Text style={{color:"white", fontSize:26, fontWeight:'bold'}}>Transformar a Fahrenheit</Text>
    <TextInput
          placeholder='Ingrese la temperatura en °C'
          keyboardType='numeric'
          style={styles.input}
          //al agregar un "+" delante se trasforma a numero
          onChangeText={(texto)=> setcentigrados( +texto)}
          />
        <Button 
              title='calcular' 
              color={'#144e5cff'}
              //ingresamos la funcion al oprimir el boton
              onPress={()=> calcularTem()}/>
    </View>
    : 
    <View>

      <Text style={{color:"white", fontSize:26, fontWeight:'bold'}}>Transformar a Celsius</Text>
    <TextInput
          placeholder='Ingrese la temperatura en °F'
          keyboardType='numeric'
          style={styles.input}
          //al agregar un "+" delante se trasforma a numero
          onChangeText={(texto)=> setfarenheid( +texto)}
          />
        <Button 
              title='calcular' 
              color={'#394b11ff'}
              //ingresamos la funcion al oprimir el boton
              onPress={()=> calcularTemC()}/>
    </View>   
}
    
    </View>
  )
}

const styles = StyleSheet.create({
    input:{
        fontSize:20,
        backgroundColor:"#ffffffff",
        margin:5,
        borderRadius: 20,
        paddingHorizontal:10,
        borderWidth:5,
        width:"95%",
        height:80
    },
    container:{
        backgroundColor: "#fa2b2bff",
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    container2:{
        backgroundColor: "#fa992bff",
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    }
})