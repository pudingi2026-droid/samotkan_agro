import React, { useState, useEffect } from 'react';
import { motion, MotionConfig } from 'motion/react';
import {
  ArrowRight,
  Award,
  Banknote,
  Microscope,
  Clock,
  MapPin,
  Phone,
  Mail,
  Trophy,
} from 'lucide-react';
import {
  IMAGES,
  Lang,
  TRANSLATIONS,
} from './data/translations';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';

const ADVANTAGE_ICONS = [Award, Banknote, Microscope, Clock];

export default function App() {
  const [lang, setLang] = useState<Lang>('ua');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'ua' ? 'uk' : 'ru';
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#212529]">
        <Header
          lang={lang}
          onLangChange={setLang}
          t={t}
        />

        <main className="flex-1">
          {/* 1. HERO SECTION */}
          <section className="relative overflow-hidden bg-[#122E22] text-white">
            <div className="absolute inset-0">
              <ResilientImage
                src={IMAGES.hero}
                alt={t.hero.imageAlt}
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0E241A]/95 via-[#1B4332]/80 to-[#1B4332]/40"
                aria-hidden="true"
              />
            </div>

            <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold tracking-wide text-[#E9C46A] mb-4">
                  {t.hero.regionKicker}
                </p>

                <h1 className="text-[clamp(2rem,3.8vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-white mb-6">
                  {t.hero.headline}
                </h1>

                <p className="text-base sm:text-xl text-[#E9ECEF] leading-relaxed max-w-2xl mb-9">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <a
                    href="#contacts"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-[#122E22] bg-[#E9C46A] hover:bg-[#D4A373] rounded-lg transition-colors duration-150 shadow-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C46A]"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#directions"
                    className="inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-white border border-white/60 hover:bg-white/10 hover:border-white rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 2. DIRECTIONS SECTION ("Напрямки діяльності") */}
          <section id="directions" className="py-16 sm:py-24 bg-[#F8F9FA]">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mb-12"
              >
                <p className="text-sm font-semibold text-[#1B4332] mb-2">
                  {t.directions.kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332] mb-4">
                  {t.directions.title}
                </h2>
                <p className="text-base sm:text-lg text-[#495057] leading-relaxed">
                  {t.directions.subtitle}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {t.directions.items.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="group flex flex-col bg-white border border-[#DEE2E6] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="relative aspect-4/3 w-full overflow-hidden bg-[#E9ECEF]">
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-[#6C757D] mb-2.5">
                          <span className="font-mono tabular-nums text-sm font-semibold text-[#D4A373]">
                            {item.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.cropsOrScope}</span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-[#1B4332] tracking-tight mb-3">
                          {item.title}
                        </h3>

                        <p className="text-base text-[#495057] leading-relaxed mb-6">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#E9ECEF]">
                        <a
                          href="#contacts"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332] hover:text-[#122E22] transition-colors group/btn"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight
                            className="w-4 h-4 text-[#D4A373] transition-transform duration-150 group-hover/btn:translate-x-1"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* 3. ADVANTAGES SECTION ("Чому нам довіряють") */}
          <section
            id="advantages"
            className="py-16 sm:py-24 bg-white border-y border-[#E9ECEF]"
          >
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mb-12"
              >
                <p className="text-sm font-semibold text-[#1B4332] mb-2">
                  {t.advantages.kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332] mb-4">
                  {t.advantages.title}
                </h2>
                <p className="text-base sm:text-lg text-[#495057] leading-relaxed">
                  {t.advantages.subtitle}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {t.advantages.items.map((adv, idx) => {
                  const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length];
                  return (
                    <motion.div
                      key={adv.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#F8F9FA] border border-[#DEE2E6]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-5">
                          <div className="w-12 h-12 rounded-xl bg-[#1B4332] text-[#E9C46A] flex items-center justify-center shrink-0">
                            <Icon className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
                          </div>
                          <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#1B4332]">
                            {adv.metric}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-[#212529] mb-2">
                          {adv.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#495057] leading-relaxed">
                          {adv.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. PROCESS SECTION ("Як ми працюємо") */}
          <section id="process" className="py-16 sm:py-24 bg-[#1B4332] text-white">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mb-12"
              >
                <p className="text-sm font-semibold text-[#E9C46A] mb-2">
                  {t.process.kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                  {t.process.title}
                </h2>
                <p className="text-base sm:text-lg text-[#D8E2DC] leading-relaxed">
                  {t.process.subtitle}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {t.process.steps.map((step, idx) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="p-6 sm:p-7 rounded-2xl bg-white/[0.05] border border-white/15 flex flex-col"
                  >
                    <span className="font-mono tabular-nums text-3xl font-bold text-[#E9C46A] mb-4">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#D8E2DC] leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. ABOUT SECTION ("Про компанію") */}
          <section id="about" className="py-16 sm:py-24 bg-[#F8F9FA]">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="lg:col-span-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1B4332] mb-2">
                      {t.about.kicker}
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332] mb-6">
                      {t.about.title}
                    </h2>

                    <div className="space-y-4 text-base text-[#343A40] leading-relaxed mb-6">
                      {t.about.paragraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    <div className="p-5 rounded-xl bg-white border border-[#DEE2E6] mb-6 flex items-start gap-4">
                      <div className="w-11 h-11 rounded-lg bg-[#1B4332] text-[#E9C46A] flex items-center justify-center shrink-0">
                        <Trophy className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#1B4332] mb-1">
                          {t.about.socialTitle}
                        </h3>
                        <p className="text-sm text-[#495057] leading-relaxed">
                          {t.about.socialDescription}
                        </p>
                      </div>
                    </div>

                    <dl className="border-t border-[#DEE2E6] divide-y divide-[#DEE2E6] mb-8">
                      {t.about.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                        >
                          <dt className="text-sm font-medium text-[#6C757D]">
                            {item.label}
                          </dt>
                          <dd className="text-sm sm:text-base font-semibold text-[#1B4332]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div>
                    <a
                      href="#contacts"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] rounded-lg transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>{t.about.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 text-[#E9C46A]" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="lg:col-span-6"
                >
                  <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#DEE2E6] shadow-sm bg-[#E9ECEF]">
                    <ResilientImage
                      src={IMAGES.about}
                      alt={t.about.imageAlt}
                      fallbackTitle={t.brand.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 6. CONTACTS SECTION (Direct Contacts Only) */}
          <section
            id="contacts"
            className="py-16 sm:py-24 bg-white border-t border-[#E9ECEF]"
          >
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-semibold text-[#1B4332] mb-2">
                  {t.contactSection.kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332] mb-4">
                  {t.contactSection.title}
                </h2>
                <p className="text-base sm:text-lg text-[#495057] leading-relaxed">
                  {t.contactSection.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-[#F8F9FA] border border-[#DEE2E6] flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1B4332]/8 text-[#1B4332] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6C757D] mb-1">
                      {t.contactSection.cityLabel}
                    </p>
                    <p className="text-base font-semibold text-[#212529]">
                      {t.contactSection.cityValue}
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#F8F9FA] border border-[#DEE2E6] flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1B4332]/8 text-[#1B4332] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6C757D] mb-1">
                      {t.contactSection.phoneLabel}
                    </p>
                    <a
                      href={t.header.phoneHref}
                      className="text-base font-semibold font-mono tabular-nums text-[#1B4332] hover:underline"
                    >
                      {t.header.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#F8F9FA] border border-[#DEE2E6] flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1B4332]/8 text-[#1B4332] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6C757D] mb-1">
                      {t.contactSection.emailLabel}
                    </p>
                    <a
                      href={`mailto:${t.contactSection.emailValue}`}
                      className="text-base font-semibold text-[#1B4332] hover:underline break-all"
                    >
                      {t.contactSection.emailValue}
                    </a>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#F8F9FA] border border-[#DEE2E6] flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1B4332]/8 text-[#1B4332] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6C757D] mb-1">
                      {t.contactSection.scheduleLabel}
                    </p>
                    <p className="text-base font-semibold text-[#212529]">
                      {t.contactSection.scheduleValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* QUIET FOOTER */}
        <footer className="bg-[#122E22] text-[#D8E2DC] border-t border-white/10">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
              <div className="flex items-center gap-4">
                <a
                  href="#top"
                  className="bg-white rounded-xl px-3 py-1.5 shadow-xs shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C46A]"
                >
                  <img
                    src="/assets/aistudio/image_2754441c.png"
                    alt={t.brand.name}
                    className="h-12 w-auto object-contain"
                  />
                </a>
                <div>
                  <span className="block text-base font-bold text-white">
                    {t.brand.name}
                  </span>
                  <span className="block text-xs text-[#A3B8AE]">
                    {t.footer.regionNote}
                  </span>
                </div>
              </div>

              <nav
                aria-label="Footer"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D8E2DC]"
              >
                <a href="#about" className="hover:text-[#E9C46A] transition-colors whitespace-nowrap">
                  {t.nav.about}
                </a>
                <a href="#directions" className="hover:text-[#E9C46A] transition-colors whitespace-nowrap">
                  {t.nav.directions}
                </a>
                <a href="#advantages" className="hover:text-[#E9C46A] transition-colors whitespace-nowrap">
                  {t.nav.advantages}
                </a>
                <a href="#process" className="hover:text-[#E9C46A] transition-colors whitespace-nowrap">
                  {t.nav.process}
                </a>
                <a href="#contacts" className="hover:text-[#E9C46A] transition-colors whitespace-nowrap">
                  {t.nav.contacts}
                </a>
              </nav>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A3B8AE]">
              <p>{t.footer.copyright}</p>
              <a
                href={t.header.phoneHref}
                className="font-mono tabular-nums text-[#E9C46A] hover:underline"
              >
                {t.header.phoneDisplay}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
