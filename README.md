# cocktail-app

Application mobile de recettes de cocktails, en React Native.

## Ecrans

| Ecran | Role |
|---|---|
| `HomeScreen` | Accueil |
| `SearchScreen` | Recherche de cocktails |
| `DetailsScreen` | Fiche d'un cocktail |
| `FavoritesScreen` | Cocktails mis en favori |

Les favoris sont geres par `context/FavoritesContext.js` et persistes avec
`@react-native-async-storage/async-storage`.

## Stack

Expo, React Native, React Navigation (`native-stack` et `bottom-tabs`),
`react-native-screens`, `react-native-safe-area-context`.

## Lancer

```sh
npm install
npm start
```

`npm run android`, `npm run ios` ou `npm run web` pour cibler directement une plateforme.
