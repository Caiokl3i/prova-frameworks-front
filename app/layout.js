import Providers from "./providers";
import "./globals.css";

export const metadata = {
  title: "Prova Frameworks Front-End — TADS IFMS",
  description: "Questões práticas da avaliação de Frameworks Front-End (Next.js)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
