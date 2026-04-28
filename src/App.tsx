"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeroCanvas, NotFoundCanvas } from "./components/ThreeEffects";
import {
  Article,
  Category,
  CategorySlug,
  articles as seedArticles,
  breakingNews,
  categories as seedCategories,
  journalists,
} from "./lib/newsData";

type RouteName =
  | "home"
  | "latest"
  | "category"
  | "article"
  | "search"
  | "about"
  | "team"
  | "contact"
  | "admin"
  | "notFound";

type AppRoute = {
  name: RouteName;
  slug?: string;
  articleSlug?: string;
  query?: string;
};

type CommentRecord = {
  id: string;
  articleId: string;
  user: string;
  text: string;
  createdAt: string;
};

type AdminSession = {
  name: string;
  token: string;
};

type AdminCategory = {
  id: string;
  name: string;
  slug: string;
};

type AdminUserRecord = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "journalist";
};

type StateSetter<T> = (value: T | ((current: T) => T)) => void;
type Navigate = (route: AppRoute) => void;

const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-slate-950";

const secondaryButton =
  "inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-sky-300/70 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-slate-950";

const initialComments: CommentRecord[] = [
  {
    id: "com-001",
    articleId: "art-001",
    user: "Hina R.",
    text: "The local service angle is what makes this budget debate worth following.",
    createdAt: "2026-04-27T12:10:00.000Z",
  },
  {
    id: "com-002",
    articleId: "art-002",
    user: "Adeel M.",
    text: "Energy cost is the metric more AI buyers should ask about first.",
    createdAt: "2026-04-27T13:30:00.000Z",
  },
];

const initialAdminUsers: AdminUserRecord[] = [
  { id: "usr-001", name: "Admin Editor", email: "admin@rozanama.news", role: "admin" },
  { id: "usr-002", name: "Maha Qureshi", email: "maha@rozanama.news", role: "journalist" },
  { id: "usr-003", name: "Danish Malik", email: "danish@rozanama.news", role: "editor" },
];

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function categoryName(slug: string) {
  return seedCategories.find((category) => category.slug === slug)?.name ?? "News";
}

function routeToPath(route: AppRoute) {
  if (route.name === "latest") return "/latest";
  if (route.name === "category") return `/category/${route.slug ?? "politics"}`;
  if (route.name === "article") return `/article/${route.articleSlug ?? ""}`;
  if (route.name === "search") return `/search?q=${encodeURIComponent(route.query ?? "")}`;
  if (route.name === "about") return "/about";
  if (route.name === "team") return "/team";
  if (route.name === "contact") return "/contact";
  if (route.name === "admin") return "/admin";
  if (route.name === "notFound") return "/404";
  return "/";
}

function parseRouteFromLocation(): AppRoute {
  if (typeof window === "undefined") return { name: "home" };

  const pathname = window.location.pathname.replace(/\/$/, "") || "/";
  const params = new URLSearchParams(window.location.search);

  if (pathname === "/") return { name: "home" };
  if (pathname === "/latest") return { name: "latest" };
  if (pathname.startsWith("/category/")) return { name: "category", slug: pathname.split("/")[2] };
  if (pathname.startsWith("/article/")) return { name: "article", articleSlug: pathname.split("/")[2] };
  if (pathname === "/search") return { name: "search", query: params.get("q") ?? "" };
  if (pathname === "/about") return { name: "about" };
  if (pathname === "/team") return { name: "team" };
  if (pathname === "/contact") return { name: "contact" };
  if (pathname === "/admin") return { name: "admin" };
  return { name: "notFound" };
}

function updateMetaTag(selector: string, attributeName: "name" | "property", attributeValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const parts = text.split(new RegExp(`(${escapeRegExp(query.trim())})`, "gi"));

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.trim().toLowerCase() ? (
          <mark key={`${part}-${index}`} className="rounded bg-sky-300/25 px-1 text-sky-100">
            {part}
          </mark>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  );
}

function RouteLink({
  route,
  onNavigate,
  children,
  className,
  ariaLabel,
}: {
  route: AppRoute;
  onNavigate: Navigate;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <a
      href={routeToPath(route)}
      aria-label={ariaLabel}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(route);
      }}
    >
      {children}
    </a>
  );
}

