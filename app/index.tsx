import { useEffect, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function Index(){
    const [Judul, setJudul] = useState("")
    const [taskItems, setTaskItems] = useState([]);

    const simpan = async () => {
        if (Judul.trim().length === 0) return;
        try{
            const updated = [...taskItems, Judul]
            setTaskItems(updated)
            await AsyncStorage.setItem("task", JSON.stringify(updated));
            setJudul("")

        }catch (e){
            console.error("Error reading data", e);
        }
    }
    
    const renderdata = async () => {
        try{
            const hasil1 = await AsyncStorage.getItem("task")
            if(hasil1 != null){
                setTaskItems(JSON.parse(hasil1))
            }
        }catch (e) {
      console.error("Error reading data", e);
    }
    }

    const deleteitem = async () =>{
        await AsyncStorage.removeItem("task");
        setTaskItems([])
    }

    useEffect(() => {
        renderdata();
    }, [])

    return(
    <SafeAreaView style={styles.container}>
        {/* bagian task */}
        <ScrollView style={styles.textutama1}>
        <View>
            <Text style={styles.judul}>To Do List App</Text>
            <View>
                {taskItems.map((item, index) => {
                    return(
                        <TouchableOpacity  style={styles.taskutama} key={index} >
                            <Text>{item}</Text>
                        </TouchableOpacity>
                    )
                })

                }
            </View>
        </View>
        </ScrollView>
        {/* bagian task */}

        {/* bagian input */}
        <View style={styles.atas}>
        <TextInput placeholder="Masukan Tugas" style={styles.input} value={Judul} onChangeText={setJudul} />
        <TouchableOpacity onPress={() => simpan()}>
            <View style={styles.tombol}>
                <Text style={styles.tulisantombol}>+</Text>
            </View>
        </TouchableOpacity>
        {/* bagian input */}
        <TouchableOpacity onPress={() => deleteitem()} >
        <View style={styles.tombol}>
            <Text style={styles.hapus}>x</Text>
        </View>
        </TouchableOpacity>
        </View>
    </SafeAreaView>
)}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#F5F5F5', 
  },
  textutama1: {
    paddingHorizontal: 15,
    paddingTop: 25,
    paddingBottom: 100, // Supaya tidak tertutup input
  },
  judul: {
    padding: 20,
    fontWeight: 'bold',
    fontSize: 20,
  },
  taskutama: {
    marginTop: 10,
    marginBottom: 10,
    width: 300,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    backgroundColor: '#dbf4ff'
  },
  input: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderRadius: 60,
    borderColor: '#C0C0C0',
    borderWidth: 1,
    width: 900,
  },
  tombol: {
    width: 60,
    height: 60,
    backgroundColor: '#FFF',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#C0C0C0',
    borderWidth: 1,
  },
  atas: {
    position: 'absolute',
    bottom: 60,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  tulisantombol: {
    fontSize: 20,
  },
  hapus: {
    color: "#ff0000",
    fontSize: 24,
  }

})