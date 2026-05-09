import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  // KLUCZOWA ZMIANA DLA HOSTINGU: Ustawienie ścieżki bazowej na relatywną (./).
  // Gwarantuje to, że zasoby (CSS, JS) będą ładowane poprawnie, niezależnie
  // od tego, czy aplikacja jest w katalogu głównym, czy podkatalogu serwera,
  // co jest najlepszą praktyką dla hostingu statycznego.
  base: "./",

  plugins: [react()],

  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
    alias: {
      // Standardowy alias do katalogu 'src'
      "@": path.resolve(__dirname, "./src"),
      // Uwaga: usunięto aliasy z numerami wersji (np. 'vaul@1.1.2': 'vaul'),
      // ponieważ są one niestandardowe i zwykle zbędne w konfiguracji Vite.
    },
  },

  build: {
    target: "esnext",
    // Ustawienie katalogu wyjściowego na 'build' (zamiast domyślnego 'dist').
    // Upewnij się, że ten katalog przesyłasz na serwer OVH (czyli zawartość 'build/').
    outDir: "build",
  },

  server: {
    port: 3000,
    open: true,
  },
});
