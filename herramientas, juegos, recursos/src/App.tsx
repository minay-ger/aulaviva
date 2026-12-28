import React, { useEffect, useMemo, useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Command,
  Heart,
  Layers,
  Moon,
  Play,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Zap,
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  CATEGORY_META,
  DOOR_CONFIG,
  RESOURCE_ARTICLES,
  UI_COPY,
  type AgeGroup,
  type BuiltInId,
  type CatalogItem,
  type DoorKey,
  type Lang,
} from './data/catalog';
import { BrandMark, DoorIcon, ToolIcon } from './components/IconBadge';
import { StudioModal } from './components/StudioModal';
import { CommandPalette } from './components/CommandPalette';
import { ResourceModal } from './components/ResourceModal';
import {
  AccessibilityDrawer,
  DEFAULT_A11Y,
  ReadingRuler,
  type A11yPrefs,
} from './components/AccessibilityDrawer';

type FilterTab = 'all' | 'tools' | 'games' | 'simulations' | 'favorites';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('aulaviva.lang');
      if (saved === 'es' || saved === 'en' || saved === 'fr') return saved;
    } catch {
      // ignore
    }
    return 'es';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark') {
      return 'dark';
    }
    return 'light';
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('aulaviva.favs');
      return raw ? JSON.parse(raw) : ['sopa-de-letras', 'balanza-numerica'];
    } catch {
      return ['sopa-de-letras', 'balanza-numerica'];
    }
  });

  const [a11y, setA11y] = useState<A11yPrefs>(() => {
    try {
      const raw = localStorage.getItem('aulaviva.a11y');
      return raw ? { ...DEFAULT_A11Y, ...JSON.parse(raw) } : DEFAULT_A11Y;
    } catch {
      return DEFAULT_A11Y;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [selectedDoor, setSelectedDoor] = useState<DoorKey | null>(null);
  const [selectedAge, setSelectedAge] = useState<AgeGroup>('all');
  const [activeTool, setActiveTool] = useState<BuiltInId | null>(null);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  // Sync theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('aulaviva.theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Sync language
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('aulaviva.lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Sync favorites
  useEffect(() => {
    try {
      localStorage.setItem('aulaviva.favs', JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  // Sync accessibility prefs
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-scale', String(a11y.scale));
    root.classList.toggle('a11y-spacing', a11y.spacing);
    root.classList.toggle('a11y-legible', a11y.legible);
    root.classList.toggle('a11y-contrast', a11y.contrast);
    root.classList.toggle('a11y-reduced', a11y.reduced);
    try {
      localStorage.setItem('aulaviva.a11y', JSON.stringify(a11y));
    } catch {
      // ignore
    }
  }, [a11y]);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const openCatalogItem = (item: CatalogItem) => {
    if (item.builtInId) {
      setActiveTool(item.builtInId);
    } else if (item.resourceId) {
      setActiveArticleId(item.resourceId);
    }
  };

  const jumpToCatalog = (door: DoorKey) => {
    if (door === 'resources') {
      document.getElementById('recursos')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setSelectedDoor(door);
    if (door === 'tools' || door === 'games' || door === 'simulations') {
      setActiveTab(door);
    } else {
      setActiveTab('all');
    }
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      if (activeTab === 'favorites' && !favorites.includes(item.id)) return false;
      if (activeTab === 'tools' && item.door !== 'tools') return false;
      if (activeTab === 'games' && item.door !== 'games') return false;
      if (activeTab === 'simulations' && item.door !== 'simulations') return false;
      if (selectedDoor && activeTab === 'all' && item.door !== selectedDoor) return false;
      if (selectedAge !== 'all' && !item.ageGroups.includes(selectedAge)) return false;
      if (q) {
        const hay = [item.title[lang], item.description[lang], ...item.tags].join(' ').toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [activeTab, selectedDoor, selectedAge, searchQuery, favorites, lang]);

  const heroSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATALOG_ITEMS.filter((i) => i.builtInId).slice(0, 5);
    return CATALOG_ITEMS.filter((i) => {
      const hay = [i.title[lang], i.description[lang], ...i.tags].join(' ').toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [searchQuery, lang]);

  const activeArticle = useMemo(
    () => RESOURCE_ARTICLES.find((a) => a.id === activeArticleId) || null,
    [activeArticleId]
  );

  const resetFilters = () => {
    setActiveTab('all');
    setSelectedDoor(null);
    setSelectedAge('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:border-2 focus:border-[var(--edge)] focus:bg-[var(--card)] focus:px-4 focus:py-2 focus:font-black"
      >
        {UI_COPY.skip[lang]}
      </a>

      <ReadingRuler active={a11y.ruler} />

      {/* Sticky Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--head-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1220px] items-center gap-3 px-4 sm:px-6">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              resetFilters();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex-none"
            aria-label="AulaViva inicio"
          >
            <BrandMark />
          </a>

          <nav className="ml-2 hidden items-center gap-1 lg:flex" aria-label="Primary">
            {DOOR_CONFIG.map((door) => (
              <button
                key={door.key}
                type="button"
                onClick={() => jumpToCatalog(door.key)}
                className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-1.5 font-display text-[17px] leading-none transition cursor-pointer ${
                  selectedDoor === door.key || activeTab === door.key
                    ? 'border-[var(--edge)] bg-[var(--card)] shadow-[0_2px_0_var(--edge)]'
                    : 'border-transparent hover:bg-[var(--line)]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[var(--edge)]"
                  style={{ backgroundColor: door.color }}
                />
                {door.label[lang]}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            {/* Cmd+K Search Trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 rounded-full border-2 border-[var(--line-2)] bg-[var(--card)] px-3.5 py-1.5 text-sm font-extrabold text-[var(--ink-soft)] transition hover:border-[var(--edge)] hover:text-[var(--ink)] sm:inline-flex cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>{UI_COPY.searchBtn[lang]}</span>
              <kbd className="inline-flex items-center gap-0.5 rounded-md border border-[var(--line-2)] bg-[var(--bg)] px-1.5 py-0.5 text-[11px] font-black">
                <Command className="h-3 w-3" />K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--line-2)] bg-[var(--card)] hover:border-[var(--edge)] sm:hidden cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Favorites quick filter */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('favorites');
                setSelectedDoor(null);
                document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex h-10 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border-2 border-[var(--line-2)] bg-[var(--card)] px-3.5 text-xs font-black transition hover:border-[var(--edge)] hover:bg-[var(--hl)] hover:text-[#1B2447] cursor-pointer"
              aria-label={UI_COPY.favorites[lang]}
            >
              <Star className="h-4 w-4 fill-[#FFC83D] text-[#1B2447]" />
              <span className="hidden md:inline">{UI_COPY.favorites[lang]}</span>
              <span className="rounded-full bg-[var(--edge)] px-1.5 py-0.5 text-[10px] leading-none text-white">
                {favorites.length}
              </span>
            </button>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--line-2)] bg-[var(--card)] transition hover:border-[var(--edge)] cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#FFC83D]" />
              ) : (
                <Moon className="h-4 w-4 text-[#8A5CF6]" />
              )}
            </button>

            {/* Language menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                className="flex h-10 items-center rounded-full border-2 border-[var(--line-2)] bg-[var(--card)] px-3 text-xs font-black uppercase transition hover:border-[var(--edge)] cursor-pointer"
                aria-expanded={langMenuOpen}
              >
                {lang.toUpperCase()}
              </button>
              {langMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)} />
                  <div className="absolute right-0 top-[calc(100%+8px)] z-20 min-w-[130px] rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--card)] p-1.5 shadow-[0_5px_0_var(--edge)]">
                    {(
                      [
                        ['es', 'Español'],
                        ['en', 'English'],
                        ['fr', 'Français'],
                      ] as [Lang, string][]
                    ).map(([code, lbl]) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setLang(code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-black cursor-pointer ${
                          lang === code
                            ? 'bg-[var(--edge)] text-[var(--sun)]'
                            : 'hover:bg-[var(--hl)] hover:text-[#1B2447]'
                        }`}
                      >
                        <span>{lbl}</span>
                        <span>{code.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* HERO SECTION */}
        <section id="inicio" className="relative isolate overflow-hidden pb-10 pt-8 sm:pt-12">
          <div className="hero-grid-bg pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

          <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
            <div className="mx-auto max-w-5xl text-center">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border-2 border-[var(--edge)] bg-[var(--card)] px-3.5 py-1 text-xs font-black text-[var(--ink)] shadow-[0_2px_0_var(--edge)]">
                <ShieldCheck className="h-4 w-4 text-[#1FAF7A]" />
                <span>{UI_COPY.reaBadge[lang]}</span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,5vw,3.9rem)] leading-[1.06] text-[var(--ink)]">
                <span className="stroke-title text-[#FF8A1F]">{UI_COPY.heroTitleStart[lang]}</span>{' '}
                <span className="stroke-title text-[#8A5CF6]">{UI_COPY.heroTitleMid1[lang]}</span>{' '}
                <span>{UI_COPY.heroTitleAnd[lang]}</span>{' '}
                <span className="stroke-title text-[#2F8CFF]">{UI_COPY.heroTitleMid2[lang]}</span>
                <br />
                <span>{UI_COPY.heroTitleEnd[lang]}</span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base font-bold text-[var(--ink-soft)] sm:text-lg">
                {UI_COPY.heroLead[lang]}
              </p>

              {/* Big Instant Search */}
              <div className="relative mx-auto mt-7 max-w-2xl">
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-5 h-5 w-5 text-[var(--ink)]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={UI_COPY.heroPlaceholder[lang]}
                    aria-label={UI_COPY.heroPlaceholder[lang]}
                    className="w-full rounded-full border-[3.5px] border-[var(--edge)] bg-[var(--card)] py-4 pl-14 pr-20 text-base font-extrabold text-[var(--ink)] shadow-[0_5px_0_var(--edge)] outline-none placeholder:text-[var(--ink-soft)] focus:ring-4 focus:ring-[var(--sun)]/45 sm:text-lg"
                  />
                  <button
                    type="button"
                    onClick={() => setPaletteOpen(true)}
                    className="absolute right-3 hidden items-center gap-1 rounded-full border-2 border-[var(--line-2)] bg-[var(--bg)] px-2.5 py-1 text-xs font-black text-[var(--ink-soft)] hover:border-[var(--edge)] sm:inline-flex cursor-pointer"
                  >
                    ⌘K
                  </button>
                </div>

                {/* Live suggestion popover */}
                {searchFocused && heroSuggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-3xl border-[3px] border-[var(--edge)] bg-[var(--card)] p-2 text-left shadow-[0_8px_0_var(--edge)]">
                    {heroSuggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          openCatalogItem(item);
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 transition hover:bg-[var(--hl)] hover:text-[#1B2447] cursor-pointer"
                      >
                        <span
                          className="flex h-9 w-9 flex-none items-center justify-center rounded-xl border-2 border-[var(--edge)] text-white"
                          style={{ backgroundColor: item.color }}
                        >
                          <ToolIcon icon={item.icon} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-black">{item.title[lang]}</div>
                          <div className="truncate text-xs font-semibold opacity-70">{item.ages} · {CATEGORY_META[item.category].label[lang]}</div>
                        </div>
                        <ChevronRight className="h-4 w-4 flex-none opacity-60" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <p className="mt-3.5 text-xs font-extrabold tracking-wide text-[var(--ink-soft)] sm:text-sm">
                {UI_COPY.trustLine[lang]}
              </p>

              {/* Quick launch pills */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {(
                  [
                    ['word-search', lang === 'es' ? 'Sopa de letras' : lang === 'fr' ? 'Mots mêlés' : 'Word search', '#FF8A1F'],
                    ['math-worksheets', lang === 'es' ? 'Fichas de cálculo' : lang === 'fr' ? 'Calcul' : 'Math sheets', '#2F8CFF'],
                    ['handwriting', lang === 'es' ? 'Caligrafía' : lang === 'fr' ? 'Écriture' : 'Handwriting', '#FF5FA2'],
                    ['hanoi', lang === 'es' ? 'Torres de Hanói' : lang === 'fr' ? 'Hanoï' : 'Hanoi', '#8A5CF6'],
                    ['balance', lang === 'es' ? 'Balanza numérica' : lang === 'fr' ? 'Balance' : 'Balance sim', '#14A3B8'],
                  ] as [BuiltInId, string, string][]
                ).map(([id, label, color]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTool(id)}
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--edge)] bg-[var(--card)] px-3 py-1 text-xs font-black transition hover:-translate-y-0.5 hover:bg-[var(--hl)] hover:text-[#1B2447] cursor-pointer"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* 5 Vibrant Glossy Door Cards — Completely unobstructed above the fold! */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {DOOR_CONFIG.map((door) => (
                <div key={door.key} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => jumpToCatalog(door.key)}
                    style={{
                      background: `linear-gradient(180deg, ${door.color} 0%, ${door.colorDark} 100%)`,
                    }}
                    className="door-card flex-1 px-4 pb-5 pt-6"
                  >
                    <span className="door-emblem mb-3 flex h-[74px] w-[74px] items-center justify-center rounded-3xl border-[3px] border-[var(--edge)] bg-white text-[#1B2447] shadow-[0_4px_0_var(--edge)]">
                      <DoorIcon door={door.key} className="h-9 w-9" />
                    </span>
                    <span className="font-display text-2xl leading-tight stroke-sm">
                      {door.label[lang]}
                    </span>
                    <span className="mt-1 text-xs font-extrabold leading-snug text-white/95">
                      {door.subtitle[lang]}
                    </span>
                  </button>

                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-extrabold text-[var(--ink-soft)]">
                    {door.shortcuts.map((sc, i) => (
                      <React.Fragment key={sc.en}>
                        {i > 0 && <span className="opacity-40">·</span>}
                        <button
                          type="button"
                          onClick={() => jumpToCatalog(door.key)}
                          className="border-b-2 pb-0.5 transition hover:text-[var(--ink)] cursor-pointer"
                          style={{ borderBottomColor: `${door.color}88` }}
                        >
                          {sc[lang]}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REA Analysis Transparency Strip */}
        <section className="mx-auto max-w-[1220px] px-4 py-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 rounded-[26px] border-[3px] border-[var(--edge)] bg-[var(--card)] p-5 shadow-[0_5px_0_var(--edge)] md:flex-row md:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl border-[3px] border-[var(--edge)] bg-[#E6FAF2] text-[#0B7A53]">
                <Zap className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-display text-xl sm:text-2xl leading-tight text-[var(--ink)]">
                  {UI_COPY.auditBannerTitle[lang]}
                </h2>
                <p className="mt-1 max-w-2xl text-sm font-bold text-[var(--ink-soft)]">
                  {UI_COPY.auditBannerDesc[lang]}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0B7A53] bg-[#D1FAE5] px-3 py-1 text-xs font-black text-[#065F46]">
                <CheckCircle2 className="h-3.5 w-3.5" /> 7 Apps integradas
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1F63E0] bg-[#DBEAFE] px-3 py-1 text-xs font-black text-[#1E3A8A]">
                <Printer className="h-3.5 w-3.5" /> PDF A4 limpio
              </span>
            </div>
          </div>
        </section>

        {/* INTERACTIVE CATALOG & STUDIO */}
        <section id="catalogo" className="mx-auto max-w-[1220px] scroll-mt-20 px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl leading-none text-[var(--ink)]">
                {UI_COPY.studioHeading[lang]}
              </h2>
              <p className="mt-2 text-sm font-bold text-[var(--ink-soft)] sm:text-base">
                {UI_COPY.studioSub[lang]}
              </p>
            </div>

            {/* Filter Age Group */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', '3-5', '6-8', '9-12', '12+'] as AgeGroup[]).map((age) => (
                <button
                  key={age}
                  type="button"
                  onClick={() => setSelectedAge(age)}
                  className={`rounded-full border-2 px-3 py-1 text-xs font-black transition cursor-pointer ${
                    selectedAge === age
                      ? 'border-[var(--edge)] bg-[var(--sun)] text-[#1B2447] shadow-[0_2px_0_var(--edge)]'
                      : 'border-[var(--line-2)] bg-[var(--card)] text-[var(--ink-soft)] hover:border-[var(--edge)] hover:text-[var(--ink)]'
                  }`}
                >
                  {age === 'all' ? UI_COPY.ageAll[lang] : `${age} años`}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mb-6 flex flex-wrap items-center gap-2 border-b-[3px] border-dashed border-[var(--line-2)] pb-4">
            {(
              [
                ['all', UI_COPY.filterAll[lang]],
                ['tools', UI_COPY.filterGenerators[lang]],
                ['games', UI_COPY.filterGames[lang]],
                ['simulations', UI_COPY.filterSims[lang]],
                ['favorites', `${UI_COPY.filterFavs[lang]} (${favorites.length})`],
              ] as [FilterTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setActiveTab(key);
                  setSelectedDoor(null);
                }}
                aria-pressed={activeTab === key}
                className={`btn-sticker px-4 py-2 text-xs sm:text-sm ${
                  activeTab === key
                    ? 'bg-[var(--edge)] text-[var(--sun)]'
                    : 'bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--hl)] hover:text-[#1B2447]'
                }`}
              >
                {key === 'favorites' && <Star className="h-3.5 w-3.5 fill-[#FFC83D] text-[#FFC83D]" />}
                {label}
              </button>
            ))}

            {(selectedDoor || selectedAge !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto inline-flex items-center gap-1 text-xs font-black text-[#FF4D5E] hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {UI_COPY.resetFilters[lang]}
              </button>
            )}
          </div>

          {/* Cards Grid */}
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-3xl border-[3px] border-dashed border-[var(--line-2)] bg-[var(--card)] p-12 text-center">
              <p className="font-display text-2xl text-[var(--ink-soft)]">{UI_COPY.noResults[lang]}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-sticker bg-[var(--sun)] px-5 py-2 text-sm text-[#1B2447]"
              >
                {UI_COPY.resetFilters[lang]}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const isFav = favorites.includes(item.id);
                const catMeta = CATEGORY_META[item.category];
                return (
                  <div
                    key={item.id}
                    className="tool-card group overflow-hidden p-5"
                    style={
                      {
                        borderColor: item.color,
                        ['--card-shadow' as string]: item.color,
                      } as React.CSSProperties
                    }
                  >
                    <div className="mb-3.5 flex items-start justify-between gap-3">
                      <span
                        className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl border-[3px] border-[var(--edge)] text-white shadow-[0_3px_0_var(--edge)] transition-transform group-hover:scale-105 group-hover:-rotate-3"
                        style={{ backgroundColor: item.color }}
                      >
                        <ToolIcon icon={item.icon} className="h-7 w-7" />
                      </span>

                      <div className="flex items-center gap-1.5">
                        {item.isNew && (
                          <span className="rounded-full border-2 border-[var(--edge)] bg-[var(--sun)] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#1B2447]">
                            {lang === 'es' ? 'Nuevo' : lang === 'fr' ? 'Nouveau' : 'New'}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleFavorite(item.id)}
                          aria-label={isFav ? UI_COPY.savedTip[lang] : UI_COPY.saveTip[lang]}
                          aria-pressed={isFav}
                          className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition cursor-pointer ${
                            isFav
                              ? 'border-[var(--edge)] bg-[var(--sun)] text-[#1B2447]'
                              : 'border-[var(--line-2)] bg-[var(--bg)] text-[var(--ink-soft)] hover:border-[var(--edge)] hover:text-[var(--ink)]'
                          }`}
                        >
                          <Star className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <div className="mb-2 flex flex-wrap items-center gap-1.5 text-[11px] font-black uppercase tracking-wide">
                      <span
                        className="rounded-full px-2.5 py-0.5"
                        style={{
                          backgroundColor: `${catMeta.color}22`,
                          color: catMeta.color,
                        }}
                      >
                        {catMeta.label[lang]}
                      </span>
                      <span className="rounded-full border border-[var(--line-2)] bg-[var(--bg)] px-2 py-0.5 text-[var(--ink-soft)]">
                        {item.ages}
                      </span>
                      {item.badge && (
                        <span className="rounded-full border border-[#0B7A53]/40 bg-[#D1FAE5] px-2 py-0.5 text-[#065F46]">
                          {item.badge[lang]}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl leading-tight text-[var(--ink)]">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm font-bold leading-snug text-[var(--ink-soft)]">
                      {item.description[lang]}
                    </p>

                    <button
                      type="button"
                      onClick={() => openCatalogItem(item)}
                      className="btn-sticker mt-5 w-full py-2.5 text-sm text-white"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.builtInId ? (
                        <>
                          <Play className="h-4 w-4 fill-current" />
                          {UI_COPY.openBtn[lang]}
                        </>
                      ) : (
                        <>
                          {UI_COPY.readBtn[lang]}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* FEATURED SPOTLIGHT */}
        <section className="mx-auto max-w-[1220px] px-4 py-8 sm:px-6">
          <h2 className="mb-5 font-display text-3xl sm:text-4xl leading-none text-[var(--ink)]">
            {UI_COPY.spotlightHeading[lang]}
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Spotlight 1 */}
            <div className="flex flex-col overflow-hidden rounded-[26px] border-[3.5px] border-[#8A5CF6] bg-[var(--card)] shadow-[0_6px_0_#6D28D9]">
              <div className="relative flex h-44 items-center justify-center overflow-hidden border-b-[3px] border-[var(--edge)] bg-gradient-to-br from-[#8A5CF6] via-[#6366F1] to-[#2F8CFF] p-6">
                <div className="flex items-end gap-2">
                  {[92, 72, 54, 38].map((w, i) => (
                    <div
                      key={w}
                      style={{ width: w, height: 22 }}
                      className={`rounded-lg border-[3px] border-[#1B2447] shadow-[0_3px_0_#1B2447] ${
                        i === 0 ? 'bg-[#FF4D5E]' : i === 1 ? 'bg-[#FF8A1F]' : i === 2 ? 'bg-[#FFC83D]' : 'bg-[#1FAF7A]'
                      }`}
                    />
                  ))}
                </div>
                <span className="absolute left-4 top-4 rounded-full border-2 border-[#1B2447] bg-[var(--sun)] px-3 py-0.5 text-xs font-black text-[#1B2447]">
                  {lang === 'es' ? 'Pizarra digital' : lang === 'fr' ? 'Tableau interactif' : 'Whiteboard ready'}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl sm:text-3xl leading-tight">
                  {lang === 'es'
                    ? 'Torres de Hanói en clase'
                    : lang === 'fr'
                    ? 'Tours de Hanoï en classe'
                    : 'Towers of Hanoi Challenge'}
                </h3>
                <p className="mt-2 flex-1 text-sm font-bold text-[var(--ink-soft)]">
                  {lang === 'es'
                    ? 'Trabaja estrategia, secuencias y potencias de dos con 3 a 6 discos, botón deshacer y meta de movimientos óptimos.'
                    : lang === 'fr'
                    ? 'Travaillez la logique et la planification de 3 à 6 disques avec annulation et objectif optimal.'
                    : 'Explore logic, sequencing and recursion with 3–6 disks, undo history and optimal move tracking.'}
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTool('hanoi')}
                    className="btn-sticker bg-[#8A5CF6] px-5 py-2.5 text-sm text-white"
                  >
                    <Layers className="h-4 w-4" />
                    {lang === 'es' ? 'Jugar ahora' : lang === 'fr' ? 'Jouer' : 'Play now'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveArticleId('guia-robotica')}
                    className="btn-sticker bg-[var(--card)] px-5 py-2.5 text-sm text-[var(--ink)]"
                  >
                    {UI_COPY.readBtn[lang]}
                  </button>
                </div>
              </div>
            </div>

            {/* Spotlight 2 */}
            <div className="flex flex-col overflow-hidden rounded-[26px] border-[3.5px] border-[#14A3B8] bg-[var(--card)] shadow-[0_6px_0_#0E7490]">
              <div className="relative flex h-44 items-center justify-center overflow-hidden border-b-[3px] border-[var(--edge)] bg-gradient-to-br from-[#14A3B8] via-[#0EA5E9] to-[#1FAF7A] p-6">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border-[3px] border-[#1B2447] bg-[#2F8CFF] font-display text-2xl text-white shadow-[0_4px_0_#1B2447]">
                    5+3
                  </span>
                  <span className="font-display text-4xl text-white stroke-sm">=</span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border-[3px] border-[#1B2447] bg-[#FF8A1F] font-display text-2xl text-white shadow-[0_4px_0_#1B2447]">
                    4+4
                  </span>
                </div>
                <span className="absolute left-4 top-4 rounded-full border-2 border-[#1B2447] bg-white px-3 py-0.5 text-xs font-black text-[#1B2447]">
                  {lang === 'es' ? 'Simulación física' : lang === 'fr' ? 'Simulation physique' : 'Physics simulation'}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl sm:text-3xl leading-tight">
                  {lang === 'es'
                    ? 'Balanza numérica interactiva'
                    : lang === 'fr'
                    ? 'Balance numérique interactive'
                    : 'Interactive Number Balance'}
                </h3>
                <p className="mt-2 flex-1 text-sm font-bold text-[var(--ink-soft)]">
                  {lang === 'es'
                    ? 'Muestra visualmente el significado real del signo «=» añadiendo y quitando pesas en ambos platillos con inclinación real.'
                    : lang === 'fr'
                    ? 'Visualisez le sens réel du signe « = » en équilibrant les poids sur les deux plateaux.'
                    : 'Bring algebraic equivalence alive by tilting weights across both arms in free play or challenge mode.'}
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTool('balance')}
                    className="btn-sticker bg-[#14A3B8] px-5 py-2.5 text-sm text-white"
                  >
                    <Sparkles className="h-4 w-4" />
                    {lang === 'es' ? 'Abrir laboratorio' : lang === 'fr' ? 'Ouvrir le labo' : 'Open lab'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveArticleId('guia-singapur')}
                    className="btn-sticker bg-[var(--card)] px-5 py-2.5 text-sm text-[var(--ink)]"
                  >
                    {UI_COPY.readBtn[lang]}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLASSROOM GUIDES & RESOURCES */}
        <section id="recursos" className="mx-auto max-w-[1220px] scroll-mt-20 px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl leading-none text-[var(--ink)]">
                {UI_COPY.resourcesHeading[lang]}
              </h2>
              <p className="mt-2 text-sm font-bold text-[var(--ink-soft)]">
                {lang === 'es'
                  ? 'Estrategias listas para aplicar hoy mismo con las herramientas integradas.'
                  : lang === 'fr'
                  ? 'Stratégies prêtes à appliquer dès aujourd’hui en classe.'
                  : 'Ready-to-run classroom strategies paired with each interactive tool.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCE_ARTICLES.slice(0, 4).map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => setActiveArticleId(article.id)}
                className="tool-card flex flex-col overflow-hidden text-left cursor-pointer"
                style={
                  {
                    borderColor: article.color,
                    ['--card-shadow' as string]: article.color,
                  } as React.CSSProperties
                }
              >
                <div
                  className="flex h-24 items-end justify-between border-b-[3px] border-[var(--edge)] p-4 text-white"
                  style={{ backgroundColor: article.color }}
                >
                  <span className="rounded-full border-2 border-[var(--edge)] bg-white px-2.5 py-0.5 text-[10px] font-black uppercase text-[#1B2447]">
                    {article.category[lang]}
                  </span>
                  <span className="text-xs font-black opacity-90">{article.readTime}</span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <time className="text-[11px] font-extrabold text-[var(--ink-soft)]">
                    {article.date[lang]}
                  </time>
                  <h3 className="mt-1 font-display text-lg leading-snug text-[var(--ink)]">
                    {article.title[lang]}
                  </h3>
                  <p className="mt-2 flex-1 text-xs font-bold leading-relaxed text-[var(--ink-soft)]">
                    {article.excerpt[lang]}
                  </p>
                  <span
                    className="mt-3 inline-flex items-center gap-1 text-xs font-black"
                    style={{ color: article.color }}
                  >
                    {UI_COPY.readBtn[lang]} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="no-print mt-12 border-t-[4px] border-[var(--edge)] bg-[#1B2447] text-white">
        <div className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <BrandMark />
              <p className="mt-3 text-sm font-semibold text-white/80">
                {lang === 'es'
                  ? 'Plataforma educativa rediseñada sin anuncios, sin recargas y con herramientas listas para el aula e impresión A4.'
                  : lang === 'fr'
                  ? 'Plateforme éducative repensée sans pub, rapide et prête pour la classe et l’impression A4.'
                  : 'Reimagined educational hub with zero ads, instant interactive tools and clean A4 printing.'}
              </p>
            </div>
            <div>
              <h3 className="mb-3 font-display text-lg text-[var(--sun)]">
                {UI_COPY.filterGenerators[lang]}
              </h3>
              <ul className="space-y-1.5 text-sm font-bold text-white/85">
                <li>
                  <button type="button" onClick={() => setActiveTool('word-search')} className="hover:text-[var(--sun)] cursor-pointer">
                    {lang === 'es' ? 'Sopa de letras' : 'Word search'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveTool('math-worksheets')} className="hover:text-[var(--sun)] cursor-pointer">
                    {lang === 'es' ? 'Fichas de cálculo' : 'Math worksheets'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveTool('handwriting')} className="hover:text-[var(--sun)] cursor-pointer">
                    {lang === 'es' ? 'Caligrafía punteada' : 'Handwriting'}
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 font-display text-lg text-[var(--sun)]">
                {UI_COPY.filterGames[lang]}
              </h3>
              <ul className="space-y-1.5 text-sm font-bold text-white/85">
                <li>
                  <button type="button" onClick={() => setActiveTool('hanoi')} className="hover:text-[var(--sun)] cursor-pointer">
                    Torres de Hanói
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveTool('fast-math')} className="hover:text-[var(--sun)] cursor-pointer">
                    {lang === 'es' ? 'Cálculo rápido 60s' : 'Fast maths 60s'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveTool('memory')} className="hover:text-[var(--sun)] cursor-pointer">
                    Memory temático
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveTool('balance')} className="hover:text-[var(--sun)] cursor-pointer">
                    Balanza numérica
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 font-display text-lg text-[var(--sun)]">
                {lang === 'es' ? 'Inclusión' : lang === 'fr' ? 'Inclusion' : 'Accessibility'}
              </h3>
              <ul className="space-y-1.5 text-sm font-bold text-white/85">
                <li>
                  <button type="button" onClick={() => setA11yOpen(true)} className="hover:text-[var(--sun)] cursor-pointer">
                    {UI_COPY.a11yLabel[lang]}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setPaletteOpen(true)} className="hover:text-[var(--sun)] cursor-pointer">
                    {lang === 'es' ? 'Búsqueda rápida (⌘K)' : 'Quick Search (⌘K)'}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs font-bold text-white/70">
            <span>© 2026 AulaViva · Inspirado en el análisis técnico REA de olesur.com</span>
            <span className="inline-flex items-center gap-1">
              <Heart className="h-3.5 w-3.5 fill-[#FF5FA2] text-[#FF5FA2]" />
              {lang === 'es' ? 'Hecho para docentes y familias' : 'Built for teachers & families'}
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Accessibility Button — clean bottom-right corner, never overlaps cards */}
      <button
        type="button"
        onClick={() => setA11yOpen(true)}
        aria-label={UI_COPY.a11yLabel[lang]}
        title={UI_COPY.a11yLabel[lang]}
        className="no-print fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[var(--edge)] bg-[#1B2447] text-white shadow-[0_4px_0_var(--sun)] transition hover:-translate-y-1 hover:bg-[#2F8CFF] cursor-pointer"
      >
        <Accessibility className="h-6 w-6" strokeWidth={2.5} />
      </button>

      {/* Modals & Drawers */}
      <StudioModal
        toolId={activeTool}
        onSelectTool={(id) => setActiveTool(id)}
        onClose={() => setActiveTool(null)}
        lang={lang}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        onOpenItem={openCatalogItem}
        onOpenArticle={(id) => setActiveArticleId(id)}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenA11y={() => setA11yOpen(true)}
        onShowFavorites={() => {
          setActiveTab('favorites');
          setSelectedDoor(null);
          document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
        }}
        theme={theme}
      />

      <ResourceModal
        article={activeArticle}
        onClose={() => setActiveArticleId(null)}
        lang={lang}
        onLaunchTool={(id) => setActiveTool(id)}
      />

      <AccessibilityDrawer
        open={a11yOpen}
        onClose={() => setA11yOpen(false)}
        prefs={a11y}
        onChange={setA11y}
        lang={lang}
      />
    </div>
  );
}

export default App;
