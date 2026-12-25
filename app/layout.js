import "./globals.css";

export const metadata = {
  title: "Snake",
  description: "A locally runnable Next.js Snake game",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
