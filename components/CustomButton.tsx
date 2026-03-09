import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native"

import { CustomButtonProps } from "@/types"

const CustomButton = ({
  title,
  style,
  isLoading = false,
  onPress,
}: CustomButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
      {isLoading ? (
        <ActivityIndicator size="small" color="white" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: "#3b82f6",
  },
  text: {
    textAlign: "center",
    fontWeight: "bold",
    textTransform: "uppercase",
    color: "#ffffff",
  },
})

export default CustomButton
