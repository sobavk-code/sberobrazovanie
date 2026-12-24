import type { StaticImageData } from "next/image";
import Image from "next/image";
import cn from "classnames";

import { YmButton } from "@/components/YmButton";
import { YMGoalNames } from "@/lib/YandexMetrics/constants";
import type { YMGoalNamesEnum } from "@/lib/YandexMetrics/constants";

import {
  ASSISTANT_ROW,
  AUDIENCE,
  CAREER,
  CONTACTS,
  EXPERIMENT_ROW,
  PARTNER_NAMES,
  REVIEWS,
  SOCIALS,
  STATS,
} from "./data";
import type { SolutionCardData } from "./data";

import hero360 from "./assets/landing_sbo/block1_hero/360hero-block.avif";
import hero768 from "./assets/landing_sbo/block1_hero/768hero-block.avif";
import hero1024 from "./assets/generated/hero-1024.avif";
import hero1440 from "./assets/landing_sbo/block1_hero/1440hero-block.avif";
import hero1728 from "./assets/landing_sbo/block1_hero/1728hero-block.avif";
import hero1920 from "./assets/landing_sbo/block1_hero/1920hero-block.avif";

import aud1_360 from "./assets/landing_sbo/block3/card1/3603blockcard1.avif";
import aud1_768 from "./assets/landing_sbo/block3/card1/7683blockcard1.avif";
import aud1_1024 from "./assets/landing_sbo/block3/card1/10243blockcard1.avif";
import aud1_1440 from "./assets/landing_sbo/block3/card1/14403blockcard1.avif";
import aud1_1728 from "./assets/landing_sbo/block3/card1/17283blockcard1.avif";
import aud1_1920 from "./assets/landing_sbo/block3/card1/19203blockcard1.avif";
import aud2_360 from "./assets/landing_sbo/block3/card2/3603blockcard2.avif";
import aud2_768 from "./assets/landing_sbo/block3/card2/7683blockcard2.avif";
import aud2_1024 from "./assets/landing_sbo/block3/card2/10243blockcard2.avif";
import aud2_1440 from "./assets/landing_sbo/block3/card2/14403blockcard2.avif";
import aud2_1728 from "./assets/landing_sbo/block3/card2/17283blockcard2.avif";
import aud2_1920 from "./assets/landing_sbo/block3/card2/19203blockcard2.avif";

import ap1_mob from "./assets/landing_sbo/block4/AP/card1/360apcard1.avif";
import ap1_tab from "./assets/landing_sbo/block4/AP/card1/1024768apcard1.avif";
import ap1_desk from "./assets/landing_sbo/block4/AP/card1/192017281440apcard1.avif";
import ap2_mob from "./assets/landing_sbo/block4/AP/card2/360apcard2.avif";
import ap2_tab from "./assets/landing_sbo/block4/AP/card2/1024768apcard2.avif";
import ap2_desk from "./assets/landing_sbo/block4/AP/card2/192017281440apcard2.avif";
import ap3_mob from "./assets/landing_sbo/block4/AP/card3/360apcard3.avif";
import ap3_tab from "./assets/landing_sbo/block4/AP/card3/1024768apcard3.avif";
import ap3_desk from "./assets/landing_sbo/block4/AP/card3/192017281440apcard3.avif";

import exp1_mob from "./assets/landing_sbo/block4/experiment/card1/360expcard1.avif";
import exp1_tab from "./assets/landing_sbo/block4/experiment/card1/1024768expcard1.avif";
import exp1_desk from "./assets/landing_sbo/block4/experiment/card1/192017281440expcard1.avif";
import exp2_mob from "./assets/landing_sbo/block4/experiment/card2/360expcard2.avif";
import exp2_tab from "./assets/landing_sbo/block4/experiment/card2/1024768expcard2.avif";
import exp2_desk from "./assets/landing_sbo/block4/experiment/card2/192017281440expcard2.avif";
import exp3_mob from "./assets/landing_sbo/block4/experiment/card3/360expcard3.avif";
import exp3_tab from "./assets/landing_sbo/block4/experiment/card3/1024768expcard3.avif";
import exp3_desk from "./assets/landing_sbo/block4/experiment/card3/192017281440expcard3.avif";

