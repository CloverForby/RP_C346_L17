import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import { FlatList } from 'react-native';

export default function App() {
  const [myData, setMyData] = useState([]);
  const myurl = "https://rp-c346-w8.onrender.com/allRoles";
  useEffect(()=>{
    fetch(myurl).then((res)=>{
      return res.json();
    }).then((myJson)=>{
      setMyData(myJson);
    })
  },[])
  function onRender(item){
    var it = item.item;
    return <View style={{marginTop: 30}}>
            <View style={{flexDirection: 'row'}}>
              <Image source={{uri: it.icon}} style={{width: 50, height: 50, borderRadius: 5}} />
              <View style={{marginLeft: 10}}>
                <Text style={{fontWeight: 'bold', fontSize: 30}}>{it.name}</Text>
                <Text style={{fontStyle: 'italic', fontSize: 20}}>{it.subtitle}</Text>
                <Text>Die: {it.die}</Text>
                <Text>Primary: {it.primary}</Text>
                <Text>Saves: {it.saves}</Text>
              </View>
            </View>
            
            
           </View>
  }
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <FlatList data={myData} renderItem={onRender}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 30
  },
});
