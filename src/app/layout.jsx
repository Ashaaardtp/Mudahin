import {
  Inter,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mudahkeun",
  description: "Percepat pembuatan deskripsi mu.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full bg-brand-maroon flex flex-col">
        <main>{children}</main>
      </body>
    </html>
  );
}
