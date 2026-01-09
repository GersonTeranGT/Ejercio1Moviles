import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Tarjeta(props: any) {
    // console.log(props.datos.image)

    //funcion a ejecutar mensaje}
    function mensaje(name: string , description: string ){
        Alert.alert(name, description)
    }


    return (
        <TouchableOpacity 
        style={styles.container} 
        onPress={()=> mensaje(props.datos.name, props.datos.description)}>

            <Text style={styles.text}>{props.datos.name}</Text>
            <View style={styles.datosContainer}>
            <Image 
            style={styles.img}
            source={{uri: props.datos.image}}/>
            <View style={styles.textContainer}>
                <Text style={{textAlign: 'justify', marginLeft:20}}>{props.datos.description}</Text>
            </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: "#1bb16bff",
        height:250,
        margin:5,
        borderRadius:20,
        elevation:5,
        shadowColor:"red",
        
    },
    img:{
        height:190,
        width:90,
        resizeMode:"contain",
        marginLeft:18
    },
    text:{
        fontWeight:'bold',
        textAlign:'center',
        fontSize:30,
        color:"#cecb0aff"
    },
    datosContainer:{
        flexDirection:'row',
        
    },
    textContainer:{
        justifyContent: 'center',
        alignItems:'center',
        width:220
    }
})