import AsyncStorage from "@react-native-async-storage/async-storage"
import { useLocalSearchParams, useRouter } from "expo-router"
import { jwtDecode } from "jwt-decode"
import { StyleSheet, Text, View } from "react-native"

import CustomButton from "@/components/CustomButton"
import { useEffect, useState } from "react"

type AuthSource = "sign-in" | "sign-up"

type TokenPayload = {
  email?: string
}

const Index = () => {
  const router = useRouter()

  const [email, setEmail] = useState("")

  const logout = () => {
    AsyncStorage.removeItem("token")
    router.push("/(auth)/sign-in")
  }

  const { source } = useLocalSearchParams<{ source?: AuthSource }>()

  useEffect(() => {
    const loadUser = async () => {
      const token = await AsyncStorage.getItem("token")

      const decoded = jwtDecode<TokenPayload>(token!)
      setEmail(decoded.email ?? "Não Localizado")
    }

    loadUser()
  }, [router])

  return (
    <View style={styles.container}>
      <Text>
        {source === "sign-up"
          ? "Seja muito Bem Vindo! Sua conta foi criada com sucesso!"
          : "Bem-vindo de volta!"}
      </Text>
      <Text>Email: {email}</Text>
      <CustomButton
        title="Sair"
        style={{ backgroundColor: "#f14141" }}
        onPress={logout}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 54,
  },
})

export default Index
