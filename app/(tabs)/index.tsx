import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router, Stack, useFocusEffect } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import React, { useCallback } from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function TabHome() {
  const [data, setData] = React.useState<
    { id: number; name: string; email: string }[]
  >([]);
  const database = useSQLiteContext();

  const loadData = async () => {
    const result = await database.getAllAsync<{
      id: number;
      name: string;
      email: string;
    }>("SELECT * FROM users");
    console.log("SQLite database records:");
    console.log(result);
    setData(result);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const headerRight = () => (
    <TouchableOpacity
      onPress={() => router.push("/modal")}
      style={{ marginRight: 10 }}
    >
      <FontAwesome name="plus-circle" size={28} color="#FDF9D8" />
    </TouchableOpacity>
  );

  const handleDelete = async (id: number) => {
    try {
      await database.runAsync("DELETE FROM users WHERE id = ?;", [id]);
      await loadData();
    } catch (error) {
      console.error(error);
    }
  };

  const confirmDelete = (id: number) => {
    Alert.alert("Delete Item", "Are you sure you want to delete this item?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => handleDelete(id),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerRight }} />
      <View>
        <FlatList
          data={data}
          renderItem={({
            item,
          }: {
            item: { id: number; name: string; email: string };
          }) => (
            <View style={styles.card}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <View style={{ flex: 1, marginRight: 10 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.email}>{item.email}</Text>
                </View>

                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    onPress={() => {
                      router.push(`/modal?id=${item.id}`);
                    }}
                    style={styles.button}
                  >
                    <Text style={styles.buttonText}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      confirmDelete(item.id);
                    }}
                    style={styles.button}
                  >
                    <Text style={styles.buttonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 35,
    width: 65,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
    backgroundColor: "#841617",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FDF9D8",
  },
  container: {
    flex: 1,
    backgroundColor: "#FDF9D8",
    padding: 15,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#841617",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#841617",
  },
  email: {
    fontSize: 14,
    color: "#555555",
    marginTop: 4,
  },
});
