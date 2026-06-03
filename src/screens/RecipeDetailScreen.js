import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import React from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";

export default function RecipeDetailScreen(props) {
  const recipe = props.route.params || {};
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const favoriterecipes = useSelector(
    (state) => state.favorites.favoriterecipes || [],
  );
  const isFavourite = favoriterecipes.some(
    (favrecipe) => favrecipe.idFood === recipe.idFood,
  );

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(recipe));
  };

  const ingredientCount = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.length
    : 0;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.imageContainer} testID="imageContainer">
        {recipe.recipeImage ? (
          <Image
            source={{ uri: recipe.recipeImage }}
            style={styles.recipeImage}
          />
        ) : null}
      </View>

      <View style={styles.topButtonsContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Retour</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleToggleFavorite}
          style={styles.favoriteButton}
        >
          <Text style={styles.favoriteButtonText}>
            {isFavourite ? "♥" : "♡"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        <View
          style={styles.recipeDetailsContainer}
          testID="recipeDetailsContainer"
        >
          <Text style={styles.recipeTitle} testID="recipeTitle">
            {recipe.recipeName}
          </Text>
          <Text style={styles.recipeCategory} testID="recipeCategory">
            {recipe.recipeCategory || recipe.category}
          </Text>
        </View>

        <View style={styles.miscContainer} testID="miscContainer">
          <View style={styles.miscItem}>
            <Text style={styles.miscIcon}>🕒</Text>
            <Text style={styles.miscText}>35 Mins</Text>
          </View>
          <View style={styles.miscItem}>
            <Text style={styles.miscIcon}>👥</Text>
            <Text style={styles.miscText}>03 Portions</Text>
          </View>
          <View style={styles.miscItem}>
            <Text style={styles.miscIcon}>🔥</Text>
            <Text style={styles.miscText}>103 Cal</Text>
          </View>
          <View style={styles.miscItem}>
            <Text style={styles.miscIcon}>🎚️</Text>
            <Text style={styles.miscText}>Moyenne</Text>
          </View>
        </View>

        <View style={styles.sectionContainer} testID="sectionContainer">
          <Text style={styles.sectionTitle}>Ingrédients</Text>
          <View testID="ingredientsList" style={styles.ingredientsList}>
            {Array.isArray(recipe.ingredients) &&
              recipe.ingredients.map((ingredient, index) => (
                <View
                  key={`${ingredient.ingredientName}-${index}`}
                  style={styles.ingredientRow}
                >
                  <Text style={styles.ingredientName}>
                    {ingredient.ingredientName}
                  </Text>
                  <Text style={styles.ingredientMeasure}>
                    {ingredient.measure}
                  </Text>
                </View>
              ))}
          </View>
        </View>

        <View style={styles.sectionContainer} testID="sectionContainer">
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructionsText}>
            {recipe.recipeInstructions}
          </Text>
          <Text style={styles.ingredientsSummary}>
            {ingredientCount} ingrédients au total
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  imageContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  recipeImage: {
    width: wp(98),
    height: hp(45),
    borderRadius: 20,
    marginTop: 4,
  },
  topButtonsContainer: {
    width: "100%",
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: hp(4),
  },
  backButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    marginLeft: wp(5),
  },
  backButtonText: {
    fontSize: hp(1.8),
    color: "#333",
    fontWeight: "bold",
  },
  favoriteButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: wp(5),
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  favoriteButtonText: {
    fontSize: hp(2.2),
    color: "#EF4444",
    fontWeight: "700",
  },
  contentContainer: {
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
  },
  recipeDetailsContainer: {
    marginBottom: hp(2),
  },
  recipeTitle: {
    fontSize: hp(3),
    fontWeight: "bold",
    color: "#4B5563",
  },
  recipeCategory: {
    fontSize: hp(2),
    fontWeight: "500",
    color: "#9CA3AF",
    marginTop: hp(0.5),
  },
  miscContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingHorizontal: wp(1),
    flexWrap: "wrap",
    gap: 10,
  },
  miscItem: {
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    minWidth: wp(20),
    elevation: 2,
  },
  miscIcon: {
    fontSize: hp(3.2),
    marginBottom: 5,
  },
  miscText: {
    fontSize: hp(1.7),
    fontWeight: "600",
    color: "#374151",
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: hp(2.6),
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  ingredientsList: {
    gap: 8,
  },
  ingredientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  ingredientName: {
    fontSize: hp(1.8),
    fontWeight: "600",
    color: "#111827",
    flex: 1,
    paddingRight: 10,
  },
  ingredientMeasure: {
    fontSize: hp(1.7),
    color: "#6B7280",
    fontWeight: "500",
  },
  instructionsText: {
    fontSize: hp(1.8),
    color: "#4B5563",
    textAlign: "justify",
    lineHeight: hp(2.6),
  },
  ingredientsSummary: {
    marginTop: hp(1),
    fontSize: hp(1.5),
    color: "#9CA3AF",
  },
  ingredientsList: {
    marginLeft: wp(4),
  },
  ingredientItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp(1),
    padding: 10,
    backgroundColor: "#FFF9E1",
    borderRadius: 8,
    elevation: 2,
  },
  ingredientBullet: {
    backgroundColor: "#FFD700",
    borderRadius: 50,
    height: hp(1.5),
    width: hp(1.5),
    marginRight: wp(2),
  },
  ingredientText: {
    fontSize: hp(1.9),
    color: "#333",
    fontFamily: "Lato",
  },
  instructionsText: {
    fontSize: hp(2),
    color: "#444",
    lineHeight: hp(3),
    textAlign: "justify",
    fontFamily: "Lato",
  },
  videoLink: {
    fontSize: hp(2.2),
    color: "#1E90FF",
    textDecorationLine: "underline",
    marginTop: 10,
    fontFamily: "Roboto",
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  notFoundText: {
    fontSize: hp(3),
    fontWeight: "bold",
    color: "#D9534F",
  },
});
