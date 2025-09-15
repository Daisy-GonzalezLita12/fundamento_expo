import { StatusBar, Platform, StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import Icon from "react-native-vector-icons/FontAwesome";

export default function CardV2() {
    return (
        <View style={style.card}>
            <Image style={style.img} source={{ uri: 'https://thvnext.bing.com/th/id/OIP.iwFhHHKPOqAJUDO-iSov_wHaE8?w=267&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1' }} />
            <View style={style.card_contenido}>
                <Text style={style.titulo} >Card con imagen</Text>
                <Text style={style.contenido}>Contenido del card</Text>

                {/* Botón sombreado */}
                <TouchableOpacity style={style.botonSombreado}>
                    <Text style={style.textBoton}>Boton Sombreado</Text>

                </TouchableOpacity>
            </View>
        </View>
    );
}

const style = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        margin: 10,
        borderRadius: 10,
        shadowColor: '#d0e228ff',
        elevation: 4,
        shadowOpacity: 0.5,
        shadowRadius: 6,
        overflow: 'hidden',
        textShadowOffset: { width: 0, height: 3 },
        width: 340

    },
    titulo: {
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'left',
    },
    contenido: {
        marginBottom: 12,
        fontSize: 14,
        color: '#02020299',
        textAlign: 'left',


    },
    img: {
        width: '100%',
        height: 180,
        // borderRadius:10,
    },
    card_contenido: {
        padding: 16,
        // backgroundColor: '#f7f7f7ff',
        width: '100%'

    },
    textBoton: {
        color: '#111111ff',
        fontWeight: 'bold',
        fontSize: 12,
        textAlign: 'center',
    },
    botonSombreado: {
        marginTop: 10,
        backgroundColor: '#f567d1ff',
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 10,
        alignSelf: 'flex-start',
        // marginBottom: 10,

    },


});
