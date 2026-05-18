// =============================================================
// about.jsx — AboutPage
// =============================================================

function AboutHero() {
  return (
    <section className="relative h-[68vh] min-h-[540px] overflow-hidden bg-bg-dark" data-screen-label="04 About · Hero">
      <div className="absolute inset-0">
        <img src="images/facility-wide.jpg" alt="" className="w-full h-full object-cover opacity-45" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/40 via-transparent to-bg-dark" />

      {/* Stamped seal — gives the logo presence on this hero */}
      <div className="hidden md:block absolute top-28 right-8 lg:right-14 z-10 seal-float pointer-events-none">
        <img src="images/logo-zmax.jpg" alt="" className="w-28 lg:w-36 h-28 lg:h-36 object-cover logo-seal opacity-95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 h-full flex flex-col justify-end pb-16 pt-28">
        <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'О компании' }]} />
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent-gold mt-8 mb-4">
          — EST. 2025
        </div>
        <h1 className="font-serif text-5xl lg:text-8xl text-text-primary leading-[0.95] max-w-4xl">
          Профессионалы <em className="italic-accent text-accent-gold">мясного дела.</em>
        </h1>
      </div>
    </section>
  );
}

function CompanyStory() {
  return (
    <section className="bg-bg-dark py-28 lg:py-36 border-t border-border-dark" data-screen-label="04 About · Story">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        <motion.div className="lg:col-span-2" {...fadeUp}>
          <Eyebrow>— НАША ИСТОРИЯ</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-5xl text-text-primary leading-[1.1] mt-5 mb-10">
            От импорта —<br/>
            <em className="italic-accent text-accent-gold">к стандарту индустрии.</em>
          </h2>
          <div className="space-y-6 text-text-dim text-base lg:text-[17px] leading-relaxed max-w-xl">
            <p>
              ZMAX MEAT начался с простой задачи: дать ресторанам Ташкента доступ к мясу
              того же качества, что подают в Дубае, Стамбуле и Куала-Лумпуре.
              Без компромиссов на халяль, без объяснений «извините, не привезли»,
              без чужих стандартов классификации.
            </p>
            <p>
              Сегодня мы работаем с производителями Бразилии, Индии и местными фермами
              Ферганской и Сурхандарьинской долин. Доставляем в холодовой цепи −20°C,
              говорим с шеф-поварами на языке закупщика: коды IMS, спецификации, графики.
            </p>
            <p>
              Каждая поставка — с полным пакетом документов. Каждый отруб — с международным
              кодом. Каждая партия — с фото-протоколом в Telegram-канале партнёра.
              Это и есть наш стандарт.
            </p>
          </div>
        </motion.div>

        <motion.div className="space-y-8 lg:pt-16" {...fadeUp}>
          {[
            { v: '200+', l: 'Партнёров в HoReCa' },
            { v: '15',   l: 'Колл-центр · сотрудников' },
            { v: '5',    l: 'Авто · доставка по Ташкенту' },
            { v: '100%', l: 'Halal-сертификация' },
          ].map((s, i) => (
            <motion.div key={s.l} {...fadeUpStagger(i)} className="border-l-2 border-accent-gold/50 pl-6">
              <div className="font-mono text-5xl text-accent-gold mb-2 leading-none">{s.v}</div>
              <div className="text-[11px] uppercase tracking-[0.25em] text-text-primary/60">{s.l}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Bento grid — 4 real facility shots with overlay captions
function FacilitySection() {
  return (
    <section className="marble-bg py-28 lg:py-36" data-screen-label="04 About · Facility">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div className="text-center mb-16 max-w-3xl mx-auto" {...fadeUp}>
          <Eyebrow color="text-accent-rust">— ИНФРАСТРУКТУРА</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-onPaper leading-[1.05] mt-5">
            Холодовая цепь <em className="italic-accent">от завода до плиты.</em>
          </h2>
          <p className="text-text-onPaperDim text-base lg:text-lg mt-8 max-w-2xl mx-auto leading-relaxed">
            Собственный цех разделки, холодильные камеры на 200 тонн, парк рефрижераторов
            с GPS-трекингом. Имам-инспектор на приёмке каждой партии импорта.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <motion.div
            {...fadeUp}
            className="md:col-span-2 aspect-[21/9] rounded-2xl overflow-hidden product-card-image relative group"
          >
            <img
              src="images/facility-wide.jpg"
              alt="Wide shot производственного цеха"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-[1200ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/95 via-bg-dark/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-gold mb-2">
                — ПРОИЗВОДСТВО
              </div>
              <h3 className="font-serif text-2xl lg:text-3xl text-text-primary">
                Цех разделки на 200 м²
              </h3>
            </div>
            <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.3em] text-text-primary/60 bg-bg-dark/50 backdrop-blur-sm px-3 py-1.5 rounded">
              16 человек · 2 смены
            </div>
          </motion.div>

          <motion.div
            {...fadeUpStagger(1)}
            className="aspect-[4/3] rounded-2xl overflow-hidden product-card-image relative group"
          >
            <img
              src="images/facility-cold-room.jpg"
              alt="Холодильная камера −20°C"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-[1200ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/95 via-bg-dark/15 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-gold mb-1.5">
                — ХОЛОДОВАЯ ЦЕПЬ
              </div>
              <h3 className="font-serif text-xl lg:text-2xl text-text-primary">
                Камеры −20°C, 200 тонн
              </h3>
            </div>
          </motion.div>

          <motion.div
            {...fadeUpStagger(2)}
            className="aspect-[4/3] rounded-2xl overflow-hidden product-card-image relative group"
          >
            <img
              src="images/facility-butchering.jpg"
              alt="Разделка туши"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-[1200ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/95 via-bg-dark/15 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-gold mb-1.5">
                — РАЗДЕЛКА
              </div>
              <h3 className="font-serif text-xl lg:text-2xl text-text-primary">
                Ручная работа мастеров
              </h3>
            </div>
          </motion.div>

          <motion.div
            {...fadeUpStagger(3)}
            className="md:col-span-2 aspect-[21/9] rounded-2xl overflow-hidden product-card-image relative group"
          >
            <img
              src="images/facility-team.jpg"
              alt="Команда мясников"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-[1200ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/95 via-bg-dark/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-gold mb-2">
                — КОМАНДА
              </div>
              <h3 className="font-serif text-2xl lg:text-3xl text-text-primary">
                Профессиональные мясники
              </h3>
            </div>
          </motion.div>
        </div>

        {/* 3 feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: 'Headphones',  value: '15 чел.', title: 'Колл-центр',          desc: 'Менеджеры на линии в рабочее время — заявка обрабатывается за 30 минут.' },
            { icon: 'Truck',       value: '5 авто',  title: 'Доставка по Ташкенту', desc: 'Собственный парк рефрижераторов с GPS-трекингом и температурным логом.' },
            { icon: 'ShieldCheck', value: '100%',    title: 'Halal-контроль',      desc: 'Имам-инспектор на приёмке каждой партии импорта.' },
          ].map((item, i) => (
            <motion.div key={item.title} {...fadeUpStagger(i)} className="bg-bg-dark text-text-primary rounded-2xl p-8">
              <div className="w-11 h-11 rounded-full bg-accent-gold/10 text-accent-gold flex items-center justify-center mb-6">
                <Icon name={item.icon} size={18} />
              </div>
              <div className="font-mono text-3xl text-accent-gold mb-2">{item.value}</div>
              <h3 className="font-serif text-xl mb-3">{item.title}</h3>
              <p className="text-text-dim text-[13px] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnersSection() {
  return (
    <section className="bg-bg-dark py-28 lg:py-36 border-t border-border-dark" data-screen-label="04 About · Partners">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div className="text-center mb-16" {...fadeUp}>
          <Eyebrow>— ЗАВОДЫ-ПАРТНЁРЫ</Eyebrow>
          <h2 className="font-serif text-3xl lg:text-5xl text-text-primary mt-5 max-w-2xl mx-auto leading-[1.1]">
            Работаем с <em className="italic-accent text-accent-gold">лидерами индустрии.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {PARTNERS.map((p, i) => (
            <motion.div
              key={p.name}
              {...fadeUpStagger(i)}
              className="text-center py-7 px-4 border border-border-dark rounded-2xl hover:bg-text-primary/[0.03] hover:border-accent-gold/30 transition-colors"
            >
              <div className="font-serif text-2xl lg:text-3xl text-text-primary tracking-[0.15em] mb-2">
                {p.name}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-primary/40">
                {p.country}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-text-dim text-sm mt-12 max-w-2xl mx-auto">
          Все заводы-партнёры имеют международную halal-сертификацию JAKIM, ESMA, MUI, SFDA.
          Локальный импорт из Узбекистана — фермы Ферганской и Сурхандарьинской долин.
        </p>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <main className="page-enter page-enter-active">
      <AboutHero />
      <CompanyStory />
      <FacilitySection />
      <PartnersSection />
      <FinalCtaSection />
    </main>
  );
}

Object.assign(window, { AboutPage });
