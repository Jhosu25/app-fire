import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { onValue, ref } from 'firebase/database';
import { db } from '../firebase/config';



export default function LeerScreen() {

  const [series, setseries] = useState([])


  useEffect(() => {
    leerSerie();
  }, []);

  function leerSerie() {
    const startCountRef = ref(db, 'series/');
    onValue(startCountRef, (snapshot) => {
      const data = snapshot.val();


        //CONVERTIR UN ARREGLO
  let listaSeries : any = Object.keys(data).map(id=>({
    id, ...data[id]
  }))
    setseries(listaSeries);
    console.log(series);
  })}




  return (
    <View>
      <Text>LeerScreen</Text>
      <FlatList
      data={series}
      renderItem={({item})=><Text>{item.titulo}</Text>}
      ></FlatList>
    </View>
  )
}

const styles = StyleSheet.create({})