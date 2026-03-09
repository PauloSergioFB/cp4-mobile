import { useState } from "react"
import { StyleSheet, Text, TextInput, View } from "react-native"

import { CustomInputProps } from "@/types"

const CustomInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  errorMessage,
  autoCapitalize = "none",
  secureTextEntry = false,
  keyboardType = "default",
}: CustomInputProps) => {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <View style={styles.container}>
      <Text style={[styles.label, errorMessage && styles.labelError]}>
        {label}
      </Text>
      <TextInput
        style={[
          styles.input,
          errorMessage && styles.inputError,
          isFocused && styles.inputFocused,
        ]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoCapitalize={autoCapitalize}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
      />
      {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 4,
  },
  label: {
    fontWeight: "bold",
  },
  labelError: {
    color: "#ef4444",
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    borderColor: "#d1d5db",
    padding: 16,
  },
  inputFocused: {
    borderColor: "#3b82f6",
  },
  inputError: {
    borderColor: "#ef4444",
  },
  errorMessage: {
    fontSize: 14,
    color: "#ef4444",
    marginTop: -4,
  },
})

export default CustomInput
