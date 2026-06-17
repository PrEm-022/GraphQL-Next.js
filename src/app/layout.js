import "./globals.css";

export const metadata = {
  title: "Creator Portfolio Hub & Link-in-Bio Builder",
  description: "A dynamic dashboard to build portfolios and digital identity links powered by GraphQL and Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
