import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

import { db } from '../firebase/config';
import { ref, set } from 'firebase/database';

export default function EditarScreen() {
    const [id, setId] = useState("")
    const [titulo, settitulo] = useState("")
    const [anio, setanio] = useState(1980)
    const [genero, setgenero] = useState("")
      
  
  function editarSerie() {
    //const db = getDatabase();
    set(ref(db, 'series/' + id),{
      titulo: titulo,
      anio: anio, 
      genero: genero  
    });
  }
  
  
    return (
      <View>
        <Text>GuardarScreen</Text>
  
  <TextInput
  placeholder='Ingresar id:'
  style={styles.input}
  onChangeText={(texto)=> setId(texto)}
  ></TextInput>
  
  
  <TextInput
  placeholder='Ingresar titulo:'
  style={styles.input}
  onChangeText={(texto)=> settitulo(texto)}
  ></TextInput>
  
  
  <TextInput
  placeholder='Ingresar año:'
  style={styles.input}
  onChangeText={(texto)=>setanio(+texto)}
  ></TextInput>
  
  <TextInput
  placeholder='Ingresar genero:'
  style={styles.input}
  onChangeText={(texto)=>setgenero(texto)}
  >
  
  </TextInput>
  
  
  <Button title='Guardar' onPress={editarSerie} color={'green'}></Button>
  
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