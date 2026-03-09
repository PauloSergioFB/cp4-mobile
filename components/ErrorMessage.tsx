import { CircleX } from "lucide-react-native"
import { StyleSheet, Text, View } from "react-native"

import { ErrorMessageProps } from "@/types"
import CustomButton from "./CustomButton"

const ErrorMessage = ({ message, onClose }: ErrorMessageProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CircleX size={78} strokeWidth={2} color="#f14141" />
        <Text style={styles.message}>{message}</Text>
      </View>

      <CustomButton title="Fechar" onPress={onClose} style={styles.button} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 32,
    borderRadius: 16,
    backgroundColor: "#fff",
    padding: 32,
  },
  header: {
    alignItems: "center",
    gap: 12,
  },
  message: {
    textAlign: "center",
    fontFamily: "Quicksand-Medium",
    fontSize: 18,
    color: "#f14141",
  },
  button: {
    width: "100%",
    backgroundColor: "#f14141",
  },
})

export default ErrorMessage
