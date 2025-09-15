import { TextInput, StatusBar, Platform, StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import Icon from "react-native-vector-icons/FontAwesome";

export default function Formulario() {
    return (
        <View style={style.mainS}>
            <Text style={style.h1}>REGISTRO DE ALUMNOS</Text>

            {/* Etiqueta nombre */}
            <Text style={style.label}>Nombre:</Text>
            <TextInput style={style.input} placeholder="Escribe tu nombre" />

            {/* Etiqueta carrera */}
            <Text style={style.label}>Carrera:</Text>
            <TextInput editable={false} style={style.input} placeholder="Escribe tu carrera" />

            {/* Etiqueta descripcion con multilinea */}
            <Text style={style.label}>Descripción:</Text>
            <TextInput multiline={true} numberOfLines={4} style={[style.input, style.textArea]} placeholder="Escribe tu nombre" />

            {/* Etiqueta correo eléctronico */}
            <Text style={style.label}>Correo eléctronico:</Text>
            <TextInput style={style.input} placeholder="Ingresa tu correo eléctronico:" keyboardType="email-address" />

            {/* Etiqueta correo contraseña */}
            <Text style={style.label}>Contraseña:</Text>
            <TextInput style={style.input} placeholder="*********" secureTextEntry />

            {/* Etiqueta correo teléfono */}
            <Text style={style.label}>teléfono:</Text>
            <TextInput style={style.input} placeholder="123456" keyboardType="phone-pad" />

            {/* Botón grande con icono */}
            <TouchableOpacity style={style.botonConIcono}>
                <Icon name="send" style={style.iconIzquierda} size={20} color={'#ecf9faff'} />
                <Text style={style.textBoton}>Boton Grande</Text>
            </TouchableOpacity>
        </View>
    );
}

const style = StyleSheet.create({
    mainS: {
        backgroundColor: '#fff',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
        padding: 16,
        flex: 1,
        width: 340,

    },
    h1: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center'
    },
    label: {
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#494848da',
        borderRadius: 10,
        backgroundColor: '#fff',

    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
     botonConIcono: {
        backgroundColor: '#073cebff',
        marginTop: 10,
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 15,
    },
     textBoton: {
        color: '#ffffffff',
        fontWeight: 'bold',
        fontSize: 15,
        textAlign: 'center',
    },
      iconIzquierda: {
        marginRight: 8,
    },
});
