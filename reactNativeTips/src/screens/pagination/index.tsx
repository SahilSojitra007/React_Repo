import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import axios from "axios";

// -------------------------------
// 🔥 Pagination Hook (inside same file)
// -------------------------------
function usePostPagination<T>(
  fetcher: (page: number, limit: number) => Promise<T[]>,
  limit: number = 10
) {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [noMore, setNoMore] = useState(false);

  const loadMore = async () => {
    if (loading || noMore) return;

    setLoading(true);

    try {
      const result = await fetcher(page, limit);

      if (!result || result.length === 0) {
        setNoMore(true);
      } else {
        setData(prev => [...prev, ...result]);
        setPage(p => p + 1);
      }
    } catch (error) {
      console.log("Pagination Error:", error);
    }

    setLoading(false);
  };

  return { data, loading, noMore, loadMore };
}

// -------------------------------
// 🔥 POST API function
// -------------------------------
const postApi = async (page: number, limit: number) => {
  const response = await axios.post("https://example.com/api/products", {
    page,
    limit,
    category: "books",
  });

  return response.data.items; // <-- must return array
};

// -------------------------------
// 🔥 Your One-Page Screen with Pagination
// -------------------------------
export default function PaginationPage() {
  const { data, loading, noMore, loadMore } = usePostPagination(postApi, 10);

  useEffect(() => {
    loadMore(); // Load page 1
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <FlatList
        data={data}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 15,
              borderBottomWidth: 1,
              borderColor: "#eee",
            }}
          >
            <Text style={{ fontSize: 16 }}>{item.name}</Text>
          </View>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={
          loading ? (
            <ActivityIndicator style={{ padding: 20 }} size="large" />
          ) : noMore ? (
            <Text style={{ textAlign: "center", padding: 10 }}>
              No more data
            </Text>
          ) : null
        }
      />
    </View>
  );
}