function AppShell({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromLocation());
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [articleList, setArticleList] = useState<Article[]>(seedArticles);
  const [comments, setComments] = useState<CommentRecord[]>(initialComments);
  const [session, setSession] = useState<AdminSession | null>(null);
  const [adminCategories, setAdminCategories] = useState<AdminCategory[]>(
    seedCategories.map((category) => ({ id: category.slug, name: category.name, slug: category.slug })),
  );
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>(initialAdminUsers);

  const activeArticle = useMemo(
    () => articleList.find((article) => article.slug === route.articleSlug),
    [articleList, route.articleSlug],
  );

  const navigate: Navigate = (nextRoute) => {
    setRoute(nextRoute);
    setMobileOpen(false);
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", routeToPath(nextRoute));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handlePopState = () => setRoute(parseRouteFromLocation());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  }, [isDark]);

  useEffect(() => {
    const pageTitle = activeArticle
      ? `${activeArticle.title} | Rozanama News`
      : route.name === "home"
        ? "Rozanama News | Independent journalism for a restless world"
        : `${route.name.charAt(0).toUpperCase()}${route.name.slice(1)} | Rozanama News`;
    const description = activeArticle
      ? activeArticle.excerpt
      : "Rozanama News delivers premium reporting across politics, technology, sports, world affairs, business, and culture.";

    document.title = pageTitle;
    updateMetaTag('meta[name="description"]', "name", "description", description);
    updateMetaTag('meta[property="og:title"]', "property", "og:title", pageTitle);
    updateMetaTag('meta[property="og:description"]', "property", "og:description", description);

    const structuredData = activeArticle
      ? {
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: activeArticle.title,
          image: [activeArticle.image],
          datePublished: activeArticle.createdAt,
          author: { "@type": "Person", name: activeArticle.author },
          publisher: { "@type": "NewsMediaOrganization", name: "Rozanama News" },
        }
      : {
          "@context": "https://schema.org",
          "@type": "NewsMediaOrganization",
          name: "Rozanama News",
          url: typeof window !== "undefined" ? window.location.origin : "https://rozanama.news",
        };
    let script = document.getElementById("rozanama-jsonld") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "rozanama-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(structuredData);
  }, [activeArticle, route.name]);

  function handleGlobalSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;
    navigate({ name: "search", query });
  }

  const page = (() => {
    if (route.name === "latest") return <LatestPage articles={articleList} onNavigate={navigate} />;
    if (route.name === "category") {
      const category = seedCategories.find((item) => item.slug === route.slug);
      if (!category) return <NotFoundPage onNavigate={navigate} />;
      return <CategoryPage category={category} articles={articleList} onNavigate={navigate} />;
    }
    if (route.name === "article") {
      if (!activeArticle) return <NotFoundPage onNavigate={navigate} />;
      return (
        <ArticlePage
          article={activeArticle}
          articles={articleList}
          comments={comments}
          setComments={setComments}
          onNavigate={navigate}
        />
      );
    }
    if (route.name === "search") {
      return <SearchPage query={route.query ?? ""} articles={articleList} onNavigate={navigate} />;
    }
    if (route.name === "about") return <AboutPage />;
    if (route.name === "team") return <TeamPage />;
    if (route.name === "contact") return <ContactPage />;
    if (route.name === "admin") {
      return (
        <AdminPage
          articles={articleList}
          setArticles={setArticleList}
          categories={adminCategories}
          setCategories={setAdminCategories}
          users={adminUsers}
          setUsers={setAdminUsers}
          session={session}
          setSession={setSession}
        />
      );
    }
    if (route.name === "notFound") return <NotFoundPage onNavigate={navigate} />;
    return <HomePage articles={articleList} onNavigate={navigate} />;
  })();

  return (
    <AppShell>
      <div className="min-h-screen bg-stone-50 text-slate-950 antialiased transition-colors dark:bg-[#080b12] dark:text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-sky-300 focus:px-4 focus:py-2 focus:text-slate-950"
        >
          Skip to content
        </a>
        <Navbar
          route={route}
          isDark={isDark}
          mobileOpen={mobileOpen}
          searchTerm={searchTerm}
          setMobileOpen={setMobileOpen}
          setIsDark={setIsDark}
          setSearchTerm={setSearchTerm}
          onSearch={handleGlobalSearch}
          onNavigate={navigate}
        />
        <main id="main-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${route.name}-${route.slug ?? ""}-${route.articleSlug ?? ""}-${route.query ?? ""}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              {page}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer onNavigate={navigate} />
      </div>
    </AppShell>
  );
}

