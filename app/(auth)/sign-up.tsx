import AsyncStorage from "@react-native-async-storage/async-storage"
import { Link, useRouter } from "expo-router"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { useState } from "react"
import { KeyboardAvoidingView, StyleSheet, Text, View } from "react-native"

import CustomButton from "@/components/CustomButton"
import CustomInput from "@/components/CustomInput"
import Dialog from "@/components/Dialog"
import ErrorMessage from "@/components/ErrorMessage"
import { auth } from "@/services/firebase"
import { SignUpFormData, SignUpFormDataErrors } from "@/types"

const SignUp = () => {
  const router = useRouter()

  const [data, setData] = useState<SignUpFormData>({
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [dataErrors, setDataErrors] = useState<SignUpFormDataErrors>({
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [error, setError] = useState("")
  const [showError, setShowError] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateEmail = (value: string) => {
    if (!value) return "O e-mail é um campo obrigatório"

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) return "Digite um e-mail válido"

    return ""
  }

  const validatePassword = (value: string) => {
    if (!value) return "A senha é um campo obrigatório"
    if (value.length < 6) return "A senha deve ter no mínimo 6 caracteres"

    return ""
  }

  const validateConfirmPassword = (value: string) => {
    if (!value) return "A confirmação de senha é um campo obrigatório"
    if (value !== data.password) return "As senha não correspondem"

    return ""
  }

  const validateForm = () => {
    const newErrors = {
      email: validateEmail(data.email),
      password: validatePassword(data.password),
      confirmPassword: validateConfirmPassword(data.confirmPassword),
    }

    setDataErrors(newErrors)
    return newErrors
  }

  const submitForm = async () => {
    const errors = validateForm()
    if (Object.values(errors).some((err) => err)) return

    setIsSubmitting(true)

    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      )
      const token = await credential.user.getIdToken()

      await AsyncStorage.setItem("token", token)

      router.push({
        pathname: "/(app)",
        params: { source: "sign-up" },
      })
    } catch (error: any) {
      setError(error.message)
      setShowError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container}>
      <View style={styles.formContainer}>
        <CustomInput
          label="E-mail"
          placeholder="Insira seu e-mail"
          value={data.email}
          onChangeText={(value) =>
            setData((prev) => ({ ...prev, email: value }))
          }
          errorMessage={dataErrors.email}
          keyboardType="email-address"
        />
        <CustomInput
          label="Senha"
          placeholder="Insira sua senha"
          value={data.password}
          onChangeText={(value) =>
            setData((prev) => ({ ...prev, password: value }))
          }
          errorMessage={dataErrors.password}
          secureTextEntry
        />
        <CustomInput
          label="Confirmar Senha"
          placeholder="Confirme sua senha"
          value={data.confirmPassword}
          onChangeText={(value) =>
            setData((prev) => ({ ...prev, confirmPassword: value }))
          }
          errorMessage={dataErrors.confirmPassword}
          secureTextEntry
        />
        <CustomButton
          title="Cadastra-se"
          isLoading={isSubmitting}
          onPress={submitForm}
        />
        <Text style={styles.text}>
          Já possui uma conta?{" "}
          <Link href="/sign-up" style={styles.link}>
            Login
          </Link>
        </Text>
      </View>
      <Dialog visible={showError} onClose={() => setShowError(false)}>
        <ErrorMessage
          message={error ?? ""}
          onClose={() => setShowError(false)}
        />
      </Dialog>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 8,
  },
  formContainer: {
    width: "100%",
    paddingHorizontal: 18,
    gap: 20,
  },
  text: { textAlign: "center" },
  link: { color: "#3b82f6", fontWeight: 700 },
})

export default SignUp
