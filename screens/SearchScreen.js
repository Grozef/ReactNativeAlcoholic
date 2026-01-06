import { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ScrollView,
} from 'react-native';
import CocktailCard from '../components/CocktailCard';
import Loader from '../components/Loader';

const API_URL = 'https://www.thecocktaildb.com/api/json/v1/1';

const FILTERS = [
  { key: 'name', label: 'Nom', placeholder: 'Rechercher un cocktail...' },
  { key: 'ingredient', label: 'Ingrédient', placeholder: 'Ex: Vodka, Rum...' },
  { key: 'category', label: 'Catégorie', placeholder: 'Ex: Cocktail, Shot...' },
];

export default function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('name');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const searchCocktails = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setHasSearched(true);

    try {
      let url = '';
      
      switch (activeFilter) {
        case 'name':
          url = `${API_URL}/search.php?s=${searchQuery}`;
          break;
        case 'ingredient':
          url = `${API_URL}/filter.php?i=${searchQuery}`;
          break;
        case 'category':
          url = `${API_URL}/filter.php?c=${searchQuery}`;
          break;
      }

      const response = await fetch(url);
      const data = await response.json();

      setResults(data.drinks || []);
    } catch (error) {
      console.error('Error searching:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePressItem = useCallback((cocktail) => {
    navigation.navigate('Details', { cocktailId: cocktail.idDrink });
  }, [navigation]);

  const renderItem = useCallback(({ item }) => (
    <CocktailCard cocktail={item} onPress={() => handlePressItem(item)} />
  ), [handlePressItem]);

  const keyExtractor = useCallback((item) => item.idDrink, []);

  const currentFilter = FILTERS.find((f) => f.key === activeFilter);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.filterTabs}>
          {FILTERS.map((filter) => (
            <Pressable
              key={filter.key}
              style={[
                styles.filterTab,
                activeFilter === filter.key && styles.filterTabActive,
              ]}
              onPress={() => {
                setActiveFilter(filter.key);
                setResults([]);
                setHasSearched(false);
              }}
            >
              <Text
                style={[
                  styles.filterTabText,
                  activeFilter === filter.key && styles.filterTabTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder={currentFilter.placeholder}
            placeholderTextColor="#888"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={searchCocktails}
            returnKeyType="search"
          />
          <Pressable
            style={({ pressed }) => [
              styles.searchButton,
              pressed && styles.pressed,
            ]}
            onPress={searchCocktails}
          >
            <Text style={styles.searchButtonText}>🔍</Text>
          </Pressable>
        </View>
      </View>

      {loading ? (
        <Loader message="Recherche en cours..." />
      ) : hasSearched && results.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🍸</Text>
          <Text style={styles.emptyText}>Aucun résultat</Text>
          <Text style={styles.emptySubtext}>
            Essayez avec d'autres termes de recherche
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  searchContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2d2d44',
  },
  filterTabs: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#2d2d44',
    borderRadius: 8,
    alignItems: 'center',
  },
  filterTabActive: {
    backgroundColor: '#5e60ce',
  },
  filterTabText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
  },
  filterTabTextActive: {
    color: '#ffffff',
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#2d2d44',
    borderRadius: 8,
    padding: 14,
    color: '#ffffff',
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#5e60ce',
    width: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  searchButtonText: {
    fontSize: 20,
  },
  listContent: {
    padding: 8,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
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
