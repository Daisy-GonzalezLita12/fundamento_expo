import { StatusBar, Platform, StyleSheet, Text, View, Dimensions } from 'react-native';
export default function CardBasico() {
    return (
        <View style={style.card}>
            <Text style={style.titulo} >Título del card</Text>
            <Text style={style.contenido}>Contenido del card</Text>
        </View>
    );
}

const style = StyleSheet.create({
    card: {
      backgroundColor: '#fff',
        padding: 16,
        margin:10,
        borderRadius:10,
        shadowColor:'#d0e228ff',
        shadowOpacity:0.8,
        shadowRadius:6,
        width: 340
        
    },
    titulo: {
        marginTop:5,
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    contenido:{
        marginTop:4,
        textAlign:'center',
        margin:10,

    }
});
