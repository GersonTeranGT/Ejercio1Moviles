import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Card(props: any) {

    function mensaje( name: string, genero: string) {
        Alert.alert( name, genero)
    }
    return (
        <TouchableOpacity 
        style={styles.container}
        onPress={()=> mensaje(props.info.name.last, props.info.species)}
        >
            <Text style={styles.text}>{props.info.name.first}</Text>
            <View style={styles.datosContainer}>
                <Image
                    style={styles.img}
                    source={{ uri: props.info.images.main }} />
                <View style={styles.textContainer}>
                    <Text style={{ textAlign: 'justify', marginLeft: 20 }}>Ocupacion: {props.info.occupation}</Text>
                    <Text style={{ textAlign: 'justify', marginLeft: 20 }}>Edad: {props.info.age}</Text>
                    <Text style={{ textAlign: 'justify', marginLeft: 20 }}>Genero: {props.info.gender}</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#1bb16bff",
        height: 250,
        margin: 5,
        borderRadius: 20,
        elevation: 5,
        shadowColor: "red",

    },
    img: {
        height: 190,
        width: 90,
        resizeMode: "contain",
        marginLeft: 18
    },
    text: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 30,
        color: "#cecb0aff"
    },
    datosContainer: {
        flexDirection: 'row',

    },
    textContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 220
    }
})