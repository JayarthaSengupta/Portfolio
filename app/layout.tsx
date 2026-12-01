import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import Intro from "@/components/intro";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Jayartha Sengupta · Software Engineer", template: "%s · Jayartha Sengupta" },
  description: "Software engineering and AI/ML portfolio of Jayartha Sengupta: projects, technical landscape, experience and contact.",
  openGraph: { title: "Jayartha Sengupta · Software Engineer", description: "Building Intelligent Software. End-to-End.", type: "website" },
};

// Set before first paint: the lid intro only runs on a fresh load of "/".
const introFlag = `document.documentElement.dataset.intro=location.pathname==="/"?"active":"done"`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: introFlag }} /></head>
      <body>
        <Intro />
        <div id="site">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
