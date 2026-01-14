import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { ref, remove, set } from 'firebase/database';
import { db } from '../firebase/config';

export default function EliminarScreen() {

    const [id, setId] = useState("")

    function eliminarSerie() {
      //const db = getDatabase();
      remove(ref(db, 'series/' + id));
    }

  return (
    <View>
      <Text>EliminarScreen</Text>
      <TextInput
      placeholder='Ingresar id:'
      style={styles.input}
      onChangeText={(texto)=> setId(texto)}
      ></TextInput>

      <Button title='Guardar' onPress={eliminarSerie} color={'red'}></Button>
      
    </View>
  )
}

const styles = StyleSheet.create({
  input:{
    backgroundColor:'#666',
    fontSize:20,
    margin:10,
    borderRadius:10,
  }
})