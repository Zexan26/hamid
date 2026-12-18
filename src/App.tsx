import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Bookmark,
  Clock,
  Compass,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  DESTINATIONS,
  HERO_IMAGE,
  ROUTE_STOPS,
  STORIES,
  type Category,
  type Destination,
  type Story,
} from './data/bogorData';
import { DestinationVisual } from './components/DestinationVisual';
import { DestinationModal } from './components/DestinationModal';
import { RouteSection } from './components/RouteSection';
import { StoryModal } from './components/StoryModal';
import { PlannerDrawer } from './components/PlannerDrawer';

const SAVED_STORAGE_KEY = 'bogor_jalan_saved_ids';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
    } catch {
      return [];
    }
  });
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const [emailInput, setEmailInput] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');
  const [subscribedEmail, setSubscribedEmail] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchesCategory =
        selectedCategory === 'Semua' || dest.category === selectedCategory;
      const matchesQuery =
        query.length === 0 ||
        `${dest.title} ${dest.area} ${dest.mood} ${dest.description} ${dest.category}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveAllRouteStops = () => {
    const routeIds = ROUTE_STOPS.map((s) => s.destinationId);
    setSavedIds((prev) => {
      const allPresent = routeIds.every((id) => prev.includes(id));
      if (allPresent) {
        return prev.filter((id) => !routeIds.includes(id));
      }
      return Array.from(new Set([...prev, ...routeIds]));
    });
  };

  const handleNewsletterSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = emailInput.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setEmailStatus('error');
      return;
    }
    setSubscribedEmail(trimmed);
    setEmailStatus('subscribed');
    setEmailInput('');
  };

  const leadStory = STORIES[0];
  const secondaryStories = STORIES.slice(1);

  return (
    <div id="top" className="min-h-screen bg-[#FAFAF7] text-[#142623]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#DCE3DF] bg-[#FAFAF7]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element wordmark */}
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl tracking-tight text-[#142623] whitespace-nowrap shrink-0"
          >
            Bogor <em className="italic font-normal text-[#17594A]">Jalan</em>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#526461]"
          >
            <a
              href="#jelajah"
              className="hover:text-[#142623] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Jelajah
            </a>
            <a
              href="#rute"
              className="hover:text-[#142623] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Rute Singkat
            </a>
            <a
              href="#cerita"
              className="hover:text-[#142623] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cerita
            </a>
            <a
              href="#tentang"
              className="hover:text-[#142623] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tentang
            </a>
          </nav>

          {/* Zone 3: Single primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlannerOpen(true)}
              className="px-4 py-2 bg-[#17594A] hover:bg-[#12473B] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A]"
            >
              {savedIds.length > 0 ? (
                <span className="tabular-nums">Rencana Saya ({savedIds.length})</span>
              ) : (
                'Rencana Saya'
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
              aria-label={isMobileNavOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={isMobileNavOpen}
              className="md:hidden p-2 text-[#142623] hover:bg-[#EFF3EE] transition-colors"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMobileNavOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="md:hidden border-t border-[#DCE3DF] bg-[#FAFAF7] px-6 py-4 flex flex-col gap-3 text-sm font-medium text-[#526461]"
          >
            <a
              href="#jelajah"
              onClick={() => setIsMobileNavOpen(false)}
              className="py-1.5 hover:text-[#142623]"
            >
              Jelajah
            </a>
            <a
              href="#rute"
              onClick={() => setIsMobileNavOpen(false)}
              className="py-1.5 hover:text-[#142623]"
            >
              Rute Singkat
            </a>
            <a
              href="#cerita"
              onClick={() => setIsMobileNavOpen(false)}
              className="py-1.5 hover:text-[#142623]"
            >
              Cerita
            </a>
            <a
              href="#tentang"
              onClick={() => setIsMobileNavOpen(false)}
              className="py-1.5 hover:text-[#142623]"
            >
              Tentang
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative isolate min-h-[580px] lg:h-[640px] flex items-center bg-[#0C2621] text-white overflow-hidden">
          <img
            src={HERO_IMAGE}
            alt="Lembah hutan hujan berkabut di kawasan Bogor saat pagi hari"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center -z-20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071D19]/92 via-[#071D19]/60 to-[#071D19]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071D19]/75 via-transparent to-transparent"
          />

          <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 py-20">
            <p className="font-mono text-xs tracking-widest uppercase text-[#B5D6CD]">
              Jawa Barat · 06°35′S 106°48′E
            </p>

            <h1 className="mt-5 max-w-3xl font-display font-normal text-[clamp(2.65rem,5.4vw,4.85rem)] leading-[0.98] tracking-tight text-white text-balance">
              Kota hujan, <em className="italic text-[#E2A968]">yang selalu menyimpan</em> banyak
              kenangan.
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#E3ECE9]">
              Panduan kecil untuk destinasi, rasa, dan jeda tenang di kota yang selalu membuatmu
              ingin tinggal sedikit lebih lama.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#jelajah"
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#17594A] hover:bg-[#1D6D5B] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2A968]"
              >
                Mulai menjelajah
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#rute"
                className="text-xs font-medium text-[#E3ECE9] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Lihat rute satu hari
              </a>
            </div>
          </div>
        </section>

        {/* Intro Section */}
        <section className="border-b border-[#DCE3DF] bg-[#FAFAF7] py-20 lg:py-24">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-end">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#17594A]">
                01. Tentang Panduan
              </p>
              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display font-normal tracking-tight text-[#142623] leading-[1.02]">
                Satu kota.
                <br />
                <em className="italic text-[#17594A]">Banyak cerita.</em>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-base sm:text-lg leading-relaxed text-[#3D4E4B]">
                Kami mengumpulkan tempat-tempat yang membuat Bogor terasa seperti rumah kedua—dari
                kebun yang teduh di pagi hari hingga meja kopi yang hangat saat hujan turun.
              </p>
              <a
                href="#jelajah"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#17594A] border-b border-[#17594A] pb-1.5 hover:text-[#12473B] transition-colors"
              >
                Lihat semua kurasi
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Explore Catalog Section */}
        <section id="jelajah" className="py-20 lg:py-24 max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#17594A]">
                02. Kurasi Minggu Ini
              </p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-display font-normal tracking-tight text-[#142623]">
                Yang sedang <em className="italic text-[#9A4A2E]">hangat</em>
              </h2>
            </div>

            <span className="font-mono text-xs tabular-nums text-[#526461]">
              {String(filteredDestinations.length).padStart(2, '0')} tempat
            </span>
          </div>

          {/* Search & Interactive Segmented Category Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-8 border-b border-[#DCE3DF]">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-[#526461] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari tempat, area, atau suasana..."
                aria-label="Cari destinasi di Bogor"
                className="w-full pl-7 pr-7 py-2 bg-transparent border-b border-[#B7C2BC] focus:border-[#17594A] text-sm text-[#142623] placeholder:text-[#6B7C78] outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Bersihkan pencarian"
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[#526461] hover:text-[#142623]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori destinasi"
              className="flex items-center gap-1 p-1 bg-[#EFF3EE] border border-[#DCE3DF] overflow-x-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A] ${
                      isActive
                        ? 'bg-[#17594A] text-white'
                        : 'text-[#526461] hover:text-[#142623]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Destinations Grid */}
          {filteredDestinations.length === 0 ? (
            <div className="mt-10 py-16 px-6 border border-dashed border-[#DCE3DF] text-center">
              <Compass className="w-7 h-7 text-[#526461] mx-auto mb-3" strokeWidth={1.5} />
              <p className="font-display text-xl text-[#142623]">
                Belum menemukan tempat yang cocok.
              </p>
              <p className="mt-1.5 text-sm text-[#526461]">
                Coba ubah kata kunci atau pilih kategori lain.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Semua');
                  setSearchQuery('');
                }}
                className="mt-5 px-4 py-2 bg-[#17594A] text-white text-xs font-medium hover:bg-[#12473B] transition-colors"
              >
                Atur ulang filter
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDestinations.map((dest) => {
                const isSaved = savedIds.includes(dest.id);
                return (
                  <article
                    key={dest.id}
                    className="group relative bg-[#F1F5F2] border border-[#DCE3DF] flex flex-col transition-transform duration-200 hover:-translate-y-1"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSave(dest.id)}
                      aria-label={isSaved ? `Hapus ${dest.title} dari tersimpan` : `Simpan ${dest.title}`}
                      className={`absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A] ${
                        isSaved
                          ? 'bg-[#17594A] border-[#17594A] text-white'
                          : 'bg-[#FAFAF7]/95 border-[#DCE3DF] text-[#17594A] hover:bg-white'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveDestination(dest)}
                      aria-label={`Lihat detail ${dest.title}`}
                      className="block w-full aspect-[4/3] overflow-hidden bg-[#E6ECE7] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A]"
                    >
                      <DestinationVisual
                        destination={dest}
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-5 flex-1 flex flex-col">
                      {/* Zero-pill unboxed metadata */}
                      <div className="flex items-center justify-between gap-2 text-xs text-[#526461]">
                        <span className="font-semibold text-[#17594A]">{dest.category}</span>
                        <span>{dest.area}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveDestination(dest)}
                        className="mt-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17594A]"
                      >
                        <h3 className="font-display text-2xl text-[#142623] group-hover:text-[#17594A] transition-colors">
                          {dest.title}
                        </h3>
                      </button>

                      <p className="mt-2 text-sm leading-relaxed text-[#3D4E4B] flex-1">
                        {dest.description}
                      </p>

                      <p className="mt-3 text-[11px] text-[#6B7C78] truncate">
                        {dest.photoCredit}
                      </p>

                      <div className="mt-3 pt-3 border-t border-[#DCE3DF] flex items-center justify-between gap-3 text-xs text-[#526461]">
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                          <Clock className="w-3.5 h-3.5 text-[#17594A]" />
                          {dest.duration}
                        </span>
                        <span className="font-mono tabular-nums font-medium text-[#142623]">
                          {dest.price}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Interactive Route Feature */}
        <RouteSection
          savedIds={savedIds}
          onSaveAllRouteStops={handleSaveAllRouteStops}
          onSelectDestination={(dest) => setActiveDestination(dest)}
        />

        {/* Editorial Stories Section */}
        <section id="cerita" className="py-20 lg:py-24 max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#17594A]">
                03. Dari Catatan Perjalanan
              </p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-display font-normal tracking-tight text-[#142623] text-balance">
                Untuk dibaca <em className="italic text-[#9A4A2E]">sebelum berangkat.</em>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setActiveStory(leadStory)}
              className="text-xs font-semibold tracking-wider uppercase text-[#17594A] border-b border-[#17594A] pb-1.5 hover:text-[#12473B] transition-colors whitespace-nowrap shrink-0"
            >
              Baca catatan utama
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Story (7 cols) */}
            <article className="lg:col-span-7 relative min-h-[380px] sm:min-h-[420px] flex items-end overflow-hidden bg-[#102E2A] text-white border border-[#DCE3DF]">
              {leadStory.image && (
                <img
                  src={leadStory.image}
                  alt={leadStory.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#091C19]/90 via-[#091C19]/45 to-transparent"
              />
              <div className="relative z-10 p-7 sm:p-9 max-w-xl">
                <div className="flex items-center gap-2 text-xs text-[#C5DCD5]">
                  <span>{leadStory.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadStory.readTime}</span>
                </div>
                <h3 className="mt-3 text-3xl sm:text-4xl font-display font-normal leading-tight text-white text-balance">
                  {leadStory.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E3ECE9]">{leadStory.excerpt}</p>
                <button
                  type="button"
                  onClick={() => setActiveStory(leadStory)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E2A968] hover:text-white transition-colors"
                >
                  Baca cerita
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Secondary Editorial Stories (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondaryStories.map((story) => (
                <article
                  key={story.id}
                  className="flex-1 p-7 bg-[#F1F5F2] border border-[#DCE3DF] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#526461]">
                      <span>
                        {story.kicker} · {story.readTime}
                      </span>
                      <span className="font-mono text-[#17594A]">{story.indexLabel}</span>
                    </div>
                    <h3 className="mt-4 text-2xl sm:text-3xl font-display font-normal text-[#142623] leading-snug text-balance">
                      {story.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3D4E4B]">{story.excerpt}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DCE3DF]">
                    <button
                      type="button"
                      onClick={() => setActiveStory(story)}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#17594A] hover:text-[#12473B] transition-colors"
                    >
                      Buka catatan
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section id="tentang" className="border-t border-[#DCE3DF] bg-[#F1F5F2] py-20 lg:py-24">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-[#17594A]">
                Surat dari Bogor
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-display font-normal tracking-tight text-[#142623] text-balance">
                Rencana baik dimulai dari <em className="italic text-[#17594A]">rasa ingin tahu.</em>
              </h2>
            </div>

            <div>
              <p className="text-sm sm:text-base leading-relaxed text-[#3D4E4B]">
                Catatan kecil, sudut kota baru, dan rute akhir pekan pilihan. Dikirim dua kali
                sebulan, tanpa spam.
              </p>

              {emailStatus === 'subscribed' ? (
                <div className="mt-6 p-4 bg-[#FAFAF7] border border-[#17594A]/35 text-sm text-[#142623]">
                  <p className="font-medium text-[#17594A]">
                    Terima kasih, catatan berikutnya akan dikirim ke {subscribedEmail}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEmailStatus('idle')}
                    className="mt-2 text-xs text-[#526461] underline hover:text-[#142623]"
                  >
                    Ubah alamat email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate className="mt-6">
                  <div className="flex items-stretch border-b border-[#142623]/40 focus-within:border-[#17594A] transition-colors">
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => {
                        setEmailInput(e.target.value);
                        if (emailStatus === 'error') setEmailStatus('idle');
                      }}
                      placeholder="Alamat email kamu"
                      aria-label="Alamat email untuk Surat dari Bogor"
                      className="flex-1 py-3 bg-transparent text-sm text-[#142623] placeholder:text-[#6B7C78] outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Daftar Surat dari Bogor"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#17594A] hover:text-[#12473B] inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      Daftar
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  {emailStatus === 'error' && (
                    <p className="mt-2 text-xs text-[#9A3412]">
                      Masukkan alamat email yang valid (contoh: nama@domain.com).
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DCE3DF] bg-[#FAFAF7] py-10">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <a href="#top" className="font-display text-lg text-[#142623]">
              Bogor <em className="italic font-normal text-[#17594A]">Jalan</em>
            </a>
            <p className="mt-1 text-xs text-[#526461]">
              Field guide untuk destinasi, rasa, dan cerita Kota Bogor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#526461]">
            <a href="#jelajah" className="hover:text-[#142623] transition-colors">
              Jelajah
            </a>
            <a href="#rute" className="hover:text-[#142623] transition-colors">
              Rute Singkat
            </a>
            <a href="#cerita" className="hover:text-[#142623] transition-colors">
              Cerita
            </a>
            <a href="#top" className="hover:text-[#142623] transition-colors">
              Kembali ke atas ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <DestinationModal
        destination={activeDestination}
        isSaved={activeDestination ? savedIds.includes(activeDestination.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setActiveDestination(null)}
      />

      <StoryModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onOpenDestination={(dest) => setActiveDestination(dest)}
      />

      <PlannerDrawer
        isOpen={isPlannerOpen}
        savedIds={savedIds}
        onClose={() => setIsPlannerOpen(false)}
        onRemoveSaved={toggleSave}
        onClearSaved={() => setSavedIds([])}
        onSelectDestination={(dest) => setActiveDestination(dest)}
      />
    </div>
  );
}