function Navbar({
  route,
  isDark,
  mobileOpen,
  searchTerm,
  setMobileOpen,
  setIsDark,
  setSearchTerm,
  onSearch,
  onNavigate,
}: {
  route: AppRoute;
  isDark: boolean;
  mobileOpen: boolean;
  searchTerm: string;
  setMobileOpen: StateSetter<boolean>;
  setIsDark: StateSetter<boolean>;
  setSearchTerm: StateSetter<string>;
  onSearch: (event: FormEvent<HTMLFormElement>) => void;
  onNavigate: Navigate;
}) {
  const navItems: { label: string; route: AppRoute }[] = [
    { label: "Latest", route: { name: "latest" } },
    { label: "Politics", route: { name: "category", slug: "politics" } },
    { label: "Tech", route: { name: "category", slug: "tech" } },
    { label: "Sports", route: { name: "category", slug: "sports" } },
    { label: "World", route: { name: "category", slug: "world" } },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-950/10 bg-stone-50/86 backdrop-blur-xl dark:border-white/10 dark:bg-[#080b12]/78">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <RouteLink route={{ name: "home" }} onNavigate={onNavigate} className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-sky-300/40 bg-sky-300/10 font-serif text-xl font-black text-sky-300 transition group-hover:rotate-3">
            R
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-xl font-black tracking-tight dark:text-white">Rozanama</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">News</span>
          </span>
        </RouteLink>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <RouteLink
              key={item.label}
              route={item.route}
              onNavigate={onNavigate}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition hover:bg-slate-950/5 dark:hover:bg-white/10 ${
                routeToPath(route).startsWith(routeToPath(item.route))
                  ? "text-sky-500 dark:text-sky-300"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {item.label}
            </RouteLink>
          ))}
        </nav>

        <div className="hidden flex-1 justify-end gap-3 md:flex">
          <form onSubmit={onSearch} className="relative w-full max-w-xs">
            <label className="sr-only" htmlFor="global-search">
              Search Rozanama News
            </label>
            <input
              id="global-search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search news"
              className="w-full rounded-full border border-slate-950/10 bg-white/80 px-4 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-300/40 dark:border-white/10 dark:bg-white/8 dark:text-white"
            />
          </form>
          <button
            type="button"
            onClick={() => setIsDark((current) => !current)}
            className="rounded-full border border-slate-950/10 px-4 py-2 text-sm font-semibold transition hover:border-sky-400 dark:border-white/10"
          >
            {isDark ? "Light" : "Dark"}
          </button>
          <RouteLink route={{ name: "admin" }} onNavigate={onNavigate} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 dark:bg-white dark:text-slate-950">
            Admin
          </RouteLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((current) => !current)}
          className="rounded-full border border-slate-950/10 px-4 py-2 text-sm font-semibold dark:border-white/10 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          Menu
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-950/10 px-4 dark:border-white/10 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-3 py-4">
              <form onSubmit={onSearch} className="relative">
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search news"
                  className="w-full rounded-full border border-slate-950/10 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400 dark:border-white/10 dark:bg-white/8"
                />
              </form>
              {navItems.map((item) => (
                <RouteLink key={item.label} route={item.route} onNavigate={onNavigate} className="rounded-2xl px-3 py-3 text-sm font-semibold hover:bg-slate-950/5 dark:hover:bg-white/10">
                  {item.label}
                </RouteLink>
              ))}
              <div className="flex gap-3">
                <button type="button" onClick={() => setIsDark((current) => !current)} className="flex-1 rounded-full border border-slate-950/10 px-4 py-3 text-sm font-semibold dark:border-white/10">
                  {isDark ? "Light mode" : "Dark mode"}
                </button>
                <RouteLink route={{ name: "admin" }} onNavigate={onNavigate} className="flex-1 rounded-full bg-sky-400 px-4 py-3 text-center text-sm font-semibold text-slate-950">
                  Admin
                </RouteLink>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function HomePage({ articles, onNavigate }: { articles: Article[]; onNavigate: Navigate }) {
  return (
    <>
      <section className="relative -mt-[69px] flex min-h-[96svh] items-center overflow-hidden bg-slate-950 pt-[69px] text-white">
        <img
          src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=2200&q=82"
          alt="Editors reviewing a newsroom wall of breaking stories"
          className="absolute inset-0 h-full w-full object-cover opacity-46"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_32%,rgba(14,165,233,0.38),transparent_32%),linear-gradient(90deg,rgba(2,6,23,0.96),rgba(2,6,23,0.72)_42%,rgba(2,6,23,0.32))]" />
        <div className="absolute inset-y-0 right-0 hidden w-1/2 opacity-70 lg:block">
          <HeroCanvas />
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <h1 className="font-serif text-6xl font-black tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">Rozanama News</h1>
            <p className="mt-6 max-w-2xl text-3xl font-semibold leading-tight text-slate-100 sm:text-5xl">Independent journalism for a restless world.</p>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Premium reporting across power, technology, culture, sport, and global affairs. Built for fast reading, sharp context, and trust.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <RouteLink route={{ name: "latest" }} onNavigate={onNavigate} className={primaryButton}>
                Read latest news
              </RouteLink>
              <RouteLink route={{ name: "category", slug: "tech" }} onNavigate={onNavigate} className={secondaryButton}>
                Explore technology
              </RouteLink>
            </div>
          </motion.div>
        </div>
      </section>

      <BreakingTicker />
      <FeaturedSlider articles={articles.filter((article) => article.featured)} onNavigate={onNavigate} />
      <CategoryPreviews articles={articles} onNavigate={onNavigate} />
      <TrendingSection articles={articles} onNavigate={onNavigate} />
      <NewsletterSection />
    </>
  );
}

