import { StatusBar, Platform, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import Icon from "react-native-vector-icons/FontAwesome";

export default function BotonesV2() {
    return (
        <View style={style.mainS}>
            <Text style={style.title}>Botones personalizados</Text>

            {/* Botón Grande */}
            <TouchableOpacity style={style.botonGrande}>
                <Text style={style.textBoton}>Boton Grande</Text>
            </TouchableOpacity>

            {/* Botón grande con icono */}
            <TouchableOpacity style={style.botonConIcono}>
                <Icon name="send" style={style.iconIzquierda} size={20} color={'#ecf9faff'} />
                <Text style={style.textBoton}>Boton Grande</Text>
            </TouchableOpacity>

            {/* Botón sombreado */}
            <TouchableOpacity style={[style.botonSombreado, style.sombra]}>
                <Text style={style.textBoton}>Boton Sombreado</Text>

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
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center'
    },
    botonGrande: {
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 15,
        marginTop: 10,
        alignSelf: 'center',
    },
    botonConIcono: {
        backgroundColor: '#ebd407ff',
        marginTop: 10,
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 15,
    },
    iconIzquierda: {
        marginRight: 8,
    },
    textBoton: {
        color: '#111111ff',
        fontWeight: 'bold',
        fontSize: 15,
        textAlign: 'center',
    },
    botonSombreado: {
        marginTop: 10,
        backgroundColor: '#f567d1ff',
        paddingVertical: 14,
        borderRadius: 10,
        marginBottom: 10,

    },
    sombra: {
        ...Platform.select({
            android: {
                elevation: 4,
            },
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
            }
        })

    },
});
