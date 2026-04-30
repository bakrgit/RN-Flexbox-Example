import { Button } from "@/components";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ListRenderItem,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  thumbnail: string;
};

type ProductsResponse = {
  products: Product[];
};

const API_URL = "https://dummyjson.com/products?limit=10000";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
const [productName ,setProductName]=useState("");
  const getProducts = async () => {
    try {
      const response = await fetch(API_URL);
      const data: ProductsResponse = await response.json();
      setProducts(data.products);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);



  if (loading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator color="#2563eb" size="large" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </SafeAreaView>
    );
  }

  const renderProduct: ListRenderItem<Product> = ({ item, index }) => {
    return (
      <View key={index} style={styles.card}>
        <Image source={{ uri: item.thumbnail }} style={styles.productImage} />
        <View style={styles.cardTop}>
          <Text style={styles.postNumber}>#{item.id}</Text>
          <Text style={styles.userId}>{item.category}</Text>
        </View>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardBody}>{item.description}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>${item.price}</Text>
          <Text style={styles.rating}> {item.rating}</Text>
        </View>
      </View>
    )
  }

  const NoProducts = () => {
    return <View style={styles.centerScreen}>
      <Text style={styles.emptyText}>No products found..</Text>
      <Button title="Retry" onClick={getProducts} variant="outline" />
    </View>
  }
  const ListHeader = ({ total }: { total: number }) => {
    return <View style={styles.header}>
      <View>
        <Text style={styles.eyebrow}>Our Products</Text>
        <Text style={styles.title}>Explore</Text>
      </View>
      <View style={styles.totalBadge}>
        <Text style={styles.totalText}>{total} items</Text>
      </View>
    </View>
  }

  const searchProduct=(text:any)=> {
    setProductName(text)
    if(!text)

     return null
    
 
    
    const fillterProduct =products.filter((product) =>
      product.title.toLowerCase().includes(text.toLowerCase())
    );

    setProducts(fillterProduct)


  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#111827" />
      <ListHeader total={products.length} />
      <TextInput value={productName} onChangeText={searchProduct} style={styles.searchInput} placeholder="Search Products..."/>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
         horizontal={true}
          showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        initialNumToRender={50}
        ListEmptyComponent={<NoProducts />}
        // ListHeaderComponent={}
        ListFooterComponent={<Text style={styles.footerText}>End of the list</Text>}

      />




    </SafeAreaView>
  );
}



const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#eef6ff",
  },
  centerScreen: {
    alignItems: "center",
    backgroundColor: "#eef6ff",
    flex: 1,
    justifyContent: "center",
  },
  loadingText: {
    color: "#64748b",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 12,
  },
  listContent: {
    padding: 18,
    paddingBottom: 28,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
    paddingHorizontal:16,
  },
    searchInput: {
    backgroundColor: "#ffffff",
    borderColor: "#dbeafe",
    borderRadius: 14,
    borderWidth: 1,
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "700",
    marginHorizontal: 16,
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  eyebrow: {
    color: "#2563eb",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  title: {
    color: "#0f172a",
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 34,
  },
  totalBadge: {
    backgroundColor: "#dbeafe",
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  totalText: {
    color: "#1d4ed8",
    fontSize: 13,
    fontWeight: "800",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    elevation: 2,
    padding: 16,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
      width: 250,
      height: 450,

  },
  productImage: {
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    height: 150,
    marginBottom: 12,
    width: "100%",
  },
  cardTop: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  postNumber: {
    color: "#2563eb",
    fontSize: 13,
    fontWeight: "800",
  },
  userId: {
    backgroundColor: "#dbeafe",
    borderRadius: 99,
    color: "#1d4ed8",
    fontSize: 12,
    fontWeight: "800",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  cardTitle: {
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 24,
    textTransform: "capitalize",
  },
  cardBody: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 21,
    marginTop: 8,
  },
  priceRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  price: {
    color: "#16a34a",
    fontSize: 20,
    fontWeight: "900",
  },
  rating: {
    color: "#f97316",
    fontSize: 13,
    fontWeight: "800",
  },
  separator: {
    height: 12,
    width: 16,
   },
  emptyText: {
    color: "#64748b",
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center",
  },
  footerText: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "800",
    paddingTop: 18,
    textAlign: "center",
  },
});
