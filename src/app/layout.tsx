import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "СберОбразование — технологии для педагогов и образовательных организаций",
  description:
    "Помогаем решать ежедневные задачи с помощью цифровых инструментов и искусственного интеллекта",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
