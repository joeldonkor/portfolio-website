import "./globals.css";
import { Providers } from "./providers";
import CursorTrailCanvas from "@/components/CursorTrailCanvas";

export const metadata = {
  title: "Joel Sam Donkor — Software Engineer",
  description:
    "Software engineer building production web & mobile apps with React, Next.js, and React Native. Fintech and AI products shipped live.",
  openGraph: {
    title: "Joel Sam Donkor — Software Engineer",
    description:
      "Software engineer building production web & mobile apps with React, Next.js, and React Native.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          <CursorTrailCanvas className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
          {children}
        </Providers>
      </body>
    </html>
  );
}
