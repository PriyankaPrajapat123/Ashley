import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";
import "@/styles/responsive.css";
import Navbar from "../components/Navbar";
import Preloader from "../components/preloader/Preloader";
import type { AppProps } from "next/app";
import Footer from "@/components/Footer";
import Cursor from "@/components/animation/animation";
import Script from "next/script";


export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      < Preloader />
          <Cursor />
      <Navbar />
      <Component {...pageProps} />
      <Footer />

      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />
    </>
  );
}

