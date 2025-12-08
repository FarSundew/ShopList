import { StyleSheet, Text, View,FlatList } from 'react-native';
import ItemInput from './ItemInput';
import ShopListItem from './ShopListItem';
import { useEffect, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';


export default function Content() {
//   const [items, setItems] = useState([

//   {
//     id: Math.random().toString(),
//     title: 'Pan',
//     },
//   {
//     id: Math.random().toString(),
//     title: 'Leche',
//   },
//   {
//     id:Math.random().toString(),
//     title: 'Jamón',
//   },
//   ]);

    const db = useSQLiteContext();
    const [items, setItems] = useState([]);

    async function getAllItems(){
        const allItems = await db.getAllAsync(
            'SELECT * FROM Items;'
        );
        setItems(allItems);
    }
    
    async function addItem(enteredItemText){
        await db.runAsync(
            'INSERT INTO Items (title) VALUES (?);',
            [enteredItemText]
        );
        getAllItems();
    }

    useEffect(
      ()=>{
        getAllItems();
    }, []
  );

  return (
    <View style={styles.container}>
      <View>
      <ItemInput 
            onPress={
                (enteredItemText) => 
                  {addItem(enteredItemText)}
            }
          />
      </View>

      <View style={styles.listContainer}>
        <FlatList
          data={items}
          renderItem={
            ({item})=><ShopListItem title={item.title}/>
          }
          keyExtractor={item => item.id
          }
        />
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 8,
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#ddd',
  }
});