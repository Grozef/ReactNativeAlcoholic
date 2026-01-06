import { useCallback } from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import CocktailCard from '../components/CocktailCard';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useFavorites();

  const handlePressItem = useCallback((cocktail) => {
    navigation.navigate('Details', { cocktailId: cocktail.idDrink });
  }, [navigation]);

  const renderItem = useCallback(({ item }) => (
    <CocktailCard cocktail={item} onPress={() => handlePressItem(item)} />
  ), [handlePressItem]);

  const keyExtractor = useCallback((item) => item.idDrink, []);

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>💔</Text>
        <Text style={styles.emptyText}>Aucun favori</Text>
        <Text style={styles.emptySubtext}>
          Ajoutez des cocktails à vos favoris en appuyant sur le coeur
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  listContent: {
    padding: 8,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  },
});
