// =============================================================
// home.jsx — HomePage
// =============================================================

// ---------- Tier badges (Wagyu gold / Premium navy) ----------
function TierBadge({ tier }) {
  if (tier === 'wagyu') {
    return (
      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent-gold text-bg-dark text-[10px] uppercase tracking-[0.2em] font-medium z-10">
        Wagyu
      </span>
    );
  }
  if (tier === 'premium') {
    return (
      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent-navy text-text-primary text-[10px] uppercase tracking-[0.2em] font-medium z-10">
        Premium
      </span>
    );
  }
  return null;
}

// ============================================================
// 1. HERO
// ============================================================
function HeroSection() {
  return (
    <section className="relative h-screen min-h-[760px] overflow-hidden bg-bg-dark" data-screen-label="01 Home · Hero">
      <div className="absolute inset-0">
        <img
          src="images/hero-chef-rib.jpg"
          alt=""
          className="w-full h-full object-cover opacity-70"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/95 via-bg-dark/55 to-bg-dark/15 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-56 bg-gradient-to-t from-bg-dark via-bg-dark/60 to-transparent pointer-events-none" />

      {/* corner index markers, cinema feel */}
      <div className="absolute top-24 right-6 lg:right-10 z-10 font-mono text-[10px] uppercase tracking-[0.3em] text-text-primary/40 text-right leading-relaxed">
        <div>FRAME · 001</div>
        <div className="text-accent-gold/70">— ZMAX MEAT</div>
      </div>
      <div className="absolute bottom-8 right-6 lg:right-10 z-10 font-mono text-[10px] uppercase tracking-[0.3em] text-text-primary/40 text-right">
        TASHKENT · UZ<br/>
        41.31°N 69.24°E
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 h-full flex flex-col justify-center pt-20">
        <motion.div
          className="flex flex-wrap items-center gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16,1,0.3,1] }}
        >
          <HalalPill />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-primary/50">
            Дистрибуция · Ташкент · EST. 2025
          </span>
        </motion.div>

        <h1 className="font-serif text-[clamp(3.5rem,11vw,11rem)] text-text-primary font-medium leading-[0.92] tracking-tight max-w-5xl">
          <motion.span className="block"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16,1,0.3,1] }}>
            Стандарт
          </motion.span>
          <motion.span className="block"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16,1,0.3,1] }}>
            поставки
          </motion.span>
          <motion.em className="block italic-accent text-accent-gold"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.16,1,0.3,1] }}>
            ресторанам.
          </motion.em>
        </h1>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-6 mt-12 lg:mt-16 max-w-3xl"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
        >
          {[
            { eyebrow: 'Отрубов',        value: '22 кода' },
            { eyebrow: 'Классификация',  value: 'IMS · Intl' },
            { eyebrow: 'Сертификация',   value: 'Halal · 100%' },
            { eyebrow: 'Импорт',         value: 'UZ · IN · BR' },
          ].map(p => (
            <div key={p.eyebrow}>
              <div className="text-[10px] uppercase tracking-[0.25em] text-text-primary/45 mb-2">{p.eyebrow}</div>
              <div className="font-mono text-text-primary text-[15px]">{p.value}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-3 mt-10"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
        >
          <Link to="/catalog" className="inline-flex items-center gap-2 bg-text-primary text-bg-dark px-7 py-3.5 rounded-full hover:scale-[1.02] transition-transform text-sm uppercase tracking-[0.15em]">
            Каталог отрубов <Icon name="ArrowRight" size={16} />
          </Link>
          <Link to="/horeca" className="inline-flex items-center gap-2 border border-border-dark bg-text-primary/[0.04] backdrop-blur-sm text-text-primary px-7 py-3.5 rounded-full hover:bg-text-primary/10 transition-colors text-sm uppercase tracking-[0.15em]">
            Для HoReCa
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-primary/40 text-[10px] uppercase tracking-[0.3em] flex flex-col items-center gap-2 z-10">
        <span>Скролл</span>
        <div className="w-px h-10 bg-gradient-to-b from-text-primary/40 to-transparent" />
      </div>
    </section>
  );
}

// ============================================================
// 2. APPROACH (dark, 4 stat cards)
// ============================================================
function ApproachSection() {
  const cards = [
    { iconName: 'Tag',      value: '22 кода', title: 'Точность',  desc: 'Маркировка по международной системе кодов отрубов IMS — без объяснений и пересортицы.' },
    { iconName: 'FileText', value: '100%',    title: 'Документы', desc: 'Halal-сертификат и ветеринарные документы на каждую партию. Без исключений.' },
    { iconName: 'Truck',    value: '24/7',    title: 'Логистика', desc: 'Доставка по Ташкенту и регионам в холодовой цепи −20°C и 0…+4°C.' },
    { iconName: 'Package',  value: 'от 5 кг', title: 'Объёмы',    desc: 'От 5 кг для ресторанов до тонн для переработки. Гибкий минимум на старте.' },
  ];
  return (
    <section className="bg-bg-dark py-28 lg:py-36 border-t border-border-dark" data-screen-label="01 Home · Approach">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <motion.div className="max-w-3xl mb-20" {...fadeUp}>
          <Eyebrow>01 / Подход</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-primary leading-[1.05] mt-5">
            Профессиональная разделка<br/>
            <em className="italic-accent">по международным кодам.</em>
          </h2>
          <p className="text-text-dim text-base lg:text-lg mt-8 max-w-xl leading-relaxed">
            Каждый отруб маркирован по системе, принятой на мировых перерабатывающих заводах.
            Шефы и закупщики получают именно ту часть, которая нужна для блюда — без объяснений,
            пересортицы и «возьмите что есть».
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c, i) => (
            <motion.article
              key={c.title}
              {...fadeUpStagger(i)}
              className="relative border border-border-dark rounded-2xl p-7 bg-text-primary/[0.015] hover:bg-text-primary/[0.04] transition-colors lift"
            >
              <div className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.25em] text-text-primary/25">0{i+1}</div>
              <div className="w-11 h-11 rounded-full bg-accent-gold/10 text-accent-gold flex items-center justify-center mb-7">
                <Icon name={c.iconName} size={18} />
              </div>
              <div className="font-mono text-2xl text-text-primary">{c.value}</div>
              <h3 className="font-serif text-lg text-text-primary mt-2 mb-3">{c.title}</h3>
              <p className="text-[13px] text-text-dim leading-relaxed">{c.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 3. KEY CUTS — Витрина (LIGHT MARBLE section showcasing product photos)
// ============================================================
function FeaturedCutCard({ cut, i }) {
  return (
    <motion.article
      {...fadeUpStagger(i)}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden product-card-image mb-6">
        <TierBadge tier={cut.tier} />
        <img
          src={cut.image}
          alt={cut.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
        />
        <div className="absolute bottom-3 right-3 z-10 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
          <div className="w-11 h-11 rounded-full bg-bg-paper/90 backdrop-blur-sm p-[2px] shadow-[0_8px_22px_-4px_rgba(0,0,0,0.4)] ring-1 ring-bg-dark/10">
            <img src="images/logo-zmax.jpg" alt="ZMAX MEAT" className="w-full h-full object-cover rounded-full" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[11px] text-accent-rust tracking-[0.2em]">{cut.code}</span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-text-onPaperDim">{cut.categoryLabel}</span>
      </div>
      <h3 className="font-serif text-2xl text-text-onPaper leading-snug">{cut.name}</h3>
      <p className="text-[13px] text-text-onPaperDim mt-2 leading-relaxed">{cut.usage}</p>
    </motion.article>
  );
}

function KeyCutsSection() {
  return (
    <section className="marble-bg py-28 lg:py-36" data-screen-label="01 Home · Key Cuts">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16" {...fadeUp}>
          <div className="max-w-2xl">
            <Eyebrow color="text-accent-rust">02 / Ассортимент</Eyebrow>
            <h2 className="font-serif text-4xl lg:text-6xl text-text-onPaper leading-[1.05] mt-5">
              Витрина <em className="italic-accent">отрубов.</em>
            </h2>
            <p className="text-text-onPaperDim text-base lg:text-lg mt-6 leading-relaxed">
              Полная разделка говядины, баранины и птицы. Свежее охлаждённое, замороженное
              и wagyu премиум-класса. Каждый отруб — с международным кодом.
            </p>
          </div>
          <Link to="/catalog" className="text-text-onPaper hover:text-accent-navy text-[11px] uppercase tracking-[0.25em] flex items-center gap-2 whitespace-nowrap border-b border-text-onPaper hover:border-accent-navy pb-1 transition-colors">
            Весь каталог <Icon name="ArrowRight" size={14} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {KEY_CUTS.map((cut, i) => <FeaturedCutCard key={cut.code} cut={cut} i={i} />)}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 4. ORIGIN — 3 countries (dark)
// ============================================================
function OriginSection() {
  return (
    <section className="bg-bg-dark py-28 lg:py-36 border-t border-border-dark" data-screen-label="01 Home · Origin">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div className="text-center mb-20" {...fadeUp}>
          <Eyebrow>03 / География</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-primary leading-[1.05] mt-5">
            Три страны.<br/>
            <em className="italic-accent">Один стандарт.</em>
          </h2>
          <p className="text-text-dim text-base lg:text-lg mt-8 max-w-xl mx-auto leading-relaxed">
            Каждый завод проходит проверку халяль-инспектором. Каждая партия — с документами происхождения и температурным логом.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ORIGINS.map((o, i) => (
            <motion.article
              key={o.code}
              {...fadeUpStagger(i)}
              className="border border-border-dark rounded-2xl p-10 bg-text-primary/[0.02] hover:bg-text-primary/[0.04] transition-colors lift"
            >
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-mono text-5xl text-accent-gold leading-none">{o.code}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-text-primary/40">
                  {o.country}
                </span>
              </div>
              <h3 className="font-serif text-2xl text-text-primary mb-4 leading-snug">{o.title}</h3>
              <p className="text-text-dim leading-relaxed mb-6 text-[14px]">{o.description}</p>
              <ul className="space-y-2 pt-5 border-t border-border-dark">
                {o.bullets.map(b => (
                  <li key={b} className="flex items-start gap-2 text-[12px] text-text-primary/70">
                    <Icon name="Minus" size={12} className="text-accent-gold mt-1.5 flex-shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 5. HORECA CTA (dark, real chef image bg)
// ============================================================
function HorecaCtaSection() {
  return (
    <section className="relative bg-bg-dark py-28 lg:py-36 overflow-hidden border-t border-border-dark" data-screen-label="01 Home · HoReCa CTA">
      <div className="absolute inset-0">
        <img src="images/hero-chef-rib.jpg" alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/85 to-bg-dark/55" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div {...fadeUp}>
          <Eyebrow>04 / Для ресторанов</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-primary leading-[1.04] mt-5 mb-8">
            Для шефов,<br/>
            <em className="italic-accent">у которых нет права на ошибку.</em>
          </h2>
          <p className="text-text-dim text-base lg:text-lg leading-relaxed max-w-xl mb-10">
            ZMAX MEAT работает с ресторанами, отелями, кейтерингом и переработчиками.
            Мы говорим на языке закупщика: коды отрубов, спецификации, регулярные графики, накладные.
          </p>
          <Link to="/horeca" className="inline-flex items-center gap-2 bg-text-primary text-bg-dark px-7 py-3.5 rounded-full hover:scale-[1.02] transition-transform text-sm uppercase tracking-[0.15em]">
            Условия для HoReCa <Icon name="ArrowRight" size={16} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10">
          {[
            { value: '22',   label: 'Кода отрубов' },
            { value: '24/7', label: 'Колл-центр оптовикам' },
            { value: '100%', label: 'Halal-сертификация' },
            { value: '3',    label: 'Страны импорта' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              {...fadeUpStagger(i)}
              className="border-l-2 border-accent-gold/40 pl-5"
            >
              <div className="font-mono text-5xl text-accent-gold mb-3 leading-none">{s.value}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-text-primary/60 leading-snug">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 6. CERTIFICATION — light section with real packaging photo
// ============================================================
function CertificationSection() {
  const items = [
    'Сертификат Halal международного образца',
    'Ветеринарный сертификат на каждую партию',
    'Документы происхождения и страны-импортёра',
    'Температурный лог холодовой цепи',
    'Сертификаты заводов: JAKIM · ESMA · MUI · SFDA',
    'Штрих-кодовая маркировка с датой и весом',
  ];
  return (
    <section className="marble-bg py-28 lg:py-36" data-screen-label="01 Home · Certification">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        <motion.div {...fadeUp}>
          <Eyebrow color="text-accent-halal">05 / Доверие</Eyebrow>
          <h2 className="font-serif text-4xl lg:text-6xl text-text-onPaper leading-[1.05] mt-5">
            Каждая партия —<br/>
            <em className="italic-accent">с документами.</em>
          </h2>

          <ul className="mt-10 space-y-4">
            {items.map((item, i) => (
              <motion.li
                key={i}
                {...fadeUpStagger(i)}
                className="flex items-start gap-4 text-text-onPaper border-b border-border-paper pb-4"
              >
                <div className="w-7 h-7 rounded-full bg-accent-halal/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon name="Check" size={13} className="text-accent-halal" />
                </div>
                <span className="text-[15px] leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 inline-flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-paper bg-bg-dark/[0.04] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.25em] text-text-onPaper">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-halal" />
              HALAL · 100%
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-onPaperDim">
              Cert. № UZ-HC-2024-0451
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16,1,0.3,1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden product-card-image">
            <img
              src="images/packaging-vacuum.jpg"
              alt="Вакуумная упаковка ZMAX MEAT со штрих-кодом"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-5 left-5 font-mono text-[10px] tracking-[0.25em] text-text-primary/95 bg-bg-dark/60 backdrop-blur-sm px-2.5 py-1 rounded">
              VAC-PAK · 428 G
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
              <div className="font-mono text-[10px] tracking-[0.25em] text-text-primary/95 bg-bg-dark/60 backdrop-blur-sm px-2.5 py-1 rounded">
                IMS 2271 · РИБАЙ
              </div>
              <div className="font-mono text-[10px] tracking-[0.25em] text-text-primary/95 bg-bg-dark/60 backdrop-blur-sm px-2.5 py-1 rounded">
                18·10·26
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// HomePage shell
// ============================================================
function HomePage() {
  return (
    <main className="page-enter page-enter-active">
      <HeroSection />
      <ApproachSection />
      <KeyCutsSection />
      <OriginSection />
      <HorecaCtaSection />
      <CertificationSection />
      <FinalCtaSection />
    </main>
  );
}

Object.assign(window, { HomePage, TierBadge });
