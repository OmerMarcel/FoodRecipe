import React from "react";
import { useSelector } from "react-redux";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function FavoriteScreen() {
  const navigation = useNavigation();

  const favoriteRecipesList = useSelector(
    (state) => state.favorites?.favoriterecipes || [],
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.cardContainer}
      activeOpacity={0.85}
      onPress={() => navigation.navigate("RecipeDetail", item)}
    >
      <Image source={{ uri: item.recipeImage }} style={styles.recipeImage} />
      <Text style={styles.recipeTitle} numberOfLines={1}>
        {item.recipeName?.length > 20
          ? `${item.recipeName.slice(0, 20)}...`
          : item.recipeName}
      </Text>
    </TouchableOpacity>
  );

  if (favoriteRecipesList.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Pas encore de recettes favorites !</Text>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Retour</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View testID="favoriteRecipes">
        <Text style={styles.heading}>Mes Recettes Favorites</Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Text style={styles.backButtonText}>Retour</Text>
      </TouchableOpacity>

      <FlatList
        data={favoriteRecipesList}
        keyExtractor={(item, index) =>
          item.idC?.toString() || item.idFood?.toString() || index.toString()
        }
        renderItem={renderItem}
        contentContainerStyle={styles.listContentContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingTop: hp(4),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: wp(4),
  },
  emptyText: {
    fontSize: hp(2.5),
    color: "#6B7280", // text-neutral-600
    textAlign: "center",
  },
  heading: {
    fontSize: hp(3.8),
    marginHorizontal: wp(4),
    marginBottom: hp(1.5),
    fontWeight: "700",
    color: "#4B5563",
  },
  backButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginHorizontal: wp(4),
    alignSelf: "flex-start",
    marginBottom: hp(2),
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  listContentContainer: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
  },
  cardContainer: {
    backgroundColor: "white",
    marginBottom: hp(2),
    padding: wp(4),
    borderRadius: 10,
    elevation: 3, // For Android shadow
    shadowColor: "#000", // For iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  recipeImage: {
    width: wp(20),
    height: wp(20),
    borderRadius: 10,
    marginRight: wp(4),
  },
  recipeTitle: {
    fontSize: hp(2),
    fontWeight: "bold",
    color: "#4B5563", // text-neutral-700
    flexShrink: 1,
  },
});
