import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useNavigation } from "@react-navigation/native";

export default function Recipe({ categories, foods }) {
  const navigation = useNavigation();

  const renderItem = ({ item, index }) => (
    <ArticleCard
      item={item}
      index={index}
      navigation={navigation}
      categories={categories}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={foods}
        renderItem={renderItem}
        numColumns={2}
        keyExtractor={(item, index) =>
          item.recipeId?.toString() ||
          item.idFood?.toString() ||
          index.toString()
        }
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={foods.length > 1 ? styles.columnWrapper : undefined}
        contentContainerStyle={
          foods.length === 0 ? styles.emptyContainer : styles.listContainer
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Aucune recette pour cette catégorie.
          </Text>
        }
      />
    </View>
  );
}

const ArticleCard = ({ item, index, navigation, categories }) => {
  const categoryLabel =
    item.recipeCategory ||
    categories.find((category) => category.strCategory === item.category)
      ?.strCategory ||
    item.category ||
    "Recipe";

  return (
    <TouchableOpacity
      style={[
        styles.cardContainer,
        index % 2 === 0 ? styles.cardLeft : styles.cardRight,
      ]}
      onPress={() => navigation.navigate("RecipeDetail", item)}
      testID="articleDisplay"
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.recipeImage }} style={styles.articleImage} />
      <Text style={styles.articleText}>{item.recipeName}</Text>
      <Text style={styles.articleDescription} numberOfLines={2}>
        {item.cookingDescription || item.recipeInstructions}
      </Text>
      <Text style={styles.categoryText}>{categoryLabel}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(4), // mx-4 equivalent
    marginTop: hp(2),
  },
  columnWrapper: {
    justifyContent: "space-between",
  },
  listContainer: {
    paddingBottom: hp(4),
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: hp(6),
  },
  emptyText: {
    textAlign: "center",
    color: "#6B7280",
    fontSize: hp(1.8),
  },
  title: {
    fontSize: hp(3),
    fontWeight: "600", // font-semibold
    color: "#52525B", // text-neutral-600
    marginBottom: hp(1.5),
  },
  loading: {
    marginTop: hp(20),
  },
  cardContainer: {
    justifyContent: "center",
    marginBottom: hp(1.5),
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: wp(3),
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
    width: wp(42),
  },
  articleImage: {
    width: "100%",
    height: hp(16),
    borderRadius: 20,
    backgroundColor: "rgba(0, 0, 0, 0.05)", // bg-black/5
  },
  articleText: {
    fontSize: hp(2),
    fontWeight: "600", // font-semibold
    color: "#52525B", // text-neutral-600
    marginTop: hp(1),
  },
  articleDescription: {
    fontSize: hp(1.2),
    color: "#6B7280", // gray-500
    marginTop: hp(0.5),
  },
  categoryText: {
    fontSize: hp(1.3),
    color: "#F59E0B",
    fontWeight: "600",
    marginTop: hp(0.75),
  },
  cardLeft: {
    marginRight: wp(1.5),
  },
  cardRight: {
    marginLeft: wp(1.5),
  },
  row: {
    justifyContent: "space-between", // Align columns evenly
  },
});
