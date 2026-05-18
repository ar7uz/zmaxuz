// =============================================================
// contacts.jsx — ContactsPage
// =============================================================

function ContactsHero() {
  return (
    <section className="bg-bg-dark pt-32 pb-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] hero-bg opacity-25 rounded-full blur-3xl pointer-events-none" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Контакты' }]} />
        <div className="flex flex-col lg:flex-row gap-10 lg:items-end justify-between mt-8">
          <h1 className="font-serif text-5xl lg:text-8xl text-text-primary leading-[1.0]">
            Свяжитесь <em className="italic-accent">с нами.</em>
          </h1>
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-primary/50 leading-relaxed">
            ZMAX MEAT LLC<br/>
            <span className="text-text-primary/80">Tashkent · Uzbekistan</span><br/>
            41.31°N · 69.24°E
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactsGrid() {
  const items = [
    { icon: 'Phone',     label: 'Телефон',    value: '+998 78 113-80-50', href: 'tel:+998781138050',  sub: 'Колл-центр · Пн–Сб 9:00–19:00' },
    { icon: 'MapPin',    label: 'Адрес',      value: 'г. Ташкент',        href: '#map',               sub: 'Офис · Цех разделки' },
    { icon: 'Send',      label: 'Telegram',   value: '@zmaxmeat',         href: BRAND.telegram,       sub: 'Канал · Заявки' },
    { icon: 'Instagram', label: 'Instagram',  value: '@zmax.meat',        href: BRAND.instagram,      sub: 'Образцы · Кейсы' },
  ];
  return (
    <section className="bg-bg-dark pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
            {...fadeUpStagger(i)}
            className="border border-border-dark rounded-2xl p-7 hover:bg-text-primary/[0.04] hover:border-text-primary/20 transition-colors block group lift"
          >
            <div className="flex items-center justify-between mb-7">
              <div className="w-11 h-11 rounded-full bg-accent-gold/10 text-accent-gold flex items-center justify-center">
                <Icon name={c.icon} size={18} />
              </div>
              <Icon name="ArrowUpRight" size={16} className="text-text-primary/30 group-hover:text-accent-gold transition-colors" />
            </div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-text-dim mb-2">{c.label}</div>
            <div className="font-mono text-[15px] lg:text-base text-text-primary mb-2 break-all">{c.value}</div>
            <div className="text-[11px] text-text-primary/40 uppercase tracking-[0.15em]">{c.sub}</div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

// ---------- Form helpers (on cream bg) ----------
function FormField({ label, placeholder, type = 'text', value, onChange, error, hint }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.25em] text-text-onPaper/55 mb-2.5">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value || ''}
        onChange={onChange}
        className={"w-full px-4 py-3.5 rounded-xl border bg-transparent text-text-onPaper placeholder:text-text-onPaper/30 focus:outline-none focus:border-text-onPaper transition-colors " +
          (error ? "border-accent-rust" : "border-border-paper")}
      />
      {hint && !error && <div className="text-[11px] text-text-onPaper/45 mt-1.5">{hint}</div>}
      {error && <div className="text-[11px] text-accent-rust mt-1.5">{error}</div>}
    </div>
  );
}

function FormSelect({ label, options, value, onChange }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.25em] text-text-onPaper/55 mb-2.5">{label}</label>
      <div className="relative">
        <select
          value={value || ''}
          onChange={onChange}
          className="w-full appearance-none px-4 py-3.5 rounded-xl border border-border-paper bg-transparent text-text-onPaper focus:outline-none focus:border-text-onPaper transition-colors pr-10"
        >
          <option value="">Выберите...</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-onPaper/40">
          <Icon name="ChevronDown" size={16} />
        </div>
      </div>
    </div>
  );
}

