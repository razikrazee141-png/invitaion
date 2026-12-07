import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/noto-sans-kannada/400.css";
import "@fontsource/noto-sans-kannada/500.css";
import "@fontsource/noto-sans-kannada/600.css";
import "@fontsource/noto-sans-kannada/700.css";
import "@fontsource/noto-sans-kannada/800.css";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#FAFAF5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title:
    "ಸಮಸ್ತ ಸೆಂಟಿನರಿ ಜಿಲ್ಲಾ ಮಟ್ಟದ ಮೊಹಲ್ಲಾ ಪ್ರತಿನಿಧಿ & ಉಲಮಾ ಸಮಾವೇಶ | Western Bay, ತೀರ್ಥಹಳ್ಳಿ",
  description:
    "ಸಮಸ್ತ ಸೆಂಟಿನರಿ ಜಿಲ್ಲಾ ಮಟ್ಟದ ಮೊಹಲ್ಲಾ ಪ್ರತಿನಿಧಿ & ಉಲಮಾ ಸಮಾವೇಶ — 12 December 2026 (Saturday), 10:00 AM at Western Bay (3 Star Hotel), ತೀರ್ಥಹಳ್ಳಿ. ಸಂಪನ್ಮೂಲ ವ್ಯಕ್ತಿಗಳು: C. K. ರಾಶಿದ್ ಬುಖಾರಿ – ಕೇರಳ & ಎನ್.ಕೆ.ಎಂ ಶಾಫಿ ಸಅದಿ – ಬೆಂಗಳೂರು.",
  openGraph: {
    title: "ಸಮಸ್ತ ಸೆಂಟಿನರಿ ಜಿಲ್ಲಾ ಮಟ್ಟದ ಮೊಹಲ್ಲಾ ಪ್ರತಿನಿಧಿ & ಉಲಮಾ ಸಮಾವೇಶ",
    description:
      "12 December 2026 (Saturday) • 10:00 AM • Western Bay, ತೀರ್ಥಹಳ್ಳಿ",
    type: "website",
    locale: "kn_IN",
    images: [
      {
        url: "/images/poster-1.jpg",
        width: 682,
        height: 1024,
        alt: "ಸಮಸ್ತ ಸೆಂಟಿನರಿ ಜಿಲ್ಲಾ ಮಟ್ಟದ ಮೊಹಲ್ಲಾ ಪ್ರತಿನಿಧಿ & ಉಲಮಾ ಸಮಾವೇಶ",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="kn">
      <body className="bg-[#FAFAF5] text-[#183223] antialiased selection:bg-[#136B36]/15 selection:text-[#183223]">
        {children}
      </body>
    </html>
  );
}
