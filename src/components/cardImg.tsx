import { StatusBar, Platform, StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';

export default function CardImg() {
    return (
        <View style={style.card}>
            <Image style={style.img} source={{ uri: 'https://thvnext.bing.com/th/id/OIP.iwFhHHKPOqAJUDO-iSov_wHaE8?w=267&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1' }} />
            <Text style={style.titulo} >Card con imagen</Text>
            <Text style={style.contenido}>Contenido del card</Text>
        </View>
    );
}

const style = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 16,
        margin: 10,
        borderRadius: 10,
        shadowColor: '#d0e228ff',
        shadowOpacity: 0.8,
        shadowRadius: 6,
        width: 340


    },
    titulo: {
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'left'
    },
    contenido: {
        marginTop: 4,
        textAlign: 'left'

    },
    img: {
        width: '100%',
        height: 150,
        borderRadius: 10,
    }
});