function BreakingTicker() {
  return (
    <section className="border-y border-slate-950/10 bg-white dark:border-white/10 dark:bg-white/[0.03]" aria-label="Breaking news ticker">
      <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-hidden px-4 py-4 sm:px-6 lg:px-8">
        <span className="shrink-0 rounded-full bg-red-500 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-white">Breaking</span>
        <div className="ticker-mask flex-1 overflow-hidden">
          <div className="ticker-track flex min-w-max gap-8 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {[...breakingNews, ...breakingNews].map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedSlider({ articles, onNavigate }: { articles: Article[]; onNavigate: Navigate }) {
  const [active, setActive] = useState(0);
  const current = articles[active] ?? seedArticles[0];

  useEffect(() => {
    const timer = window.setInterval(() => setActive((index) => (index + 1) % articles.length), 5500);
    return () => window.clearInterval(timer);
  }, [articles.length]);

  return (
    <section className="py-18 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-sky-500 dark:text-sky-300">Featured headlines</p>
          <AnimatePresence mode="wait">
            <motion.div key={current.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.32 }}>
              <h2 className="mt-4 max-w-2xl font-serif text-4xl font-black leading-tight tracking-tight sm:text-6xl">{current.title}</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">{current.excerpt}</p>
              <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                <span>{categoryName(current.category)}</span>
                <span aria-hidden="true">/</span>
                <span>{formatDate(current.createdAt)}</span>
                <span aria-hidden="true">/</span>
                <span>{current.readTime}</span>
              </div>
              <RouteLink route={{ name: "article", articleSlug: current.slug }} onNavigate={onNavigate} className={`${primaryButton} mt-8`}>
                Read full story
              </RouteLink>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-slate-900 shadow-2xl shadow-sky-950/20">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.image}
              src={current.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.02, opacity: 0 }}
              transition={{ duration: 0.55 }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex gap-2">
            {articles.map((article, index) => (
              <button
                key={article.id}
                type="button"
                aria-label={`Show featured story ${index + 1}`}
                onClick={() => setActive(index)}
                className={`h-1.5 flex-1 rounded-full transition ${index === active ? "bg-sky-300" : "bg-white/35 hover:bg-white/60"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryPreviews({ articles, onNavigate }: { articles: Article[]; onNavigate: Navigate }) {
  const previewCategories = seedCategories.filter((category) => ["politics", "tech", "sports", "world"].includes(category.slug));

  return (
    <section className="border-y border-slate-950/10 bg-slate-950 py-18 text-white dark:border-white/10 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-sky-300">Category briefing</p>
          <h2 className="mt-4 font-serif text-4xl font-black tracking-tight sm:text-5xl">Four desks, one editorial standard.</h2>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {previewCategories.map((category) => {
            const latest = articles.find((article) => article.category === category.slug);
            return (
              <article key={category.slug} className="group border-t border-white/15 pt-6">
                <RouteLink route={{ name: "category", slug: category.slug }} onNavigate={onNavigate} className="block transition duration-300 group-hover:[transform:perspective(900px)_rotateX(1deg)_rotateY(-1.5deg)_translateY(-2px)]">
                  <h3 className="font-serif text-3xl font-black text-white">{category.name}</h3>
                  <p className="mt-3 min-h-20 text-sm leading-6 text-slate-400">{category.description}</p>
                  {latest ? <p className="mt-6 text-base font-semibold leading-7 text-slate-100">{latest.title}</p> : null}
                  <span className="mt-5 inline-flex text-sm font-bold text-sky-300">View desk</span>
                </RouteLink>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TrendingSection({ articles, onNavigate }: { articles: Article[]; onNavigate: Navigate }) {
  const trending = [...articles].sort((a, b) => b.trendingScore - a.trendingScore).slice(0, 5);

  return (
    <section className="py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-sky-500 dark:text-sky-300">Trending now</p>
            <h2 className="mt-4 font-serif text-4xl font-black tracking-tight sm:text-5xl">Stories readers are following.</h2>
          </div>
          <RouteLink route={{ name: "latest" }} onNavigate={onNavigate} className="text-sm font-black uppercase tracking-[0.18em] text-sky-500 dark:text-sky-300">
            All latest
          </RouteLink>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {trending.map((article, index) => (
            <ArticleCard key={article.id} article={article} onNavigate={onNavigate} index={index + 1} compact={index > 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Get the morning brief in under five minutes.");

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(email.trim() ? "You are subscribed. Check your inbox for confirmation." : "Enter an email to subscribe.");
    if (email.trim()) setEmail("");
  }

  return (
    <section className="pb-18 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-t border-slate-950/10 pt-12 dark:border-white/10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h2 className="font-serif text-4xl font-black tracking-tight sm:text-5xl">The Rozanama Brief</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">A concise daily email with the stories that matter and the context behind them.</p>
          </div>
          <form onSubmit={subscribe} className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="min-h-13 flex-1 rounded-full border border-slate-950/10 bg-white px-5 py-3 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-300/40 dark:border-white/10 dark:bg-white/8"
            />
            <button type="submit" className={primaryButton}>
              Subscribe
            </button>
            <p className="text-sm text-slate-500 dark:text-slate-400 sm:basis-full">{status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function LatestPage({ articles, onNavigate }: { articles: Article[]; onNavigate: Navigate }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <PageWrap eyebrow="Latest News" title="Live newsroom feed" description="A fast, paginated stream of recent reporting across every Rozanama desk.">
      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="animate-pulse rounded-[1.6rem] border border-slate-950/10 p-4 dark:border-white/10">
              <div className="h-44 rounded-[1.2rem] bg-slate-200 dark:bg-white/10" />
              <div className="mt-5 h-4 w-24 rounded bg-slate-200 dark:bg-white/10" />
              <div className="mt-4 h-5 rounded bg-slate-200 dark:bg-white/10" />
              <div className="mt-3 h-5 w-4/5 rounded bg-slate-200 dark:bg-white/10" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, visibleCount).map((article, index) => (
              <ArticleCard key={article.id} article={article} onNavigate={onNavigate} index={index + 1} />
            ))}
          </div>
          {visibleCount < articles.length ? (
            <div className="mt-10 text-center">
              <button type="button" onClick={() => setVisibleCount((count) => count + 3)} className={primaryButton}>
                Load more stories
              </button>
            </div>
          ) : null}
        </>
      )}
    </PageWrap>
  );
}

function CategoryPage({ category, articles, onNavigate }: { category: Category; articles: Article[]; onNavigate: Navigate }) {
  const filtered = articles.filter((article) => article.category === category.slug);

  return (
    <PageWrap eyebrow="Category" title={category.name} description={category.description}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article, index) => (
          <ArticleCard key={article.id} article={article} onNavigate={onNavigate} index={index + 1} />
        ))}
      </div>
    </PageWrap>
  );
}

function ArticlePage({
  article,
  articles,
  comments,
  setComments,
  onNavigate,
}: {
  article: Article;
  articles: Article[];
  comments: CommentRecord[];
  setComments: StateSetter<CommentRecord[]>;
  onNavigate: Navigate;
}) {
  const articleComments = comments.filter((comment) => comment.articleId === article.id);
  const related = articles.filter((item) => item.category === article.category && item.id !== article.id).slice(0, 3);

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const user = String(data.get("user") ?? "").trim();
    const text = String(data.get("text") ?? "").trim();
    if (!user || !text) return;
    setComments((current) => [
      ...current,
      { id: `com-${Date.now()}`, articleId: article.id, user, text, createdAt: new Date().toISOString() },
    ]);
    form.reset();
  }

  return (
    <article className="pb-18 sm:pb-24">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <img src={article.image} alt="" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-32" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/78 to-slate-950/30" />
        <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-24 sm:px-6 sm:pt-32 lg:px-8">
          <RouteLink route={{ name: "category", slug: article.category }} onNavigate={onNavigate} className="text-sm font-black uppercase tracking-[0.22em] text-sky-300">
            {categoryName(article.category)}
          </RouteLink>
          <h1 className="mt-5 font-serif text-4xl font-black leading-tight tracking-tight sm:text-6xl">{article.title}</h1>
          <p className="mt-6 text-xl leading-8 text-slate-300">{article.excerpt}</p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-400">
            <span>By {article.author}</span>
            <span>{formatDate(article.createdAt)}</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-12 sm:px-6 lg:grid-cols-[minmax(0,760px)_320px] lg:px-8">
        <div>
          <div className="prose-news">
            {article.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <blockquote>
              Rozanama News verifies every major claim through primary documents, direct interviews, or multiple independent sources before publication.
            </blockquote>
            <p>
              Editors will continue updating this story as new filings, official briefings, or on-the-record responses become available.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-y border-slate-950/10 py-5 dark:border-white/10" aria-label="Share this article">
            <a className="rounded-full border border-slate-950/10 px-4 py-2 text-sm font-semibold hover:border-sky-400 dark:border-white/10" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`} target="_blank" rel="noreferrer">
              Share on X
            </a>
            <a className="rounded-full border border-slate-950/10 px-4 py-2 text-sm font-semibold hover:border-sky-400 dark:border-white/10" href={`https://www.linkedin.com/shareArticle?mini=true&title=${encodeURIComponent(article.title)}`} target="_blank" rel="noreferrer">
              Share on LinkedIn
            </a>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
              className="rounded-full border border-slate-950/10 px-4 py-2 text-sm font-semibold hover:border-sky-400 dark:border-white/10"
            >
              Copy link
            </button>
          </div>

          <section className="mt-12" aria-labelledby="comments-heading">
            <h2 id="comments-heading" className="font-serif text-3xl font-black">Comments</h2>
            <form onSubmit={submitComment} className="mt-6 grid gap-3 rounded-[1.4rem] border border-slate-950/10 p-4 dark:border-white/10">
              <label className="sr-only" htmlFor="comment-user">Name</label>
              <input id="comment-user" name="user" placeholder="Your name" className="rounded-2xl border border-slate-950/10 bg-white px-4 py-3 outline-none focus:border-sky-400 dark:border-white/10 dark:bg-white/8" />
              <label className="sr-only" htmlFor="comment-text">Comment</label>
              <textarea id="comment-text" name="text" placeholder="Join the discussion" rows={4} className="rounded-2xl border border-slate-950/10 bg-white px-4 py-3 outline-none focus:border-sky-400 dark:border-white/10 dark:bg-white/8" />
              <button type="submit" className={`${primaryButton} justify-self-start`}>Post comment</button>
            </form>
            <div className="mt-6 space-y-4">
              {articleComments.map((comment) => (
                <div key={comment.id} className="border-l-2 border-sky-300 pl-4">
                  <p className="font-semibold">{comment.user}</p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{comment.text}</p>
                  <p className="mt-2 text-xs text-slate-500">{formatDate(comment.createdAt)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-serif text-2xl font-black">Related articles</h2>
          <div className="mt-5 space-y-5">
            {related.map((item, index) => (
              <ArticleCard key={item.id} article={item} onNavigate={onNavigate} index={index + 1} compact />
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}

function SearchPage({ query, articles, onNavigate }: { query: string; articles: Article[]; onNavigate: Navigate }) {
  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? articles.filter((article) => [article.title, article.excerpt, article.author, categoryName(article.category), ...article.tags].join(" ").toLowerCase().includes(normalized))
    : [];

  return (
    <PageWrap eyebrow="Search" title={query ? `Results for "${query}"` : "Search Rozanama"} description="Find reporting by keyword, journalist, category, or topic.">
      {results.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((article, index) => (
            <SearchResultCard key={article.id} article={article} query={query} onNavigate={onNavigate} index={index + 1} />
          ))}
        </div>
      ) : (
        <div className="rounded-[1.6rem] border border-slate-950/10 p-8 text-slate-600 dark:border-white/10 dark:text-slate-300">
          {query ? "No results yet. Try a broader keyword." : "Use the global search field in the navigation bar to start."}
        </div>
      )}
    </PageWrap>
  );
}

function AboutPage() {
  return (
    <PageWrap eyebrow="About" title="Independent, useful, accountable." description="Rozanama News is built around public-interest reporting, fast context, and clear editorial standards.">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
          <p>
            Rozanama News is a digital newsroom covering politics, technology, sport, world affairs, business, and culture for readers who need clarity without noise.
          </p>
          <p>
            Our mission is to make consequential information accessible, verified, and timely. Our vision is a more informed public conversation grounded in facts and thoughtful analysis.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            ["Verification", "Primary documents and source checks before publication."],
            ["Independence", "Clear separation between editorial judgment and commercial work."],
            ["Accessibility", "Readable design, semantic markup, and responsive interfaces."],
          ].map(([title, text]) => (
            <div key={title} className="border-t border-slate-950/10 pt-5 dark:border-white/10">
              <h2 className="font-serif text-2xl font-black">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </PageWrap>
  );
}

function TeamPage() {
  return (
    <PageWrap eyebrow="Team" title="Journalists behind the desk" description="Specialist reporters and editors covering the stories that shape daily life.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {journalists.map((person) => (
          <article key={person.name} className="group overflow-hidden rounded-[1.6rem] border border-slate-950/10 bg-white transition duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.04]">
            <img src={person.image} alt={person.name} loading="lazy" className="h-72 w-full object-cover grayscale transition duration-500 group-hover:grayscale-0" />
            <div className="p-5">
              <h2 className="font-serif text-2xl font-black">{person.name}</h2>
              <p className="mt-1 text-sm font-semibold text-sky-500 dark:text-sky-300">{person.role}</p>
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{person.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </PageWrap>
  );
}

function ContactPage() {
  const [status, setStatus] = useState("Messages are delivered to the editorial inbox via Gmail SMTP on the production API.");

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    setStatus(name && email && message ? "Thanks. The newsroom will respond after reviewing your note." : "Please complete every field before sending.");
    if (name && email && message) form.reset();
  }

  return (
    <PageWrap eyebrow="Contact" title="Send a tip, question, or correction" description="Reach the newsroom securely and help us keep reporting accurate.">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={submitContact} className="grid gap-4 rounded-[1.8rem] border border-slate-950/10 bg-white p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <input name="name" placeholder="Name" className="rounded-2xl border border-slate-950/10 px-4 py-3 outline-none focus:border-sky-400 dark:border-white/10 dark:bg-white/8" />
          <input name="email" type="email" placeholder="Email" className="rounded-2xl border border-slate-950/10 px-4 py-3 outline-none focus:border-sky-400 dark:border-white/10 dark:bg-white/8" />
          <textarea name="message" placeholder="Message" rows={6} className="rounded-2xl border border-slate-950/10 px-4 py-3 outline-none focus:border-sky-400 dark:border-white/10 dark:bg-white/8" />
          <button type="submit" className={`${primaryButton} justify-self-start`}>Send message</button>
          <p className="text-sm text-slate-500 dark:text-slate-400">{status}</p>
        </form>
        <iframe
          title="Rozanama News newsroom map"
          loading="lazy"
          className="min-h-[420px] w-full rounded-[1.8rem] border border-slate-950/10 grayscale dark:border-white/10 dark:invert"
          src="https://www.openstreetmap.org/export/embed.html?bbox=67.000%2C24.830%2C67.080%2C24.890&layer=mapnik"
        />
      </div>
    </PageWrap>
  );
}

function AdminPage({
  articles,
  setArticles,
  categories,
  setCategories,
  users,
  setUsers,
  session,
  setSession,
}: {
  articles: Article[];
  setArticles: StateSetter<Article[]>;
  categories: AdminCategory[];
  setCategories: StateSetter<AdminCategory[]>;
  users: AdminUserRecord[];
  setUsers: StateSetter<AdminUserRecord[]>;
  session: AdminSession | null;
  setSession: StateSetter<AdminSession | null>;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingArticle = articles.find((article) => article.id === editingId);

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "");
    const password = String(data.get("password") ?? "");
    if (email === "admin@rozanama.news" && password === "password") {
      setSession({ name: "Admin Editor", token: "demo.jwt.token" });
      form.reset();
    }
  }

  function saveArticle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get("title") ?? "").trim();
    const excerpt = String(data.get("excerpt") ?? "").trim();
    const category = String(data.get("category") ?? "politics") as CategorySlug;
    if (!title || !excerpt) return;

    if (editingArticle) {
      setArticles((current) => current.map((article) => (article.id === editingArticle.id ? { ...article, title, excerpt, category } : article)));
      setEditingId(null);
    } else {
      setArticles((current) => [
        {
          id: `art-${Date.now()}`,
          slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
          title,
          excerpt,
          category,
          author: "Admin Editor",
          authorRole: "Editor",
          createdAt: new Date().toISOString(),
          readTime: "3 min read",
          image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1600&q=80",
          content: [excerpt, "This story was drafted inside the Rozanama admin workspace and is ready for editorial expansion."],
          trendingScore: 50,
          tags: [categoryName(category)],
        },
        ...current,
      ]);
    }
    form.reset();
  }

  function addCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = String(new FormData(form).get("name") ?? "").trim();
    if (!name) return;
    setCategories((current) => [...current, { id: `cat-${Date.now()}`, name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") }]);
    form.reset();
  }

  function addUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const role = String(data.get("role") ?? "journalist") as AdminUserRecord["role"];
    if (!name || !email) return;
    setUsers((current) => [...current, { id: `usr-${Date.now()}`, name, email, role }]);
    form.reset();
  }

  if (!session) {
    return (
      <PageWrap eyebrow="Protected" title="Admin dashboard" description="Use admin@rozanama.news and password for the local demo. Production uses JWT from the Express API.">
        <form onSubmit={login} className="mx-auto grid max-w-md gap-4 rounded-[1.8rem] border border-slate-950/10 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]">
          <input name="email" type="email" placeholder="Email" className="rounded-2xl border border-slate-950/10 px-4 py-3 outline-none focus:border-sky-400 dark:border-white/10 dark:bg-white/8" />
          <input name="password" type="password" placeholder="Password" className="rounded-2xl border border-slate-950/10 px-4 py-3 outline-none focus:border-sky-400 dark:border-white/10 dark:bg-white/8" />
          <button type="submit" className={primaryButton}>Login</button>
        </form>
      </PageWrap>
    );
  }

  return (
    <PageWrap eyebrow="Admin" title="Editorial operations" description="JWT-protected workspace for posts, categories, users, image uploads, and dashboard metrics.">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-500 dark:text-slate-400">Signed in as {session.name}</p>
        <button type="button" onClick={() => setSession(null)} className="rounded-full border border-slate-950/10 px-4 py-2 text-sm font-semibold dark:border-white/10">Logout</button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Total posts", articles.length],
          ["Categories", categories.length],
          ["Users", users.length],
        ].map(([label, value]) => (
          <div key={label} className="rounded-[1.4rem] border border-slate-950/10 p-5 dark:border-white/10">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-2 font-serif text-4xl font-black">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[1.6rem] border border-slate-950/10 p-5 dark:border-white/10">
          <h2 className="font-serif text-3xl font-black">Articles CRUD</h2>
          <form onSubmit={saveArticle} className="mt-5 grid gap-3">
            <input name="title" defaultValue={editingArticle?.title} placeholder="Article title" className="rounded-2xl border border-slate-950/10 px-4 py-3 dark:border-white/10 dark:bg-white/8" />
            <textarea name="excerpt" defaultValue={editingArticle?.excerpt} placeholder="Excerpt" rows={3} className="rounded-2xl border border-slate-950/10 px-4 py-3 dark:border-white/10 dark:bg-white/8" />
            <select name="category" defaultValue={editingArticle?.category ?? "politics"} className="rounded-2xl border border-slate-950/10 px-4 py-3 dark:border-white/10 dark:bg-white/8">
              {seedCategories.map((category) => (
                <option key={category.slug} value={category.slug}>{category.name}</option>
              ))}
            </select>
            <button type="submit" className={`${primaryButton} justify-self-start`}>{editingArticle ? "Update article" : "Create article"}</button>
          </form>
          <div className="mt-6 space-y-3">
            {articles.slice(0, 5).map((article) => (
              <div key={article.id} className="flex flex-col justify-between gap-3 border-t border-slate-950/10 pt-3 dark:border-white/10 sm:flex-row sm:items-center">
                <p className="font-semibold">{article.title}</p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setEditingId(article.id)} className="rounded-full border border-slate-950/10 px-3 py-1 text-xs font-semibold dark:border-white/10">Edit</button>
                  <button type="button" onClick={() => setArticles((current) => current.filter((item) => item.id !== article.id))} className="rounded-full border border-red-400/40 px-3 py-1 text-xs font-semibold text-red-500">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-8">
          <section className="rounded-[1.6rem] border border-slate-950/10 p-5 dark:border-white/10">
            <h2 className="font-serif text-3xl font-black">Categories</h2>
            <form onSubmit={addCategory} className="mt-5 flex gap-3">
              <input name="name" placeholder="Category name" className="min-w-0 flex-1 rounded-full border border-slate-950/10 px-4 py-3 dark:border-white/10 dark:bg-white/8" />
              <button type="submit" className={primaryButton}>Add</button>
            </form>
            <div className="mt-5 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button key={category.id} type="button" onClick={() => setCategories((current) => current.filter((item) => item.id !== category.id))} className="rounded-full border border-slate-950/10 px-3 py-2 text-sm dark:border-white/10">
                  {category.name}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[1.6rem] border border-slate-950/10 p-5 dark:border-white/10">
            <h2 className="font-serif text-3xl font-black">Users</h2>
            <form onSubmit={addUser} className="mt-5 grid gap-3">
              <input name="name" placeholder="Name" className="rounded-2xl border border-slate-950/10 px-4 py-3 dark:border-white/10 dark:bg-white/8" />
              <input name="email" type="email" placeholder="Email" className="rounded-2xl border border-slate-950/10 px-4 py-3 dark:border-white/10 dark:bg-white/8" />
              <select name="role" className="rounded-2xl border border-slate-950/10 px-4 py-3 dark:border-white/10 dark:bg-white/8">
                <option value="journalist">Journalist</option>
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
              </select>
              <button type="submit" className={`${primaryButton} justify-self-start`}>Create user</button>
            </form>
            <div className="mt-5 space-y-3">
              {users.map((user) => (
                <div key={user.id} className="flex items-center justify-between border-t border-slate-950/10 pt-3 text-sm dark:border-white/10">
                  <span>{user.name} - {user.role}</span>
                  <button type="button" onClick={() => setUsers((current) => current.filter((item) => item.id !== user.id))} className="font-semibold text-red-500">Remove</button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageWrap>
  );
}

function NotFoundPage({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section className="relative min-h-[78vh] overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 opacity-65">
        <NotFoundCanvas />
      </div>
      <div className="relative mx-auto flex min-h-[78vh] max-w-4xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.28em] text-sky-300">404 signal lost</p>
        <h1 className="mt-5 font-serif text-6xl font-black tracking-tight sm:text-8xl">Page not found</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">The story may have moved, been archived, or never made it past the assignment desk.</p>
        <RouteLink route={{ name: "home" }} onNavigate={onNavigate} className={`${primaryButton} mt-8`}>Return home</RouteLink>
      </div>
    </section>
  );
}

function PageWrap({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-sky-500 dark:text-sky-300">{eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl font-black leading-tight tracking-tight sm:text-7xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{description}</p>
        </header>
        {children}
      </div>
    </section>
  );
}

function ArticleCard({ article, onNavigate, index, compact = false }: { article: Article; onNavigate: Navigate; index: number; compact?: boolean }) {
  return (
    <article className={`group ${compact ? "lg:col-span-1" : index === 1 ? "lg:col-span-2" : ""}`}>
      <RouteLink
        route={{ name: "article", articleSlug: article.slug }}
        onNavigate={onNavigate}
        className="block h-full overflow-hidden rounded-[1.6rem] border border-slate-950/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-950/10 hover:[transform:perspective(900px)_rotateX(1deg)_rotateY(-1deg)_translateY(-4px)] dark:border-white/10 dark:bg-white/[0.04]"
      >
        <img src={article.image} alt="" loading="lazy" className={`${compact ? "h-36" : index === 1 ? "h-72" : "h-48"} w-full object-cover transition duration-500 group-hover:scale-105`} />
        <div className="p-5">
          <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.16em] text-sky-500 dark:text-sky-300">
            <span>{categoryName(article.category)}</span>
            <span className="text-slate-400">{formatDate(article.createdAt)}</span>
          </div>
          <h3 className={`${compact ? "text-xl" : "text-2xl"} mt-3 font-serif font-black leading-tight tracking-tight`}>{article.title}</h3>
          {!compact ? <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{article.excerpt}</p> : null}
          <p className="mt-5 text-sm font-semibold text-slate-500 dark:text-slate-400">{article.author} / {article.readTime}</p>
        </div>
      </RouteLink>
    </article>
  );
}

function SearchResultCard({ article, query, onNavigate, index }: { article: Article; query: string; onNavigate: Navigate; index: number }) {
  return (
    <article>
      <RouteLink route={{ name: "article", articleSlug: article.slug }} onNavigate={onNavigate} className="block h-full rounded-[1.6rem] border border-slate-950/10 bg-white p-5 transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.04]">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-sky-500 dark:text-sky-300">{index.toString().padStart(2, "0")} / {categoryName(article.category)}</p>
        <h2 className="mt-4 font-serif text-2xl font-black leading-tight">
          <Highlight text={article.title} query={query} />
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          <Highlight text={article.excerpt} query={query} />
        </p>
      </RouteLink>
    </article>
  );
}

function Footer({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <footer className="border-t border-slate-950/10 bg-white py-10 dark:border-white/10 dark:bg-[#080b12]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div>
          <p className="font-serif text-3xl font-black">Rozanama News</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Independent journalism, responsive technology, accountable reporting.</p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm font-semibold text-slate-600 dark:text-slate-300" aria-label="Footer navigation">
          {[
            ["About", { name: "about" }],
            ["Team", { name: "team" }],
            ["Contact", { name: "contact" }],
            ["Admin", { name: "admin" }],
          ].map(([label, nextRoute]) => (
            <RouteLink key={label as string} route={nextRoute as AppRoute} onNavigate={onNavigate} className="hover:text-sky-500">
              {label as string}
            </RouteLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}