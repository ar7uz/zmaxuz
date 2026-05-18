// =============================================================
// horeca.jsx — HoReCaPage
// =============================================================

function HorecaHero() {
  return (
    <section className="relative h-[78vh] min-h-[620px] overflow-hidden bg-bg-dark" data-screen-label="03 HoReCa · Hero">
      <div className="absolute inset-0">
        <img src="images/hero-chef-rib.jpg" alt="" className="w-full h-full object-cover opacity-55" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 h-full flex flex-col justify-end pb-16 pt-28">
        <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'HoReCa' }]} />
        <div className="flex flex-wrap items-center gap-3 mt-8">
          <HalalPill />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-primary/40">B2B · DISTRIBUTION</span>
        </div>
        <h1 className="font-serif text-5xl lg:text-8xl text-text-primary mt-8 leading-[0.95] max-w-4xl">
          Премиум для тех,<br/>кто <em className="italic-accent text-accent-gold">кормит других.</em>
        </h1>
        <p className="text-text-dim text-base lg:text-lg mt-8 max-w-xl leading-relaxed">
          Регулярные графики, индивидуальные спецификации и фиксированные цены — для шефов,
          закупщиков и управляющих, у которых нет права на ошибку.
        </p>
      </div>
    </section>
  );
}

function ClientTypes() {
  const clients = [
    { icon: 'Utensils',   title: 'Рестораны',  vol: 'от 5 кг',  desc: 'От стейк-хауса до семейного. Регулярные графики, индивидуальные спецификации, замена партий за 24 часа.' },
    { icon: 'BedDouble',  title: 'Отели',      vol: 'от 50 кг', desc: 'Завтраки, банкеты, конференции. Стабильное качество в больших объёмах. Резерв под событие.' },
    { icon: 'Sparkles',   title: 'Кейтеринг',  vol: 'от 100 кг', desc: 'Свадьбы, корпоративы, мероприятия. Гибкая логистика под срок, фасовка под заявку.' },
    { icon: 'Factory',    title: 'Переработка',vol: 'от 1 т',   desc: 'Колбасные цеха, готовая еда, ритейл. Стабильные поставки тоннами, договорная сетка цен.' },
  ];
  return (
    <section className="bg-bg-dark py-28 lg:py-36 border-t border-border-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div className="max-w-3xl mb-16" {...fadeUp}>
          <Eyebrow>01 / Аудитория</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-primary leading-[1.05] mt-5">
            Четыре типа <em className="italic-accent">партнёров.</em>
          </h2>
          <p className="text-text-dim text-base lg:text-lg mt-8 leading-relaxed">
            У каждого формата — свой минимальный объём, периодичность и нюансы договора.
            Менеджер подбирает условия под профиль вашего заведения.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {clients.map((c, i) => (
            <motion.article
              key={c.title}
              {...fadeUpStagger(i)}
              className="border border-border-dark rounded-2xl p-8 lg:p-10 bg-text-primary/[0.015] hover:bg-text-primary/[0.04] transition-colors lift"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-accent-gold/10 text-accent-gold flex items-center justify-center flex-shrink-0">
                  <Icon name={c.icon} size={22} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-mono text-[11px] text-accent-gold tracking-[0.25em]">МИН. {c.vol.toUpperCase()}</div>
                    <div className="font-mono text-[10px] text-text-primary/30">0{i+1}</div>
                  </div>
                  <h3 className="font-serif text-2xl text-text-primary mb-3">{c.title}</h3>
                  <p className="text-text-dim text-[14px] leading-relaxed">{c.desc}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnershipProcess() {
  return (
    <section className="bg-bg-dark py-28 lg:py-36 border-t border-border-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] hero-bg opacity-15 rounded-full blur-3xl pointer-events-none" aria-hidden />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <motion.div className="max-w-3xl mb-20" {...fadeUp}>
          <Eyebrow>02 / Процесс</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-primary leading-[1.05] mt-5">
            От заявки —<br/>
            <em className="italic-accent">до стабильного графика.</em>
          </h2>
        </motion.div>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative">
          <div className="absolute left-0 right-0 top-7 h-px bg-border-dark" />
          {PROCESS_STEPS.map((s, i) => (
            <motion.div key={s.n} {...fadeUpStagger(i)} className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-full border border-accent-gold/40 bg-bg-dark text-accent-gold flex items-center justify-center font-mono text-[14px] tracking-[0.1em]">
                  {s.n}
                </div>
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="flex-1 h-px bg-gradient-to-r from-accent-gold/40 to-transparent" />
                )}
              </div>
              <h3 className="font-serif text-xl text-text-primary mb-3">{s.title}</h3>
              <p className="text-[13px] text-text-dim leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden space-y-8 relative">
          <div className="absolute left-7 top-7 bottom-7 w-px bg-border-dark" />
          {PROCESS_STEPS.map((s, i) => (
            <motion.div key={s.n} {...fadeUpStagger(i)} className="flex gap-6 relative">
              <div className="w-14 h-14 rounded-full border border-accent-gold/40 bg-bg-dark text-accent-gold flex items-center justify-center font-mono text-[13px] flex-shrink-0 z-10">
                {s.n}
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-serif text-xl text-text-primary mb-2">{s.title}</h3>
                <p className="text-[13px] text-text-dim leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnershipIncludes() {
  const items = [
    'Персональный менеджер 24/7',
    'Фиксированная сетка цен на месяц',
    'Регулярный график поставок',
    'Замена партии при браке за 24 часа',
    'Резервирование объёмов под событие',
    'Образцы для тестирования',
    'Адаптация спецификаций под меню',
    'Полный пакет документов',
    'Telegram-канал с новостями партии',
  ];
  return (
    <section className="bg-bg-paper py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div className="text-center max-w-3xl mx-auto mb-16" {...fadeUp}>
          <Eyebrow color="text-accent-rust">03 / Партнёрство</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-onPaper leading-[1.05] mt-5">
            Что включено <em className="italic-accent">в партнёрство.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 max-w-5xl mx-auto">
          {items.map((item, i) => (
            <motion.div
              key={item}
              {...fadeUpStagger(i)}
              className="flex items-start gap-4 pb-5 border-b border-border-paper"
            >
              <div className="w-8 h-8 rounded-full bg-accent-halal/15 flex items-center justify-center flex-shrink-0">
                <Icon name="Check" size={14} className="text-accent-halal" />
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.25em] text-text-onPaper/40 mb-1.5">0{(i+1).toString().padStart(2,'0').slice(-2)}</div>
                <span className="text-text-onPaper text-[15px] leading-snug">{item}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-bg-dark py-28 lg:py-36 border-t border-border-dark">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <motion.div className="mb-14" {...fadeUp}>
          <Eyebrow>04 / Вопросы</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-primary leading-[1.05] mt-5">
            Часто <em className="italic-accent">спрашивают.</em>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                {...fadeUpStagger(i)}
                className={"border border-border-dark rounded-2xl overflow-hidden transition-colors " + (isOpen ? "bg-text-primary/[0.03]" : "hover:bg-text-primary/[0.015]")}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-6 text-left p-6 lg:p-7"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-[11px] tracking-[0.25em] text-accent-gold flex-shrink-0">
                      0{i+1}
                    </span>
                    <span className="font-serif text-lg lg:text-xl text-text-primary">{f.q}</span>
                  </span>
                  <span className={"flex-shrink-0 transition-transform duration-300 " + (isOpen ? "rotate-45" : "")}>
                    <Icon name="Plus" size={18} className="text-text-primary/60" />
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-500 ease-out"
                  style={{ maxHeight: isOpen ? '300px' : '0px', opacity: isOpen ? 1 : 0 }}
                >
                  <div className="px-6 lg:px-7 pb-7 pl-[4.5rem] text-text-dim text-[14px] leading-relaxed">
                    {f.a}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center text-text-dim text-sm">
          Не нашли ответ? <Link to="/contacts" className="text-text-primary border-b border-text-primary/40 hover:border-accent-gold pb-px transition-colors">Напишите менеджеру</Link>
        </div>
      </div>
    </section>
  );
}

function HorecaPage() {
  return (
    <main className="page-enter page-enter-active">
      <HorecaHero />
      <ClientTypes />
      <PartnershipProcess />
      <PartnershipIncludes />
      <FaqAccordion />
      <FinalCtaSection />
    </main>
  );
}

Object.assign(window, { HorecaPage });
