import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Schibsted_Grotesk({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

export const metadata = {
  metadataBase: new URL("https://www.adabproductions.com"),
  title: { default: "ADAB Productions: film dari Bintan", template: "%s | ADAB Productions" },
  description:
    "Rumah produksi film dari Bintan. Kirim ceritamu, dukung film yang sedang dibuat, dan tonton karya kami.",
  openGraph: { siteName: "ADAB Productions", locale: "id_ID", type: "website", images: ["/img/og.jpg"] },
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
