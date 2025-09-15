import Icon from "react-native-vector-icons/FontAwesome";

import { Image, View, StyleSheet, Platform, StatusBar, Text, ScrollView, TouchableOpacity } from "react-native"

export const ListaAlumnos = () => {
    return (
        <View style={style.mainS}>
            {/* Inicio de AppBar */}
            <View style={style.appBar}>
                <Icon name="arrow-left" size={25} color={'#000000ff'} />
                <Text style={style.appBartitle}>Lista de Usuarios</Text>
                <View style={{ width: 20 }}></View>
            </View>
            {/* Cierre de AppBar */}

            {/* Inicio de contenido (Lista de alumnos) */}
            <ScrollView style={style.scrollContent}>
                <Text style={style.sectionTitle}>Alumnos de aplicaciones móviles</Text>
                {/* Iteración de la lista (repetición de los cards ) */}
                {[1, 2, 3, 4, 5, 6].map(() => (
                    <View style={style.card}>
                        <Image source={{ uri: 'https://tse2.mm.bing.net/th/id/OIP.dwVUe5Q17T3dUCIvKu6TIQHaHa?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3' }} style={style.avatar} />
                        <View style={style.cardInfo}>
                            <Text style={style.UserName}>Daisy Gonzalez Lita</Text>
                            <Text style={style.UserDetailes}>Ing. en Sistemas Computacionales</Text>
                            <TouchableOpacity style={style.saveButton}>
                                <Text style={style.safeButtontext}>Ver más</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </ScrollView>
            {/* Cierre de contenido (Lista de alumnos) */}

            {/* inicio de navBar */}
            <View style={style.navBar}>
                <View style={style.navItem}>
                <Icon name="home" size={20} color={'#000'}/>
                <Text style={style.navText}>Inicio</Text>
                </View>

                <View style={style.navItem}>
                <Icon name="save" size={20} color={'#000'}/>
                <Text style={style.navText}>Guardar</Text>
                </View>

                <View style={style.navItem}>
                <Icon name="user" size={20} color={'#000'}/>
                <Text style={style.navText}>Usuario</Text>
                </View>

            </View>
            {/* Fin de navBar */}
        </View>
    )
}
const style = StyleSheet.create({
    mainS: {
        flex: 1,
        backgroundColor: '#f9f9f9ff',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,

        // para que ocuepe toda la pantalla
        alignSelf: 'stretch'
    },
    appBar: {
        height: 50,
        width: '100%',
        backgroundColor: '#f6a5f0ff',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,


    },
    appBartitle: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    scrollContent: {
        padding: 16,

    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center',
        marginBottom: 15,

    },
    card: {
        padding: 16,
        marginBottom: 5,
        flexDirection: 'row',
        borderRadius: 16,
        backgroundColor: '#fff',
        elevation: 2,

    }, avatar: {
        width: 60,
        height: 60,
        borderRadius: 50,
        marginRight: 12,
        borderColor: '#5d5c5cff'

    },
    cardInfo: {
        flex: 1,
        justifyContent: 'center',
        paddingLeft: 10,
    },
    UserName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,

    },
    UserDetailes: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    saveButton: {
        backgroundColor: '#3b6fe9ff',
        marginTop: 10,
        padding: 10,
        alignSelf: 'flex-end',
        paddingVertical: 6,
        borderRadius: 15,

    },
    safeButtontext: {
        color: '#fff',
        fontWeight: 'bold',

    },
    navBar:{
    flexDirection:'row',
    justifyContent:'space-around',
    alignItems:'center',
    height:70,
    backgroundColor:'#f6a5f0ff',
    borderTopWidth:1,
    // marginBottom:10,

    },
navItem:{
    alignItems:'center',

},
navText:{
   fontSize:12,
   color:"#000",
   marginTop:4,
},

}
)
