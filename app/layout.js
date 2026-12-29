import "./globals.css";
export const metadata = {
  title: "Girly Jewelry 🎀 | جيرلي جولري — إكسسوارات استانلس",
  description: "Girly Jewelry by Habiba Ramadan — stainless steel necklaces, bracelets, rings and gift sets. Shipping all over Egypt. Order online in a minute.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
