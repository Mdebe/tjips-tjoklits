import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Tjips & Tjoklits",
  description: "Luxury cakes & chocolates"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#fffaf5] text-[#2c1810]">
        <Navbar />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}