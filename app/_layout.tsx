import { Stack } from "expo-router";
import QueryProvider from "@/src/providers/QueryProvider";
import { FavoritesProvider } from "@/src/features/favourites/FavouritesContext";

export default function RootLayout() {
  return (
    <QueryProvider>
      <FavoritesProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              title: "GoldList",
            }}
          />

          <Stack.Screen
            name="product/[id]"
            options={{
              title: "Product Details",
            }}
          />

          <Stack.Screen
            name="favourites"
            options={{
              title: "Favourites",
            }}
          />
        </Stack>
      </FavoritesProvider>
    </QueryProvider>
  );
}