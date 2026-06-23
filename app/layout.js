import { Calistoga, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Type system from ui-ux-pro-max typography domain: "SaaS Mobile Boutique"
// Calistoga (display, warmth) + Inter (body/UI) + JetBrains Mono (data labels).
const display = Calistoga({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "LedgerFlow — Expense tracking that closes the books for you",
  description:
    "LedgerFlow auto-categorizes every transaction, flags policy breaks, and turns receipts into reconciled reports. The expense platform finance teams actually like using.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
};

// Set theme before paint to avoid a flash of the wrong theme (FOUC).
const themeScript = `(function(){try{var t=localStorage.getItem('lf-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-bg font-sans text-fg antialiased">{children}</body>
    </html>
  );
}
