
import type { RootLayoutProps } from "./types/index";
import Navbar from "./components/Navbar";

import "./globals.css";



export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        
        {children}
      </body>
    </html>
  );
}
  