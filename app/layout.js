import { Syne, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap"
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap"
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata = {
  title: "Khaja Mujahiddin Mohammed — Agentic AI Engineer",
  description:
    "Portfolio of Khaja Mujahiddin Mohammed, an agentic AI engineer in Queens, New York. Generative AI, multi-agent workflows, RAG, Python, FastAPI, and Databricks. KMC store software.",
  authors: [{ name: "Khaja Mujahiddin Mohammed" }],
  openGraph: {
    title: "Khaja Mujahiddin Mohammed",
    description: "Agentic AI Engineer · Generative AI, RAG, and multi-agent workflows",
    type: "website"
  }
};

const themeBoot = `
(function () {
  try {
    var stored = localStorage.getItem("km-theme");
    var theme = stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <a className="km-skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
