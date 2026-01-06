import { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, Pressable } from 'react-native';
import Loader from '../components/Loader';
import IngredientItem from '../components/IngredientItem';
import { useFavorites } from '../context/FavoritesContext';

const API_URL = 'https://www.thecocktaildb.com/api/json/v1/1';

export default function DetailsScreen({ route }) {
  const { cocktailId } = route.params;
  const [cocktail, setCocktail] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    fetchCocktailDetails();
  }, [cocktailId]);

  const fetchCocktailDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/lookup.php?i=${cocktailId}`);
      const data = await response.json();

      if (data.drinks && data.drinks.length > 0) {
        setCocktail(data.drinks[0]);
      }
    } catch (error) {
      console.error('Error fetching cocktail details:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIngredients = () => {
    if (!cocktail) return [];

    const ingredients = [];
    for (let i = 1; i <= 15; i++) {
      const ingredient = cocktail[`strIngredient${i}`];
      const measure = cocktail[`strMeasure${i}`];

      if (ingredient && ingredient.trim()) {
        ingredients.push({
          name: ingredient,
          measure: measure?.trim() || '',
        });
      }
    }
    return ingredients;
  };

  if (loading) {
    return <Loader message="Chargement des détails..." />;
  }

  if (!cocktail) {
    return <Loader message="Cocktail non trouvé" isError />;
  }

  const ingredients = getIngredients();
  const favorite = isFavorite(cocktail.idDrink);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: cocktail.strDrinkThumb }} style={styles.image} />
        <Pressable
          style={[styles.favoriteButton, favorite && styles.favoriteActive]}
          onPress={() => toggleFavorite(cocktail)}
        >
          <Text style={styles.favoriteIcon}>{favorite ? '❤️' : '🤍'}</Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{cocktail.strDrink}</Text>

        <View style={styles.tagsContainer}>
          {cocktail.strCategory && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{cocktail.strCategory}</Text>
            </View>
          )}
          {cocktail.strAlcoholic && (
            <View style={[styles.tag, styles.tagAlcohol]}>
              <Text style={styles.tagText}>{cocktail.strAlcoholic}</Text>
            </View>
          )}
          {cocktail.strGlass && (
            <View style={[styles.tag, styles.tagGlass]}>
              <Text style={styles.tagText}>{cocktail.strGlass}</Text>
            </View>
          )}
        </View>

        <Text style={styles.sectionTitle}>Ingrédients</Text>
        <View style={styles.ingredientsList}>
          {ingredients.map((item, index) => (
            <IngredientItem key={index} ingredient={item} />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Instructions</Text>
        <Text style={styles.instructions}>
          {cocktail.strInstructionsFR || cocktail.strInstructions}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 300,
  },
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteActive: {
    backgroundColor: 'rgba(255,0,0,0.3)',
  },
  favoriteIcon: {
    fontSize: 24,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    gap: 8,
  },
  tag: {
    backgroundColor: '#5e60ce',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  tagAlcohol: {
    backgroundColor: '#e63946',
  },
  tagGlass: {
    backgroundColor: '#2a9d8f',
  },
  tagText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
    marginTop: 8,
  },
  ingredientsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  instructions: {
    fontSize: 16,
    color: '#cccccc',
    lineHeight: 24,
    marginBottom: 30,
  },
});
