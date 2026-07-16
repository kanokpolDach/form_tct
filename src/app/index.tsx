import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Count = () => {
  const [count, setCount] = useState(0);

  const dec = () => {
    setCount(count - 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.display}>Count: {count}</Text>

      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.button_label}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={dec}
        >
          <Text style={styles.button_label}>-</Text>
        </TouchableOpacity>
      </View>
      <Link href='/arith'>
        <Text>Go to Arith</Text>
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  display: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginVertical: 5,
    minWidth: 100,
    alignItems: "center",
  },

  button_label: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default Count;