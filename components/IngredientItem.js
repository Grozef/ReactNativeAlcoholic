import { StyleSheet, View, Text, Image } from 'react-native';

export default function IngredientItem({ ingredient }) {
  const { name, measure } = ingredient;
  const imageUrl = `https://www.thecocktaildb.com/images/ingredients/${encodeURIComponent(name)}-Small.png`;

  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.name} numberOfLines={2}>{name}</Text>
      {measure && <Text style={styles.measure}>{measure}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#16213e',
    padding: 12,
    borderRadius: 12,
    width: 100,
  },
  image: {
    width: 60,
    height: 60,
    marginBottom: 8,
  },
  name: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 4,
  },
  measure: {
    fontSize: 11,
    color: '#888',
    textAlign: 'center',
  },
});
