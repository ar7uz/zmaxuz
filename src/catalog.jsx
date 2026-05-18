// =============================================================
// catalog.jsx — CatalogPage
// =============================================================

function CatalogHero() {
  const stats = [
    { n: '3',  l: 'wagyu' },
    { n: '13', l: 'говядина' },
    { n: '4',  l: 'птица' },
    { n: '1',  l: 'субпрод.' },
  ];
  return (
    <section className="bg-bg-dark pt-32 pb-16 border-b border-border-dark relative overflow-hidden" data-screen-label="02 Catalog · Hero">
      <div className="absolute -top-20 right-0 w-[600px] h-[600px] hero-bg opacity-30 rounded-full blur-3xl pointer-events-none" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Каталог' }]} />
        <div className="flex flex-col lg:flex-row gap-10 lg:items-end justify-between mt-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl lg:text-8xl text-text-primary leading-[1.0]">
              Каталог <em className="italic-accent text-accent-gold">отрубов.</em>
            </h1>
            <p className="text-text-dim text-base lg:text-lg mt-6 max-w-2xl leading-relaxed">
              Полный ассортимент: говядина по международной классификации IMS, баранина,
              птица, субпродукты, премиум Wagyu. Все позиции — со штрих-кодом и полным
              пакетом документов.
            </p>
          </div>
          <div className="grid grid-cols-4 gap-6 lg:gap-10">
            {stats.map(s => (
              <div key={s.l}>
                <div className="font-mono text-3xl lg:text-4xl text-accent-gold">{s.n}</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-text-primary/50 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CatalogFilters({ value, onChange, count }) {
  const filters = [
    { id: 'all',     label: 'Всё' },
    { id: 'wagyu',   label: 'Wagyu' },
    { id: 'beef',    label: 'Говядина' },
    { id: 'poultry', label: 'Птица' },
    { id: 'offal',   label: 'Субпродукты' },
  ];
  return (
    <section className="bg-bg-dark/90 backdrop-blur-md py-5 border-b border-border-dark sticky top-20 z-30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map(f => {
            const n = f.id === 'all' ? ALL_CUTS.length : ALL_CUTS.filter(c => c.category === f.id).length;
            return (
              <button
                key={f.id}
                onClick={() => onChange(f.id)}
                className={"inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-colors " + (
                  value === f.id
                    ? "bg-text-primary text-bg-dark"
                    : "border border-border-dark text-text-primary/70 hover:text-text-primary hover:border-text-primary/30"
                )}
              >
                <span>{f.label}</span>
                <span className={"font-mono " + (value === f.id ? "text-bg-dark/50" : "text-text-primary/40")}>{n}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] uppercase tracking-[0.2em] text-text-dim font-mono">
          Показано · <span className="text-accent-gold">{count}</span> позиций
        </span>
      </div>
    </section>
  );
}

function CatalogCutCard({ cut, i }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.04, ease: [0.16,1,0.3,1] }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden product-card-image mb-5">
        <TierBadge tier={cut.tier} />
        <img
          src={cut.image}
          alt={cut.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute bottom-3 right-3 z-10 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
          <div className="w-10 h-10 rounded-full bg-bg-paper/90 backdrop-blur-sm p-[2px] shadow-[0_6px_20px_-4px_rgba(0,0,0,0.35)] ring-1 ring-bg-dark/10">
            <img src="images/logo-zmax.jpg" alt="ZMAX MEAT" className="w-full h-full object-cover rounded-full" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[11px] text-accent-rust tracking-[0.2em]">{cut.code}</span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-text-onPaperDim">{cut.categoryLabel}</span>
      </div>
      <h3 className="font-serif text-xl text-text-onPaper mb-1.5 leading-snug">{cut.name}</h3>
      <p className="text-[13px] text-text-onPaperDim leading-relaxed line-clamp-2">{cut.usage}</p>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border-paper">
        <span className="font-mono text-[10px] text-text-onPaperDim/80 tracking-[0.2em]">{cut.weight}</span>
        <span className="font-mono text-[10px] text-text-onPaperDim/80 tracking-[0.25em]">{cut.origin}</span>
      </div>
    </motion.article>
  );
}

function CatalogGrid({ filter }) {
  const cuts = filter === 'all' ? ALL_CUTS : ALL_CUTS.filter(c => c.category === filter);

  return (
    <section className="marble-bg py-16 lg:py-24 min-h-screen" data-screen-label="02 Catalog · Grid">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cuts.map((cut, i) => <CatalogCutCard key={cut.code} cut={cut} i={i} />)}
        </div>

        {cuts.length === 0 && (
          <div className="text-center py-24 text-text-onPaperDim">
            <Icon name="SearchX" size={28} className="text-text-onPaperDim mx-auto mb-4" />
            <p className="text-sm">В этой категории позиций нет.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function DocumentsBlock() {
  return (
    <section className="bg-bg-paper py-24 border-t border-border-paper" data-screen-label="02 Catalog · Documents">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <Eyebrow color="text-accent-rust">— НА КАЖДЫЙ ОТРУБ</Eyebrow>
        <h2 className="font-serif text-4xl lg:text-5xl text-text-onPaper leading-[1.05] max-w-3xl mx-auto mt-5">
          Полный пакет <em className="italic-accent">документов.</em>
        </h2>
        <p className="text-text-onPaperDim mt-6 max-w-xl mx-auto">
          Запросите образец прайс-листа и пакет документов на проверку юристам.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 max-w-4xl mx-auto">
          {[
            { name: 'Halal-сертификат', icon: 'BadgeCheck' },
            { name: 'Вет. документы',   icon: 'FileText' },
            { name: 'Прайс-лист',       icon: 'FileSpreadsheet' },
            { name: 'Спецификация',     icon: 'ClipboardList' },
          ].map(doc => (
            <button key={doc.name}
              className="border border-border-paperStrong rounded-2xl p-7 hover:bg-bg-dark hover:text-text-primary group transition-colors text-left"
            >
              <div className="w-11 h-11 rounded-full bg-accent-rust/10 group-hover:bg-accent-gold/15 text-accent-rust group-hover:text-accent-gold flex items-center justify-center mb-5 transition-colors">
                <Icon name={doc.icon} size={18} />
              </div>
              <div className="text-sm font-medium leading-snug">{doc.name}</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-text-onPaperDim group-hover:text-text-primary/40 mt-3 inline-flex items-center gap-1">
                Скачать PDF <Icon name="ArrowDown" size={11} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CatalogPage() {
  const [filter, setFilter] = useState('all');
  const count = useMemo(
    () => (filter === 'all' ? ALL_CUTS.length : ALL_CUTS.filter(c => c.category === filter).length),
    [filter]
  );
  return (
    <main className="page-enter page-enter-active">
      <CatalogHero />
      <CatalogFilters value={filter} onChange={setFilter} count={count} />
      <CatalogGrid filter={filter} />
      <DocumentsBlock />
      <FinalCtaSection />
    </main>
  );
}

Object.assign(window, { CatalogPage });
