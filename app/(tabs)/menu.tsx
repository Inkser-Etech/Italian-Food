import { View, Text, Button, StyleSheet } from "react-native";
import { useState } from "react";

export default function Menu() {
  const [menu, setMenu] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>เมนู</Text>
      <Text>Count: {menu}</Text>
      <Button title="เพิ่มค่า" onPress={() => setMenu(menu + 1)} />
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    marginBottom: 10,
  },
});