import rev1 from "./assets/landing_sbo/block5_reviews/imgteacher1.avif";
import rev2 from "./assets/landing_sbo/block5_reviews/imgteacher2.avif";
import rev3 from "./assets/landing_sbo/block5_reviews/imgteacher3.avif";
import rev4 from "./assets/landing_sbo/block5_reviews/imgteacher4-1.avif";
import rev5 from "./assets/landing_sbo/block5_reviews/imgteacher4.avif";
import rev6 from "./assets/landing_sbo/block5_reviews/imgteacher5.avif";
import rev7 from "./assets/landing_sbo/block5_reviews/imgteacher6.avif";

import ct1_mob from "./assets/landing_sbo/block6_contact_us/card1/3606blockcard1.avif";
import ct1_desk from "./assets/landing_sbo/block6_contact_us/card1/1728144010247686blockcard1.avif";
import ct1_1920 from "./assets/landing_sbo/block6_contact_us/card1/19206blockcard1.avif";
import ct2_mob from "./assets/landing_sbo/block6_contact_us/card2/3606blockcard2.avif";
import ct2_desk from "./assets/landing_sbo/block6_contact_us/card2/1728144010247686blockcard2.avif";
import ct2_1920 from "./assets/landing_sbo/block6_contact_us/card2/19206blockcard2.avif";
import ct3_mob from "./assets/landing_sbo/block6_contact_us/card3/3606blockcard3.avif";
import ct3_desk from "./assets/landing_sbo/block6_contact_us/card3/1728144010247686blockcard3.avif";
import ct3_1920 from "./assets/landing_sbo/block6_contact_us/card3/19206blockcard3.avif";
import ct4_mob from "./assets/landing_sbo/block6_contact_us/card4/3606blockcard4.avif";
import ct4_desk from "./assets/landing_sbo/block6_contact_us/card4/1728144010247686blockcard4.avif";
import ct4_1920 from "./assets/landing_sbo/block6_contact_us/card4/19206blockcard4.avif";

import career360 from "./assets/landing_sbo/hr_block/360hr-block.avif";
import career768 from "./assets/landing_sbo/hr_block/768hr-block.avif";
import career1024 from "./assets/landing_sbo/hr_block/1024hr-block.avif";
import career1440 from "./assets/landing_sbo/hr_block/1440hr-block.avif";
import career1728 from "./assets/landing_sbo/hr_block/1728hr-block.avif";
import career1920 from "./assets/landing_sbo/hr_block/1920hr-block.avif";

import partner1 from "./assets/landing_sbo/logo_partners/stat-card.avif";
import partner2 from "./assets/landing_sbo/logo_partners/stat-card-1.avif";
import partner3 from "./assets/landing_sbo/logo_partners/stat-card-2.avif";
import partner4 from "./assets/landing_sbo/logo_partners/stat-card-3.avif";
import partner5 from "./assets/landing_sbo/logo_partners/stat-card-4.avif";
import partner6 from "./assets/landing_sbo/logo_partners/stat-card-5.avif";
import partner7 from "./assets/landing_sbo/logo_partners/stat-card-6.avif";
import partner8 from "./assets/landing_sbo/logo_partners/stat-card-7.avif";
import partner9 from "./assets/landing_sbo/logo_partners/stat-card-8.avif";
import partner10 from "./assets/landing_sbo/logo_partners/stat-card-9.avif";
import partner11 from "./assets/landing_sbo/logo_partners/stat-card-10.avif";
import partner12 from "./assets/landing_sbo/logo_partners/stat-card-11.avif";

import arrowIcon from "./assets/icons/arrow.svg";
import quoteIcon from "./assets/icons/quote.svg";
import vkIcon from "./assets/icons/vk.svg";
import maxIcon from "./assets/icons/max.svg";
import dzenIcon from "./assets/icons/dzen.svg";
import rutubeIcon from "./assets/icons/rutube.svg";

import s from "./styles.module.scss";

type ImgSource = { media: string; src: StaticImageData };