function FormTextarea({ label, placeholder, rows = 4, value, onChange }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.25em] text-text-onPaper/55 mb-2.5">{label}</label>
      <textarea
        rows={rows}
        placeholder={placeholder}
        value={value || ''}
        onChange={onChange}
        className="w-full px-4 py-3.5 rounded-xl border border-border-paper bg-transparent text-text-onPaper placeholder:text-text-onPaper/30 focus:outline-none focus:border-text-onPaper transition-colors resize-none"
      />
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name || form.name.trim().length < 2) e.name = 'Укажите имя и фамилию';
    if (!form.phone || form.phone.replace(/\D/g,'').length < 9) e.phone = 'Укажите номер телефона';
    return e;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    setErrors(e2);
    if (Object.keys(e2).length === 0) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  return (
    <section className="bg-bg-paper py-28 lg:py-36">
      <div className="max-w-2xl mx-auto px-6">
        <Eyebrow color="text-accent-rust">— ФОРМА ЗАЯВКИ</Eyebrow>
        <h2 className="font-serif text-4xl lg:text-5xl text-text-onPaper leading-[1.05] mt-5 mb-4">
          Заявка на <em className="italic-accent">сотрудничество.</em>
        </h2>
        <p className="text-text-onPaper/55 mb-12">
          Заполните форму — менеджер свяжется в течение 30 минут в рабочее время.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="border border-accent-halal/30 rounded-2xl p-10 bg-accent-halal/5 text-center"
          >
            <img src="images/logo-zmax.jpg" alt="ZMAX MEAT" className="w-20 h-20 object-cover logo-seal-light mx-auto mb-6" />
            <div className="w-14 h-14 rounded-full bg-accent-halal/15 text-accent-halal flex items-center justify-center mx-auto mb-5">
              <Icon name="Check" size={22} />
            </div>
            <h3 className="font-serif text-2xl text-text-onPaper mb-2">Заявка принята.</h3>
            <p className="text-text-onPaper/60 text-sm max-w-md mx-auto">
              Менеджер свяжется с вами в течение 30 минут в рабочее время. Спасибо за обращение в ZMAX MEAT.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <FormField
              label="Имя и фамилия" placeholder="Алишер Каримов"
              value={form.name} onChange={update('name')} error={errors.name}
            />
            <FormField
              label="Телефон" placeholder="+998 __ ___ __ __" type="tel"
              value={form.phone} onChange={update('phone')} error={errors.phone}
              hint="Менеджер позвонит в течение 30 минут"
            />
            <FormField
              label="Название заведения" placeholder="Ресторан · бренд"
              value={form.company} onChange={update('company')}
            />
            <FormSelect
              label="Тип бизнеса"
              options={['Ресторан', 'Отель', 'Кейтеринг', 'Переработка', 'Другое']}
              value={form.business} onChange={update('business')}
            />
            <FormSelect
              label="Ожидаемый объём"
              options={['до 50 кг/месяц', '50–200 кг/месяц', '200 кг – 1 т/месяц', 'свыше 1 т/месяц']}
              value={form.volume} onChange={update('volume')}
            />
            <FormTextarea
              label="Комментарий" placeholder="Опишите специфику ваших запросов, целевые отрубы, периодичность"
              rows={4} value={form.comment} onChange={update('comment')}
            />

            <button
              type="submit"
              className="w-full bg-bg-dark text-text-primary px-8 py-4 rounded-full hover:bg-bg-dark/80 transition-colors uppercase tracking-[0.15em] text-sm flex items-center justify-center gap-3 group"
            >
              Отправить заявку
              <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-[11px] text-text-onPaper/40 text-center">
              Отправляя форму, вы соглашаетесь с обработкой персональных данных
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function DepartmentsSection() {
  const depts = [
    { dept: 'Продажи',     email: 'sales@zmax-meat.uz',      desc: 'Заявки от ресторанов и отелей. Спецификации, образцы, тестовые поставки.' },
    { dept: 'Тендеры',     email: 'tender@zmax-meat.uz',     desc: 'Крупные объёмы и переработчики. Долгосрочные договоры, фиксация цен.' },
    { dept: 'Бухгалтерия', email: 'accounting@zmax-meat.uz', desc: 'Документы, накладные, оплата, акты сверки и закрывающие документы.' },
  ];
  return (
    <section className="bg-bg-dark py-24 lg:py-28 border-t border-border-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div className="text-center mb-14" {...fadeUp}>
          <Eyebrow>— ОТДЕЛЫ НАПРЯМУЮ</Eyebrow>
          <h2 className="font-serif text-3xl lg:text-5xl text-text-primary mt-4 leading-[1.1]">
            Пишите тому, кто <em className="italic-accent">за это отвечает.</em>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {depts.map((d, i) => (
            <motion.div key={d.dept} {...fadeUpStagger(i)} className="border border-border-dark rounded-2xl p-7 hover:bg-text-primary/[0.03] transition-colors lift">
              <div className="flex items-center justify-between mb-5">
                <div className="text-[10px] uppercase tracking-[0.25em] text-accent-gold">{d.dept}</div>
                <div className="font-mono text-[10px] text-text-primary/30">0{i+1}</div>
              </div>
              <a href={`mailto:${d.email}`} className="font-mono text-text-primary hover:text-accent-gold transition-colors block mb-4 text-[14px] break-all">{d.email}</a>
              <p className="text-[13px] text-text-dim leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactsPage() {
  return (
    <main className="page-enter page-enter-active">
      <ContactsHero />
      <ContactsGrid />
      <ContactForm />
      <DepartmentsSection />
    </main>
  );
}

Object.assign(window, { ContactsPage });
