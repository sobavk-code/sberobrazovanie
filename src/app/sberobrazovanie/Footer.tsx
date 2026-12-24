"use client";

import Image from "next/image";
import cn from "classnames";

import { openDocumentByKey } from "@/lib/hooks/loadDocumentsPublicUrls";

import { LINKS } from "./data";
import logoFooter from "./assets/icons/logo-footer.svg";
import telegramIcon from "./assets/icons/telegram.svg";
import vkIcon from "./assets/icons/vk.svg";
import maxIcon from "./assets/icons/max.svg";
import dzenIcon from "./assets/icons/dzen.svg";
import rutubeIcon from "./assets/icons/rutube.svg";
import s from "./styles.module.scss";

const SOCIAL_LINKS: { title: string; href: string; icon: string }[] = [
  { title: "Telegram", href: LINKS.telegram, icon: telegramIcon },
  { title: "VK", href: LINKS.vk, icon: vkIcon },
  { title: "MAX", href: LINKS.max, icon: maxIcon },
  { title: "Дзен", href: "#", icon: dzenIcon },
  { title: "RuTube", href: "#", icon: rutubeIcon },
];

export const Footer = () => {
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        <div className={s.footerTop}>
          <div className={s.footerBrand}>
            <Image className={s.footerLogo} src={logoFooter} alt="СберОбразование" width={323} height={30} />
            <p className={s.footerTagline}>EdTech-компания в составе Индустрии образования Сбера</p>
          </div>

          <div className={s.footerInfo}>
            <p className={s.footerInfoLabel}>Телефон</p>
            <a className={s.footerInfoValue} href={LINKS.phone}>
              8 800 775-89-51
            </a>
          </div>

          <div className={s.footerInfo}>
            <p className={s.footerInfoLabel}>Электронная почта</p>
            <a className={s.footerInfoValue} href={LINKS.email}>
              contract@sbereducation.ru
            </a>
          </div>

          <div className={s.footerInfo}>
            <p className={s.footerInfoLabel}>Поддержка</p>
            <a className={s.footerInfoValue} href="#">
              Чат с поддержкой
            </a>
          </div>

          <div className={cn(s.footerInfo, s.footerInfoWide)}>
            <p className={s.footerInfoLabel}>Социальные сети</p>
            <div className={s.footerSocials}>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.title}
                  className={s.footerSocialLink}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={`СберОбразование в ${item.title}`}
                >
                  <Image src={item.icon} alt="" width={36} height={36} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={s.footerDivider} />

        <div className={s.footerLegalLinks}>
          <button
            type="button"
            className={s.footerLinkButton}
            onClick={() => {
              void openDocumentByKey("privacyPolicy");
            }}
          >
            Политика обработки персональных данных
          </button>
          <a className={s.footerLegalLink} href={LINKS.cyber} target="_blank" rel="noopener noreferrer">
            Рекомендации по кибербезопасности
          </a>
          <a className={s.footerLegalLink} href={LINKS.license}>
            Сведения об образовательной организации
          </a>
          <a className={s.footerLegalLink} href={LINKS.compliance}>
            Комплаенс
          </a>
        </div>

        <p className={s.footerCopyright}>© 2026, ООО «СберОбразование»</p>

        <div className={s.footerLegalText}>
          <p>
            Общество с ограниченной ответственностью «СберОбразование» (ИНН 7730262964) разрабатывает программное
            обеспечение в сфере онлайн-образования и реализует его путём предоставления удалённого доступа посредством
            сети Интернет. Среди ИТ-продуктов компании:
          </p>
          <ul>
            <li>
              Сервис «Ассистент Преподавателя», запись в Реестре российского ПО № 27417 от 11.04.2025, гос.
              регистрация программы для ЭВМ № 2024681121 от 05.09.2024;
            </li>
            <li>
              Цифровая образовательная платформа «СберКласс», запись в Реестре российского ПО № 14398 от 03.08.2022,
              гос. регистрация программы для ЭВМ № 2022619287 от 19.05.2022.
            </li>
          </ul>
          <p>
            Стек используемых технологий, языки программирования: Java, JavaScript, TypeScript, PostgreSQL, Python.
          </p>
          <p>
            Информация о специфике и стоимости (если применимо) указанных выше образовательных ИТ-продуктов
            содержится на лендингах продуктов по следующим ссылкам:{" "}
            <a href={LINKS.sberclass} target="_blank" rel="noopener noreferrer">
              СберКласс
            </a>
            ,{" "}
            <a href={LINKS.assist} target="_blank" rel="noopener noreferrer">
              Ассистент Преподавателя
            </a>
            .
          </p>
          <p>ВК49865</p>
          <p>121170, город Москва, Кутузовский пр-кт, д. 32 к. 1, помещ. 3.D.08</p>
          <p>ОКВЭД: 72.19.9</p>
          <p>Код вида деятельности в области IT: 16.01</p>
        </div>
      </div>
    </footer>
  );
};
