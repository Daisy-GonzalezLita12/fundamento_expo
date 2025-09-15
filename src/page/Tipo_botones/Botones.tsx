import { StatusBar, Platform, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Icon from "react-native-vector-icons/FontAwesome";

export default function Botones() {
    return (
        <View style={style.mainS}>

            <Text style={style.h1}>Botones</Text>

            {/* Botón 1 */}
            <TouchableOpacity style={style.botonBasico}>
                <Text style={style.text}>Boton 1</Text>
            </TouchableOpacity>

            {/* Botón 2 */}
            <TouchableOpacity style={style.botonIcono}>
                <Icon name="person" size={20} style={style.iconB} />
                <Text style={style.text}>Boton 2</Text>
            </TouchableOpacity>

            {/* Boton con Icono a la derecha */}
            <TouchableOpacity style={style.botonIcono}>
                <Text style={style.text}>Siguiente</Text>
                <Icon name="block" size={20} color="#000" style={style.iconRight} />
            </TouchableOpacity>



        </View>
    );
}

const style = StyleSheet.create({
    mainS: {
        flex: 1,
        backgroundColor: '#8ce9ecff',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
        padding: 16,
        // para que ocuepe toda la pantalla
        alignSelf: 'stretch'
    },
    h1: {
        fontSize: 25,
        fontWeight: 'bold',
    },
    botonBasico: {
        backgroundColor: '#faf6faff',
        padding: 12,
        borderRadius: 12,
        marginTop: 10,
        marginBottom: 10,

    },
    text: {
        color: '#050000',
        textAlign: 'center',
        fontWeight: 'bold',

    },
    botonIcono: {
        backgroundColor: '#faf6faff',
        padding: 12,
        borderRadius: 10,
        marginTop: 10,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 40
    },
    iconB: {
        color: '#d61b1bff',

    },
    iconRight: {
        color: '#6b22f5ff',
    },
});