type RespImageProps = {
  sources: ImgSource[];
  fallback: StaticImageData;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

const RespImage = ({ sources, fallback, alt = "", className, sizes, priority }: RespImageProps) => (
  <picture className={className}>
    {sources.map((item) => (
      <source key={item.media} media={item.media} srcSet={item.src.src} />
    ))}
    <Image src={fallback} alt={alt} fill sizes={sizes ?? "100vw"} priority={priority} />
  </picture>
);

const byWidth = (
  mob: StaticImageData,
  tab768: StaticImageData,
  desk1024: StaticImageData,
  desk1440: StaticImageData,
  desk1728: StaticImageData,
  wide: StaticImageData,
): { sources: ImgSource[]; fallback: StaticImageData } => ({
  sources: [
    { media: "(max-width: 767px)", src: mob },
    { media: "(max-width: 1023px)", src: tab768 },
    { media: "(max-width: 1439px)", src: desk1024 },
    { media: "(max-width: 1599px)", src: desk1440 },
    { media: "(max-width: 1919px)", src: desk1728 },
  ],
  fallback: wide,
});

const solutionImg = (mob: StaticImageData, tab: StaticImageData, desk: StaticImageData) => ({
  sources: [
    { media: "(max-width: 767px)", src: mob },
    { media: "(max-width: 1439px)", src: tab },
  ],
  fallback: desk,
});

const contactImg = (mob: StaticImageData, desk: StaticImageData, wide: StaticImageData) => ({
  sources: [
    { media: "(max-width: 767px)", src: mob },
    { media: "(max-width: 1919px)", src: desk },
  ],
  fallback: wide,
});

const AUDIENCE_IMGS = [
  byWidth(aud1_360, aud1_768, aud1_1024, aud1_1440, aud1_1728, aud1_1920),
  byWidth(aud2_360, aud2_768, aud2_1024, aud2_1440, aud2_1728, aud2_1920),
];

const AP_IMGS = [
  solutionImg(ap1_mob, ap1_tab, ap1_desk),
  solutionImg(ap2_mob, ap2_tab, ap2_desk),
  solutionImg(ap3_mob, ap3_tab, ap3_desk),
];

const EXP_IMGS = [
  solutionImg(exp1_mob, exp1_tab, exp1_desk),
  solutionImg(exp2_mob, exp2_tab, exp2_desk),
  solutionImg(exp3_mob, exp3_tab, exp3_desk),
];

const REVIEW_IMGS = [rev1, rev2, rev3, rev4, rev5, rev6, rev7];

const CONTACT_IMGS = [
  contactImg(ct1_mob, ct1_desk, ct1_1920),
  contactImg(ct2_mob, ct2_desk, ct2_1920),
  contactImg(ct3_mob, ct3_desk, ct3_1920),
  contactImg(ct4_mob, ct4_desk, ct4_1920),
];

const PARTNER_IMGS = [
  partner1,
  partner2,
  partner3,
  partner4,
  partner5,
  partner6,
  partner7,
  partner8,
  partner9,
  partner10,
  partner11,
  partner12,
];

const PARTNER_ROWS: number[][] = [
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9, 10, 11],
];

const SOCIAL_ICONS: Record<(typeof SOCIALS)[number]["key"], string> = {
  vk: vkIcon,
  max: maxIcon,
  dzen: dzenIcon,
  rutube: rutubeIcon,
};

export const Hero = () => (
  <section className={s.hero} id="top">
    <RespImage
      className={s.heroBg}
      sources={[
        { media: "(max-width: 767px)", src: hero360 },
        { media: "(max-width: 1023px)", src: hero768 },
        { media: "(max-width: 1439px)", src: hero1024 },
        { media: "(max-width: 1599px)", src: hero1440 },
        { media: "(max-width: 1919px)", src: hero1728 },
      ]}
      fallback={hero1920}
      priority
    />
    <div className={cn(s.wrap, s.heroWrap)}>
      <h1 className={s.heroTitle}>
        Создаём технологии
        <br /> для педагогов
        <br /> и образовательных
        <br className={s.brNarrow} /> организаций
      </h1>
      <p className={s.heroLead}>
        Помогаем решать ежедневные задачи с помощью цифровых инструментов и искусственного интеллекта
      </p>
      <YmButton
        className={cn(s.btn, s.btnBrand, s.btnHero)}
        href="#solutions"
        goalName={YMGoalNames.CLICK_EXPLORE_MORE}
      >
        Посмотреть решения
      </YmButton>
    </div>
  </section>
);

