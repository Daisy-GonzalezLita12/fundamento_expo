

import { StatusBar } from 'expo-status-bar';
import {Image,StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.holamundo}>Hola Mundo </Text>
      <Image  style={{width:150,height:250, borderRadius:100}} source={{uri:'https://thvnext.bing.com/th/id/OIP.r22-_DtEAaLGuUC8xWATrQHaLH?w=131&h=196&c=7&r=0&o=5&cb=ucfimg2&pid=1.7&ucfimg=1'} }/>
      <Text style={styles.h1}>Bienvenidos</Text>
      <Text style={styles.h2}>a la clase de parráfos</Text>
      <Text style={styles.h3}>de la materia de desarrollo movil</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8ce9ecff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  holamundo:{
    fontSize: 30,
    borderRadius:30,
    backgroundColor:'#f893f0ff',
    padding:15
  },
  h1:{
    fontSize:40,
    fontWeight:'bold',
    color:'#111111ff',  
    
  },
  h2:{
    fontSize:20,
    fontStyle:'italic',
    color:'#222222ff',
    marginBottom:10
  },
  h3:{
    fontSize:20,
    color:'#333333ff'
  }
});
