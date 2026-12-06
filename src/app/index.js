import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import MenuCard from '../components/MenuCard';

const MENU = [
  { id: '1', name: 'Chicken Burger', price: 350, details: 'Grilled chicken with sauce' },
  { id: '2', name: 'Fries', price: 120 },
  { id: '3', name: 'Samosa', price: 50 },
  { id: '4', name: 'Chai', price: 100, details: 'Hot milk tea' },
  { id: '5', name: 'Club Sandwich', price: 280 },
];

export default function Index() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleOrder = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Bites</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>
      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleOrder(item.price)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
      />
      <Text style={styles.summary}>Items: {count}</Text>
      <Text style={styles.summary}>Total: Rs. {total}</Text>
      <Button title="Clear Order" onPress={handleClear} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: 'bold' },
  count: { marginVertical: 10, fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 30, fontSize: 16 },
  summary: { fontSize: 18, fontWeight: 'bold', marginTop: 10 },
});