export const Stats = () => (
  <section className={cn(s.wrap, s.section)}>
    <h2 className={s.secTitle}>СберОбразование в цифрах</h2>
    <div className={s.statsGrid}>
      {STATS.map((item) => (
        <article key={item.label} className={s.statCard}>
          <p className={s.statValue}>{item.value}</p>
          <p className={s.statLabel}>{item.label}</p>
        </article>
      ))}
    </div>
  </section>
);

export const Audience = () => (
  <section className={cn(s.wrap, s.section)}>
    <h2 className={s.secTitle}>Создаём технологии для реальных задач образования</h2>
    <div className={s.audienceGrid}>
      {AUDIENCE.map((item, index) => (
        <article key={item.title} className={s.audienceCard}>
          <RespImage
            className={s.picFill}
            sources={AUDIENCE_IMGS[index].sources}
            fallback={AUDIENCE_IMGS[index].fallback}
          />
          <div className={s.audienceText}>
            <h3 className={s.audienceTitle}>{item.title}</h3>
            <p className={s.audienceDesc}>{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

type SolutionRowData = {
  title: string;
  text: string;
  buttonLabel: string;
  href: string;
  cards: SolutionCardData[];
};

type SolutionImageSet = { sources: ImgSource[]; fallback: StaticImageData };

const SolutionRow = ({
  row,
  images,
  goalName,
}: {
  row: SolutionRowData;
  images: SolutionImageSet[];
  goalName?: YMGoalNamesEnum;
}) => (
  <div className={s.solutionRow}>
    <div className={s.solutionHead}>
      <div className={s.solutionHeadText}>
        <h3 className={s.solutionTitle}>{row.title}</h3>
        <p className={s.solutionDesc}>{row.text}</p>
      </div>
      <YmButton
        className={cn(s.btn, s.btnBrand, s.btnMid)}
        href={row.href}
        goalName={goalName}
        target={row.href.startsWith("http") ? "_blank" : undefined}
        rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {row.buttonLabel}
      </YmButton>
    </div>
    <div className={s.cardStrip}>
      {row.cards.map((card, index) => (
        <article key={card.title} className={s.solutionCard}>
          <RespImage className={s.picFill} sources={images[index].sources} fallback={images[index].fallback} />
          <div className={s.solutionCardContent}>
            <h4 className={s.solutionCardTitle}>{card.title}</h4>
            {"bullets" in card ? (
              <ul className={s.solutionBullets}>
                {card.bullets.map((bullet) => (
                  <li key={bullet} className={s.solutionBullet}>
                    <Image className={s.bulletArrow} src={arrowIcon} alt="" width={16} height={16} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={s.solutionCardText}>{card.text}</p>
            )}
          </div>
        </article>
      ))}
    </div>
  </div>
);

export const Solutions = () => (
  <section className={cn(s.solutions, s.section)} id="solutions">
    <div className={s.wrap}>
      <h2 className={s.secTitle}>Наши решения</h2>
      <div className={s.solutionsRows}>
        <SolutionRow row={ASSISTANT_ROW} images={AP_IMGS} goalName={YMGoalNames.CLICK_ASIST_FORM} />
        <SolutionRow row={EXPERIMENT_ROW} images={EXP_IMGS} />
      </div>
    </div>
  </section>
);

export const Reviews = () => (
  <section className={cn(s.wrap, s.section)}>
    <h2 className={s.secTitleLg}>Что говорят педагоги</h2>
    <div className={cn(s.cardStrip, s.reviewsStrip)}>
      {REVIEWS.map((review, index) => (
        <article key={review.name} className={s.reviewCard}>
          <div className={s.reviewTop}>
            <span className={s.reviewAvatar}>
              <Image src={REVIEW_IMGS[index]} alt="" fill sizes="140px" />
            </span>
            <div className={s.reviewPerson}>
              <h3 className={s.reviewName}>{review.name}</h3>
              <p className={s.reviewPost}>{review.post}</p>
            </div>
          </div>
          <div className={s.reviewQuoteBlock}>
            <Image className={s.quoteIcon} src={quoteIcon} alt="" width={35} height={25} />
            <p className={s.reviewQuote}>{review.quote}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export const Contacts = () => (
  <section className={cn(s.wrap, s.section)} id="contacts">
    <h2 className={s.secTitle}>Связаться с нами</h2>
    <div className={s.cardStrip}>
      {CONTACTS.map((contact, index) => (
        <article key={contact.title} className={s.contactCard}>
          <RespImage className={s.picFill} sources={CONTACT_IMGS[index].sources} fallback={CONTACT_IMGS[index].fallback} />
          <div className={s.contactContent}>
            <div className={s.contactText}>
              <h3 className={s.contactTitle}>{contact.title}</h3>
              <p className={s.contactDesc}>{contact.text}</p>
            </div>
            <YmButton
              className={cn(s.btn, s.btnCard, s.btnWhite)}
              href={contact.href}
              goalName={index === 0 ? YMGoalNames.CLICK_ASIST_FORM : YMGoalNames.CLICK_CONTACT_US}
            >
              {contact.buttonLabel}
            </YmButton>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export const Socials = () => (
  <section className={cn(s.wrap, s.section)}>
    <h2 className={cn(s.secTitleLg, s.socialTitleBlock)}>Продолжаем разговор в соцсетях</h2>
    <p className={s.socialSubtitle}>
      Делимся идеями, педагогическим опытом,
      <br className={s.brTablet} /> исследованиями, новыми инструментами и просто дружим
    </p>
    <div className={s.socialsGrid}>
      {SOCIALS.map((item) => (
        <article key={item.key} className={s.socialCard}>
          <div className={s.socialCardTop}>
            <Image className={s.socialIcon} src={SOCIAL_ICONS[item.key]} alt="" width={40} height={40} />
            <div className={s.socialCardText}>
              <h3 className={s.socialTitle}>{item.title}</h3>
              <p className={s.socialDesc}>{item.text}</p>
            </div>
          </div>
          <a
            className={cn(s.btn, s.btnCard, s.btnOutline)}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            Перейти
          </a>
        </article>
      ))}
    </div>
  </section>
);

export const Career = () => (
  <section className={cn(s.wrap, s.section)} id="career">
    <div className={s.careerCard}>
      <RespImage
        className={s.picFill}
        sources={[
          { media: "(max-width: 767px)", src: career360 },
          { media: "(max-width: 1023px)", src: career768 },
          { media: "(max-width: 1439px)", src: career1024 },
          { media: "(max-width: 1599px)", src: career1440 },
          { media: "(max-width: 1919px)", src: career1728 },
        ]}
        fallback={career1920}
      />
      <div className={s.careerContent}>
        <h2 className={s.careerTitle}>{CAREER.title}</h2>
        <p className={s.careerText}>{CAREER.text}</p>
        <a
          className={cn(s.btn, s.btnCareer)}
          href={CAREER.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {CAREER.buttonLabel}
        </a>
      </div>
    </div>
  </section>
);

export const Partners = () => (
  <section className={cn(s.wrap, s.section)}>
    <h2 className={s.secTitle}>Наши партнёры</h2>
    <div className={s.partnersList}>
      {PARTNER_ROWS.map((row) => (
        <div key={PARTNER_NAMES[row[0]]} className={s.partnerRow}>
          {row.map((index) => (
            <span key={PARTNER_NAMES[index]} className={s.partnerItem}>
              <Image
                className={s.partnerLogo}
                src={PARTNER_IMGS[index]}
                alt={PARTNER_NAMES[index]}
                width={PARTNER_IMGS[index].width}
                height={PARTNER_IMGS[index].height}
              />
            </span>
          ))}
        </div>
      ))}
    </div>
  </section>
);
