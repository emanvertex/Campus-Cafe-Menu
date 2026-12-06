import { Text, Pressable, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details ? details : 'No details yet'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, marginVertical: 4 },
  details: { color: '#555' },
});