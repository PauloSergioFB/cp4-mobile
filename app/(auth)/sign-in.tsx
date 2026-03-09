import AsyncStorage from "@react-native-async-storage/async-storage"
import { Link, useRouter } from "expo-router"
import { signInWithEmailAndPassword } from "firebase/auth"
import { useState } from "react"
import { KeyboardAvoidingView, StyleSheet, Text, View } from "react-native"

import CustomButton from "@/components/CustomButton"
import CustomInput from "@/components/CustomInput"
import Dialog from "@/components/Dialog"
import ErrorMessage from "@/components/ErrorMessage"
import { auth } from "@/services/firebase"
import { SignInFormData, SignInFormDataErrors } from "@/types"

const SignIn = () => {
  const router = useRouter()

  const [data, setData] = useState<SignInFormData>({ email: "", password: "" })
  const [dataErrors, setDataErrors] = useState<SignInFormDataErrors>({
    email: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [showError, setShowError] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateEmail = (value: string) => {
    if (!value) return "O e-mail é um campo obrigatório"

    return ""
  }

  const validatePassword = (value: string) => {
    if (!value) return "A senha é um campo obrigatório"

    return ""
  }

  const validateForm = () => {
    const newErrors = {
      email: validateEmail(data.email),
      password: validatePassword(data.password),
    }

    setDataErrors(newErrors)
    return newErrors
  }

  const submitForm = async () => {
    const errors = validateForm()
    if (Object.values(errors).some((err) => err)) return

    setIsSubmitting(true)

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      )
      const token = await credential.user.getIdToken()

      await AsyncStorage.setItem("token", token)

      router.push({
        pathname: "/(app)",
        params: { source: "sign-in" },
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
        <CustomButton
          title="Entrar"
          isLoading={isSubmitting}
          onPress={submitForm}
        />
        <Text style={styles.text}>
          Ainda não possui uma conta?{" "}
          <Link href="/sign-up" style={styles.link}>
            Cadastre-se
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
  },
  formContainer: {
    width: "100%",
    paddingHorizontal: 18,
    gap: 20,
  },
  text: { textAlign: "center" },
  link: { color: "#3b82f6", fontWeight: 700 },
})

export default SignIn
