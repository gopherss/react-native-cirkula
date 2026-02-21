import { Stack } from "expo-router"

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Tiendas",
          headerStyle: { backgroundColor: "#02A9AB" },
          headerTintColor: "#FFF",
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontSize: 26,
            fontWeight: 'thin'
          }
        }}
      />
      
    </Stack>
  )
}
