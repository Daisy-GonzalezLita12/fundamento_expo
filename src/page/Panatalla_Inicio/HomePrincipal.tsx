import { StatusBar, Platform, StyleSheet, Text, View, ScrollView } from 'react-native';
import Icon from "react-native-vector-icons/FontAwesome";
import CardBasico from '../../components/CardBasico';
import CardImg from '../../components/cardImg';
import CardV2 from '../../components/CardV2';
import CardV3 from '../../components/CardV3';

export default function Homeprincipal() {
    return (
        <ScrollView>
            <View style={style.mainS}>
                <Text style={style.title}>Página  principal</Text>
                <CardBasico />
                <CardImg />
                <CardV2 />
                <CardV3 />
            </View>
        </ScrollView>
    );
}

const style = StyleSheet.create({
    mainS: {
        backgroundColor: '#ffffffff',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
        padding: 16,
        flex: 1,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center'
    },

});
