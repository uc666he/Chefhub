import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ChefHub Africa",
  description: "The definitive culinary dashboard for African creators.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500">
        <div className="fixed inset-0 -z-10">
          <img
            src="/BE6.jpg"
            alt="ChefHub Background"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950/90" />
        </div>

        <Navbar />

        <main className="min-h-screen">{children}</main>

        <Footer />
      </body>
    </html>
  );
}