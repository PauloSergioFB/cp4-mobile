import { TextInputProps } from "react-native"

export type CustomInputProps = {
  label: string
  placeholder: string
  value: any
  onChangeText: (text: string) => void
  autoCapitalize?: TextInputProps["autoCapitalize"]
  errorMessage?: string
  secureTextEntry?: boolean
  keyboardType?: KeyboardTypeOptions
}

export type CustomButtonProps = {
  title: string
  style?: object
  isLoading?: boolean
  onPress: () => void
}

export type DialogProps = {
  visible: boolean
  onClose: () => void
  children: React.ReactNode
}

export type ErrorMessageProps = {
  message: string
  onClose: () => void
}
