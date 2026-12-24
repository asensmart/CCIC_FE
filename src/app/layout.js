import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import "react-modern-drawer/dist/index.css";
import "@smastrom/react-rating/style.css";
import Script from "next/script";
import { SiteSchema } from "./lib/Seo";
import ContactEvents from "./components/ContactEvents";

const inter = Inter({ subsets: ["latin"] });

export const viewport = {
  width: "device-width",
  initialScale: 1,
  userScalable: true,
  // Also supported by less commonly used
  // interactiveWidget: 'resizes-visual',
};

export const metadata = {
  // Pages supply absolute links. A metadataBase would strip the homepage's final slash.
  robots: { googleBot: { "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
  verification: {
    google: [
      "LXdjzy7NmnEeWL0rO9LPAr4WgAJWMoTHrGZ13c5dgbY",
      "Cp9k-SZRJ9sGaLQarLt41jXCiP07Z1KKy8MBF5nqnwc",
      "voQGV8ow17vDqGq956RzANC7fqf269nIFFPlibD57wE",
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    // WebCRX and Grammarly add attributes to html and body before hydration.
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Correct favicon configuration */}
        <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="any" />
        {/* Optionally add PNG icon for more compatibility */}
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        {/* <!-- Google tag (gtag.js) --> */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-KVELYZBEK6"
        ></Script>
        <Script id="google-analytics">
          {`window.dataLayer = window.dataLayer || [];
      function gtag() {
        dataLayer.push(arguments);
      }
      gtag("js", new Date());

      gtag("config", "G-KVELYZBEK6");`}
        </Script>
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <SiteSchema />
        <ContactEvents />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
