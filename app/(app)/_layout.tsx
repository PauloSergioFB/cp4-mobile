import AsyncStorage from "@react-native-async-storage/async-storage"
import { Redirect, Slot } from "expo-router"
import { useEffect, useState } from "react"

export default function ProtectedLayout() {
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadToken = async () => {
      const storedToken = await AsyncStorage.getItem("token")
      setToken(storedToken)
      setLoading(false)
    }

    loadToken()
  }, [])

  if (loading) return null

  if (!token) {
    return <Redirect href="/(auth)/sign-in" />
  }

  return <Slot />
}
