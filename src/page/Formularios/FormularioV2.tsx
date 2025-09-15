import { Dimensions, StatusBar, Platform, StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import Icon from "react-native-vector-icons/FontAwesome";
const { width } = Dimensions.get('window');
export default function Formulario() {
    return (
        
        <ScrollView style={style.mainS}>
            <View >
                <Text style={style.h1}>Formulario V2</Text>
               
                <View style={style.container}>
                     <TouchableOpacity style={style.closeButton}>
                        <Icon name="close" size={20} color={'#000'}/>
                     </TouchableOpacity>
                    <Image source={{ uri: 'https://tse2.mm.bing.net/th/id/OIP.dwVUe5Q17T3dUCIvKu6TIQHaHa?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' }} style={style.avatar} />
                    <Text style={style.name}>Daisy Gonzalez Lita</Text>
                    <View style={style.infoContainer}>
                        <Text style={style.label}>Carrera:</Text>
                        <Text style={style.info}>ingeniería en Sistemas Computacionales</Text>
                        <Text style={style.label}>Especialidad:</Text>
                        <Text style={style.info}>Desarrollo de Software</Text>
                        <Text style={style.label}>Correo:</Text>
                        <Text style={style.info}>daisygonzalezlita@gmail.com</Text>
                        <Text style={style.label}>Teléfono:</Text>
                        <Text style={style.info}>9531494722</Text>
                        <Text style={style.label}>Número de control:</Text>
                        <Text style={style.info}>22620056</Text>
                        <Text style={style.label}>CURP:</Text>
                        <Text style={style.info}>GOLD11203MOCNTSA3</Text>


                        {/* Botón grande con icono */}
                        <TouchableOpacity style={style.botonConIcono}>
                            <Icon name="send" style={style.iconIzquierda} size={20} color={'#ecf9faff'} />
                            <Text style={style.textBoton}>Guardar</Text>
                        </TouchableOpacity>




                    </View>
                </View>r
            </View>
        </ScrollView>
    );
}

const style = StyleSheet.create({
    mainS: {
        backgroundColor: '#cbcbcb',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
        padding: 16,
        flex: 1,
        width: '100%',
    },
    h1: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center',
        marginBottom: 15,
    },
    container: {
        width: '100%',
        backgroundColor: '#ffffffff',
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
        shadowColor: '#dbe57cff',
        shadowOpacity: 0.5,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
        elevation: 4,
    },
    avatar: {
        width: width * 0.35,
        height: width * 0.35,
        borderRadius: (width * 0.35) / 2,
        marginBottom: 20,
        borderWidth: 2,
        borderColor: '#5d5c5cff'

    },
    name: {
        fontSize: 17,
        fontWeight: 'bold',
        marginBottom: 10,
        borderRadius: 20,
        backgroundColor: '#f30000ff',
        color: '#ffffffff',
        padding: 5,

    },
    infoContainer: {
        width: '100%',
        marginBottom: 15,
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    info: {
        fontSize: 15,
        marginBottom: 10,
        borderRadius: 10,
        backgroundColor: '#e3e8e8ff',
        padding: 10
    },
    botonConIcono: {
        backgroundColor: '#3b6fe9ff',
        marginTop: 10,
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 15,
        width: '100%',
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
    closeButton:{
        position: 'absolute',
        top: 15,
        right: 15,
        borderRadius: 30,
        backgroundColor: '#ff0a0aff',
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,

    },
});
