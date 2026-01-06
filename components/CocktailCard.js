import { StyleSheet, View, Text, Image, Pressable } from 'react-native';
import { memo } from 'react';

function CocktailCard({ cocktail, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Image
        source={{ uri: cocktail.strDrinkThumb }}
        style={styles.image}
      />
      <View style={styles.overlay}>
        <Text style={styles.name} numberOfLines={2}>
          {cocktail.strDrink}
        </Text>
      </View>
    </Pressable>
  );
}

export default memo(CocktailCard);

const styles = StyleSheet.create({
  container: {
    width: '48%',
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#16213e',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  image: {
    width: '100%',
    height: 180,
  },
  overlay: {
    padding: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
  },
});
