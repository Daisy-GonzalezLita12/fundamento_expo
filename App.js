import { Image, StyleSheet, Text, View } from 'react-native';
import Home from './src/page/Panatalla_Inicio/Home.tsx';
import Botones from './src/page/Tipo_botones/Botones.tsx';
import BotonesV2 from './src/page/Tipo_botones/BotonesV2.tsx';
import Homeprincipal from './src/page/Panatalla_Inicio/HomePrincipal.tsx';
import Formulario from './src/page/Formularios/Formulario.tsx';
import FormularioV2 from './src/page/Formularios/FormularioV2.tsx';
import { ListaAlumnos } from './src/page/Lista-Alumnos/ListaAlumnos.tsx';
export default function App() {
  return (
    <View style={styles.container}>
      {/* <Home /> */}
      {/* <Botones /> */}
      {/* <BotonesV2 />  */}
      {/* <Homeprincipal /> */}
      {/* <Formulario /> */}
      {/* <FormularioV2 /> */}
      <ListaAlumnos />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  }

});