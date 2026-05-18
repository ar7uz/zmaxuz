// =============================================================
// lib.jsx — shared utilities, hooks, icon factory, motion vars
// =============================================================

const { useState, useEffect, useRef, createContext, useContext, Fragment, useMemo } = React;

// ---------- Tiny motion shim (replaces framer-motion for our subset of API) ----------
// Supports: initial, animate, whileInView, transition, viewport, exit (no-op)
// Implements via IntersectionObserver + CSS transitions on inline styles.
function _styleFromState(s) {
  if (!s) return {};
  const out = {};
  if ('opacity' in s) out.opacity = s.opacity;
  const x = s.x ?? 0, y = s.y ?? 0, scale = s.scale ?? 1;
  if (x || y || scale !== 1) out.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  return out;
}
function _transitionString(t = {}) {
  const dur = (t.duration ?? 0.6) + 's';
  const delay = (t.delay ?? 0) + 's';
  let ease = 'cubic-bezier(0.16,1,0.3,1)';
  if (Array.isArray(t.ease)) ease = `cubic-bezier(${t.ease.join(',')})`;
  else if (typeof t.ease === 'string') ease = t.ease;
  return ['opacity', 'transform'].map(p => `${p} ${dur} ${ease} ${delay}`).join(', ');
}
function _MotionEl({ as = 'div', initial, animate, whileInView, transition, viewport, style, children, ...rest }) {
  const ref = useRef(null);
  const hasInView = !!whileInView;
  const [active, setActive] = useState(hasInView ? false : true);

  useEffect(() => {
    if (!hasInView || !ref.current) return;
    const opts = {
      root: null,
      rootMargin: (viewport && viewport.margin) || "0px",
      threshold: 0.05,
    };
    const once = viewport ? viewport.once !== false : true;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setActive(true);
          if (once) io.disconnect();
        } else if (!once) {
          setActive(false);
        }
      });
    }, opts);
    io.observe(ref.current);
    return () => io.disconnect();
  }, [hasInView]);

  const target = active ? (whileInView || animate) : initial;
  const base = _styleFromState(target);
  const finalStyle = {
    transition: _transitionString(transition),
    willChange: 'opacity, transform',
    ...base,
    ...style,
  };
  return React.createElement(as, { ref, style: finalStyle, ...rest }, children);
}
const motion = new Proxy({}, {
  get(_, tag) {
    return (props) => React.createElement(_MotionEl, { ...props, as: tag });
  }
});
const AnimatePresence = ({ children }) => <>{children}</>;

// ---------- Brand ----------
const BRAND = {
  name: 'ZMAX MEAT',
  tagline: 'Дистрибуция халяльного мяса · Ташкент',
  phone: '+998 78 113-80-50',
  phones: ['+998 78 113-80-50'],
  telegram: 'https://t.me/zmaxmeat',
  instagram: 'https://instagram.com/zmax.meat',
  email: 'info@zmax-meat.uz',
  address: 'г. Ташкент',
};

// ---------- Motion ----------
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
};

const fadeUpStagger = (i = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
});

// ---------- Lucide icon helper ----------
// Render lucide icon by name as an SVG element, sized via `size` prop.
function Icon({ name, size = 20, className = "", strokeWidth = 1.5 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = "";
    const node = window.lucide.createElement(window.lucide.icons[name] || window.lucide.icons.Square);
    node.setAttribute("width", size);
    node.setAttribute("height", size);
    node.setAttribute("stroke-width", strokeWidth);
    ref.current.appendChild(node);
  }, [name, size, strokeWidth]);
  return <span ref={ref} className={"inline-flex items-center justify-center " + className} style={{ width: size, height: size }} />;
}

// ---------- Router (hash-based) ----------
const RouterCtx = createContext({ path: "/", push: () => {} });

function RouterProvider({ children }) {
  const [path, setPath] = useState(() => {
    const h = window.location.hash.replace(/^#/, "");
    return h || "/";
  });
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace(/^#/, "") || "/";
      setPath(h);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const push = (to) => {
    window.location.hash = to;
  };
  return <RouterCtx.Provider value={{ path, push }}>{children}</RouterCtx.Provider>;
}

function useRouter() { return useContext(RouterCtx); }

function Link({ to, className, children, onClick, ...rest }) {
  const { push } = useRouter();
  const isExternal = typeof to === "string" && /^(https?:|mailto:|tel:)/.test(to);
  if (isExternal) {
    return <a href={to} className={className} target={to.startsWith("http") ? "_blank" : undefined} rel={to.startsWith("http") ? "noreferrer" : undefined} {...rest}>{children}</a>;
  }
  return (
    <a
      href={"#" + to}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        if (onClick) onClick(e);
        push(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

function NavLink({ to, className, activeClassName, children }) {
  const { path } = useRouter();
  const isActive = path === to || (to !== "/" && path.startsWith(to));
  const finalCls = typeof className === "function"
    ? className({ isActive })
    : (className || "") + (isActive && activeClassName ? " " + activeClassName : "");
  return <Link to={to} className={finalCls}>{children}</Link>;
}

// ---------- Scroll utility ----------
function useScrolled(threshold = 80) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

// Expose to other scripts
Object.assign(window, {
  React, useState, useEffect, useRef, createContext, useContext, Fragment,
  motion, AnimatePresence,
  BRAND, fadeUp, fadeUpStagger,
  Icon, RouterProvider, useRouter, Link, NavLink, useScrolled,
});
