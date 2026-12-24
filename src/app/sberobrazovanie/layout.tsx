import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "СберОбразование — технологии для педагогов и образовательных организаций",
  description:
    "Помогаем решать ежедневные задачи с помощью цифровых инструментов и искусственного интеллекта",
};

export default function SberObrazovanieLayout({ children }: { children: ReactNode }) {
  return children;
}
