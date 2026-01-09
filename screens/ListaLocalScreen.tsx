import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

import crash from '../assets/data/crash.json'
import Tarjeta from '../components/Tarjeta'


export default function ListaLocalScreen() {
    //siempre en listas crear un estado
    const [dataCrash, setDataCrash] = useState(crash)
    //console.log(crash)

    return (
        <View style={{backgroundColor: "#ffb428ff"}}>
            <Text style={{textAlign:'center', fontSize:40, color:"red", borderRadius:10, fontWeight:'bold'}}>CRASH</Text>
            <FlatList
                data={dataCrash}
                renderItem={({ item }) =>
                    <Tarjeta datos= {item}/>
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({})