// =============================================================
// shared.jsx — Navbar, Footer, Breadcrumbs, Placeholder, FinalCTA
// =============================================================

// ---------- Image Placeholder ----------
// A designed placeholder that evokes the photographic content
// without being a literal image. Tone = CSS class for background.
function Placeholder({ tone = "meat-bg", label, iconName = "Image", className = "", code, sub }) {
  return (
    <div className={"relative w-full h-full " + tone + " " + className}>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-text-primary/40">
        <Icon name={iconName} size={28} strokeWidth={1.2} />
        {label && <div className="font-mono text-[10px] uppercase tracking-[0.3em] mt-3">{label}</div>}
        {sub && <div className="font-mono text-[10px] uppercase tracking-[0.25em] mt-1 text-text-primary/25">{sub}</div>}
      </div>
      {code && (
        <div className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.2em] text-text-primary/40">
          {code}
        </div>
      )}
      <div className="absolute bottom-3 right-3 font-mono text-[9px] tracking-[0.25em] text-text-primary/25">
        — placeholder
      </div>
    </div>
  );
}

// ---------- Navbar ----------
function Navbar() {
  const scrolled = useScrolled(80);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState('RU');
  const { path } = useRouter();
  useEffect(() => { setOpen(false); }, [path]);

  const links = [
    { to: '/',         label: 'Главная' },
    { to: '/catalog',  label: 'Каталог' },
    { to: '/horeca',   label: 'HoReCa' },
    { to: '/about',    label: 'О компании' },
    { to: '/contacts', label: 'Контакты' },
  ];

  return (
    <header className={"sticky top-0 z-50 transition-colors duration-300 " +
      (scrolled || open ? "backdrop-blur-md bg-bg-dark/85 border-b border-border-dark" : "bg-transparent")}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 whitespace-nowrap">
          <img src="images/logo-zmax.jpg" alt="ZMAX MEAT" className="w-10 h-10 rounded-full ring-1 ring-text-primary/15 object-cover" />
          <span className="font-serif text-xl tracking-brand text-text-primary hidden sm:inline">
            ZMAX <span className="text-text-primary/70">MEAT</span>
          </span>
        </Link>

        {/* Center nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                "whitespace-nowrap text-[12px] uppercase tracking-[0.2em] transition-colors " +
                (isActive ? "text-text-primary" : "text-text-primary/55 hover:text-text-primary")
              }
            >{l.label}</NavLink>
          ))}
        </nav>

        {/* Right: lang + CTA + burger */}
        <div className="flex items-center gap-5">
          <div className="hidden lg:flex gap-2 text-[11px] uppercase tracking-[0.2em]">
            {['RU','UZ','EN'].map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={"py-1 transition-colors " + (lang === l
                  ? "text-text-primary border-b border-accent-gold"
                  : "text-text-primary/40 hover:text-text-primary/70")}
              >{l}</button>
            ))}
          </div>

          <Link to="/contacts" className="hidden lg:inline-flex items-center gap-2 bg-text-primary text-bg-dark px-5 py-2.5 rounded-full text-[12px] uppercase tracking-[0.15em] hover:scale-[1.02] transition-transform whitespace-nowrap">
            Сделать заявку
          </Link>

          <button
            className="lg:hidden text-text-primary p-1"
            onClick={() => setOpen(o => !o)}
            aria-label="Меню"
          >
            <Icon name={open ? "X" : "Menu"} size={22} />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div className="lg:hidden bg-bg-dark border-t border-border-dark">
          <div className="px-6 py-8 flex flex-col gap-5">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  "font-serif text-3xl " + (isActive ? "text-text-primary" : "text-text-primary/60")
                }
              >{l.label}</NavLink>
            ))}
            <div className="flex gap-3 mt-4 text-xs uppercase tracking-[0.2em]">
              {['RU','UZ','EN'].map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={"py-1 px-3 rounded-full border " + (lang === l
                    ? "border-accent-gold text-text-primary"
                    : "border-border-dark text-text-primary/50")}
                >{l}</button>
              ))}
            </div>
            <Link to="/contacts" className="mt-4 inline-flex items-center justify-center gap-2 bg-text-primary text-bg-dark px-6 py-3 rounded-full text-sm uppercase tracking-wider">
              Сделать заявку
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="bg-bg-dark border-t border-border-dark pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10">

          <div className="col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <img src="images/logo-zmax.jpg" alt="ZMAX MEAT" className="w-12 h-12 rounded-full ring-1 ring-text-primary/15 object-cover" />
              <div>
                <div className="font-serif text-xl text-text-primary tracking-brand">ZMAX MEAT</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-primary/50 mt-0.5">EST. 2025</div>
              </div>
            </div>
            <p className="text-text-dim text-sm mt-5 max-w-xs leading-relaxed">
              Премиум-халяльное мясо для ресторанов, отелей и переработчиков. Ташкент.
            </p>
            <div className="flex gap-3 mt-6">
              <a href={BRAND.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center text-text-primary/60 hover:text-text-primary hover:border-text-primary/30 transition-colors">
                <Icon name="Send" size={15} />
              </a>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-border-dark flex items-center justify-center text-text-primary/60 hover:text-text-primary hover:border-text-primary/30 transition-colors">
                <Icon name="Instagram" size={15} />
              </a>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border-dark px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-text-primary/60">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-halal" />
              HALAL · 100%
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <div className="text-text-primary text-[11px] uppercase tracking-[0.2em] mb-5">Навигация</div>
            <ul className="space-y-3 text-text-dim text-sm">
              <li><Link to="/" className="hover:text-text-primary transition-colors">Главная</Link></li>
              <li><Link to="/catalog" className="hover:text-text-primary transition-colors">Каталог</Link></li>
              <li><Link to="/horeca" className="hover:text-text-primary transition-colors">HoReCa</Link></li>
              <li><Link to="/about" className="hover:text-text-primary transition-colors">О компании</Link></li>
              <li><Link to="/contacts" className="hover:text-text-primary transition-colors">Контакты</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="text-text-primary text-[11px] uppercase tracking-[0.2em] mb-5">Каталог</div>
            <ul className="space-y-3 text-text-dim text-sm">
              <li><Link to="/catalog" className="hover:text-text-primary transition-colors">Wagyu · 3</Link></li>
              <li><Link to="/catalog" className="hover:text-text-primary transition-colors">Говядина · 13</Link></li>
              <li><Link to="/catalog" className="hover:text-text-primary transition-colors">Птица · 4</Link></li>
              <li><Link to="/catalog" className="hover:text-text-primary transition-colors">Субпродукты</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="text-text-primary text-[11px] uppercase tracking-[0.2em] mb-5">Контакты</div>
            <ul className="space-y-3 text-text-dim text-sm">
              <li><a href={`tel:${BRAND.phone.replace(/\D/g,'')}`} className="font-mono hover:text-text-primary transition-colors">{BRAND.phone}</a></li>
              <li className="text-text-dim/70 text-[12px] tracking-wide">Колл-центр · Пн–Сб 9:00–19:00</li>
              <li><a href={BRAND.telegram} target="_blank" rel="noreferrer" className="hover:text-text-primary transition-colors">Telegram · @zmaxmeat</a></li>
              <li><a href={BRAND.instagram} target="_blank" rel="noreferrer" className="hover:text-text-primary transition-colors">Instagram · @zmax.meat</a></li>
              <li className="text-text-dim/70">{BRAND.address}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-dark mt-16 pt-8 flex flex-wrap justify-between gap-4 text-[11px] text-text-dim">
          <span>© ZMAX MEAT, 2026. Все права защищены.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text-primary transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-text-primary transition-colors">Публичная оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ---------- Breadcrumbs ----------
function Breadcrumbs({ items, light }) {
  const baseColor = light ? "text-text-onPaper/50" : "text-text-primary/45";
  const hoverColor = light ? "hover:text-text-onPaper" : "hover:text-text-primary";
  const activeColor = light ? "text-text-onPaper" : "text-text-primary";
  return (
    <nav className={"flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] " + baseColor}>
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="opacity-50">/</span>}
          {item.to ? (
            <Link to={item.to} className={"transition-colors " + hoverColor}>{item.label}</Link>
          ) : (
            <span className={activeColor}>{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}

// ---------- Eyebrow (formatted "01 / Подход" or "— ЗАГОЛОВОК") ----------
function Eyebrow({ children, color = "text-accent-gold" }) {
  return <div className={"font-mono text-[11px] uppercase tracking-[0.25em] " + color}>{children}</div>;
}

// ---------- Halal pill ----------
function HalalPill({ className = "" }) {
  return (
    <span className={"inline-flex items-center gap-2 rounded-full border border-border-dark bg-text-primary/[0.04] backdrop-blur-sm px-3.5 py-1.5 text-[10px] uppercase tracking-[0.25em] text-text-primary/80 " + className}>
      <span className="w-1.5 h-1.5 rounded-full bg-accent-halal" />
      HALAL · 100%
    </span>
  );
}

// ---------- Final CTA section (re-used across pages) ----------
function FinalCtaSection() {
  return (
    <section className="relative bg-bg-dark py-28 lg:py-36 overflow-hidden border-t border-border-dark" data-screen-label="Final CTA">
      <div className="absolute inset-0">
        <img src="images/facility-cold-room.jpg" alt="" className="w-full h-full object-cover opacity-30" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/85 via-bg-dark/65 to-bg-dark/90" aria-hidden />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <Eyebrow>— ПАРТНЁРСТВО</Eyebrow>
        <h2 className="font-serif text-5xl lg:text-7xl text-text-primary leading-[1.02] mt-6">
          Откройте партнёрство<br/>
          <em className="italic-accent text-accent-gold">с ZMAX.</em>
        </h2>
        <p className="text-text-dim text-lg mt-8 max-w-xl mx-auto leading-relaxed">
          Свяжитесь с нами — пришлём прайс, образцы документов и обсудим условия под объём вашего заведения.
        </p>
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          <Link to="/contacts" className="inline-flex items-center gap-2 bg-text-primary text-bg-dark px-8 py-4 rounded-full hover:scale-[1.02] transition-transform text-sm uppercase tracking-[0.15em]">
            Запросить прайс <Icon name="ArrowRight" size={16} />
          </Link>
          <a href={BRAND.telegram} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 border border-border-dark bg-text-primary/[0.04] backdrop-blur-sm text-text-primary px-8 py-4 rounded-full hover:bg-text-primary/10 transition-colors text-sm uppercase tracking-[0.15em]">
            <Icon name="Send" size={15} /> Telegram-канал
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 max-w-xl mx-auto pt-10 border-t border-border-dark">
          <div>
            <div className="font-mono text-2xl text-accent-gold">22</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-primary/50 mt-1">Кодов</div>
          </div>
          <div>
            <div className="font-mono text-2xl text-accent-gold">24/7</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-primary/50 mt-1">Поддержка</div>
          </div>
          <div>
            <div className="font-mono text-2xl text-accent-gold">100%</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-primary/50 mt-1">Halal</div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Placeholder, Navbar, Footer, Breadcrumbs, Eyebrow, HalalPill, FinalCtaSection });
