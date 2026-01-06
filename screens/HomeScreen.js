import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import CocktailCard from '../components/CocktailCard';
import Loader from '../components/Loader';

const API_URL = 'https://www.thecocktaildb.com/api/json/v1/1';
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('');

export default function HomeScreen({ navigation }) {
  const [cocktails, setCocktails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);

  useEffect(() => {
    loadInitialCocktails();
  }, []);

  const loadInitialCocktails = async () => {
    setLoading(true);
    await fetchCocktailsByLetter(0);
    setLoading(false);
  };

  const fetchCocktailsByLetter = async (letterIndex) => {
    if (letterIndex >= ALPHABET.length) return;

    try {
      const letter = ALPHABET[letterIndex];
      const response = await fetch(`${API_URL}/search.php?f=${letter}`);
      const data = await response.json();

      if (data.drinks) {
        setCocktails((prev) => {
          const existingIds = new Set(prev.map((c) => c.idDrink));
          const newDrinks = data.drinks.filter((d) => !existingIds.has(d.idDrink));
          return [...prev, ...newDrinks];
        });
      }

      setCurrentLetterIndex(letterIndex + 1);
    } catch (error) {
      console.error('Error fetching cocktails:', error);
    }
  };

  const loadMoreCocktails = async () => {
    if (loadingMore || currentLetterIndex >= ALPHABET.length) return;

    setLoadingMore(true);
    await fetchCocktailsByLetter(currentLetterIndex);
    setLoadingMore(false);
  };

  const handlePressItem = useCallback((cocktail) => {
    navigation.navigate('Details', { cocktailId: cocktail.idDrink });
  }, [navigation]);

  const renderItem = useCallback(({ item }) => (
    <CocktailCard cocktail={item} onPress={() => handlePressItem(item)} />
  ), [handlePressItem]);

  const keyExtractor = useCallback((item) => item.idDrink, []);

  if (loading) {
    return <Loader message="Chargement des cocktails..." />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cocktails}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMoreCocktails}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loadingMore ? <Loader message="Chargement..." small /> : null
        }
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
});
