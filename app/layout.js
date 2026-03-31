import "./globals.css";

export const metadata = {
  title: "CV Generator IA",
  description: "Génère ton CV avec IA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
