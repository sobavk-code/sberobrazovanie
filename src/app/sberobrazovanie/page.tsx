import CookieNote from "@/components/CookeiNote";
import { SmoothScrollInit } from "@/components/SmoothScrollInit";

import { Header } from "./Header";
import { Footer } from "./Footer";
import { Audience, Career, Contacts, Hero, Partners, Reviews, Socials, Solutions, Stats } from "./sections";
import s from "./styles.module.scss";

export default function SberObrazovaniePage() {
  return (
    <div className={s.page}>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Audience />
        <Solutions />
        <Reviews />
        <Contacts />
        <Socials />
        <Career />
        <Partners />
      </main>
      <Footer />
      <CookieNote />
      <SmoothScrollInit />
    </div>
  );
}
