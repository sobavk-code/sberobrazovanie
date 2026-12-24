"use client";

import { useState } from "react";
import Image from "next/image";
import cn from "classnames";

import { YmButton } from "@/components/YmButton";
import { YMGoalNames } from "@/lib/YandexMetrics/constants";

import { NAV } from "./data";
import logoHeader from "./assets/icons/logo-header.svg";
import logoMobile from "./assets/icons/logo-mobile.svg";
import s from "./styles.module.scss";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={s.header}>
      <div className={s.wrap}>
        <div className={s.headerBar}>
          <a href="#top" className={s.logoLink} aria-label="СберОбразование — перейти наверх">
            <Image
              className={s.logoDesktop}
              src={logoHeader}
              alt="СберОбразование"
              width={323}
              height={32}
              priority
            />
            <Image
              className={s.logoMobile}
              src={logoMobile}
              alt="СберОбразование"
              width={200}
              height={40}
              priority
            />
          </a>

          <nav className={s.navPill} aria-label="Основная навигация">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className={s.navLink}>
                {item.title}
              </a>
            ))}
          </nav>

          <div className={s.headerActions}>
            <button
              type="button"
              className={cn(s.burger, isOpen && s.burgerOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
            <YmButton
              className={cn(s.btn, s.btnBrand, s.btnHeader)}
              href="#contacts"
              goalName={YMGoalNames.CLICK_CONTACT_US}
            >
              Связаться с нами
            </YmButton>
          </div>
        </div>

        {isOpen && (
          <nav className={s.mobileMenu} aria-label="Меню">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className={s.mobileMenuLink} onClick={closeMenu}>
                {item.title}
              </a>
            ))}
            <YmButton
              className={cn(s.btn, s.btnBrand, s.btnHeader, s.mobileMenuButton)}
              href="#contacts"
              goalName={YMGoalNames.CLICK_CONTACT_US}
              onClick={closeMenu}
            >
              Связаться с нами
            </YmButton>
          </nav>
        )}
      </div>
    </header>
  );
};
