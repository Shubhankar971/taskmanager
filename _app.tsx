import { QueryProvider } from "@/app/query";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <QueryProvider>
      <Component {...pageProps} />
    </QueryProvider>
  );
}
