// =============================================================
// app.jsx — root app with router + 404
// =============================================================

function NotFoundPage() {
  return (
    <main className="bg-bg-dark min-h-[80vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-32 text-center w-full">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-gold mb-4">— 404</div>
        <h1 className="font-serif text-6xl lg:text-8xl text-text-primary leading-[1.0]">
          Страница <em className="italic-accent">не найдена.</em>
        </h1>
        <p className="text-text-dim mt-8 max-w-md mx-auto">Вернитесь на главную или загляните в каталог отрубов.</p>
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          <Link to="/" className="bg-text-primary text-bg-dark px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.15em] hover:scale-[1.02] transition-transform">На главную</Link>
          <Link to="/catalog" className="border border-border-dark text-text-primary px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.15em] hover:bg-text-primary/5 transition-colors">Каталог</Link>
        </div>
      </div>
    </main>
  );
}

function Router() {
  const { path } = useRouter();
  // simple match
  switch (path) {
    case '/':         return <HomePage />;
    case '/catalog':  return <CatalogPage />;
    case '/horeca':   return <HorecaPage />;
    case '/about':    return <AboutPage />;
    case '/contacts': return <ContactsPage />;
    default:          return <NotFoundPage />;
  }
}

function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen bg-bg-dark text-text-primary font-sans flex flex-col" data-screen-label="ZMAX MEAT site">
        <Navbar />
        <div className="flex-1">
          <Router />
        </div>
        <Footer />
      </div>
    </RouterProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// Fade out boot splash after first paint
requestAnimationFrame(() => {
  setTimeout(() => {
    const boot = document.getElementById('boot');
    if (boot) {
      boot.classList.add('gone');
      setTimeout(() => boot.remove(), 600);
    }
  }, 80);
});
