import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Loader2,
  Map as MapIcon,
  Moon,
  Search,
  Sun,
  WifiOff,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { InstallAppModal } from './components/InstallAppModal';
import { useContent } from './context/ContentContext';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useProgress } from './hooks/useProgress';
import { usePWAInstall } from './hooks/usePWAInstall';
import { useTheme } from './hooks/useTheme';
import { NavTab, SubjectId, ToolTab } from './types';
import { AlatView } from './views/AlatView';
import { ChapterDetailView } from './views/ChapterDetailView';
import { HomeView } from './views/HomeView';
import { LatihanView } from './views/LatihanView';
import { MateriView } from './views/MateriView';
import { TersimpanView } from './views/TersimpanView';

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  icon: typeof MapIcon;
  activeBg: string;
  activeBorder: string;
  activeLip: string;
}[] = [
  {
    id: 'beranda',
    label: 'Jalur',
    icon: MapIcon,
    activeBg: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
    activeBorder: 'border-blue-300 dark:border-blue-500/50',
    activeLip: 'shadow-[0_3px_0_#93c5fd] dark:shadow-[0_3px_0_#1e3a8a]',
  },
  {
    id: 'materi',
    label: 'Materi',
    icon: BookOpen,
    activeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
    activeBorder: 'border-emerald-300 dark:border-emerald-500/50',
    activeLip: 'shadow-[0_3px_0_#86efac] dark:shadow-[0_3px_0_#14532d]',
  },
  {
    id: 'latihan',
    label: 'Latihan',
    icon: ClipboardCheck,
    activeBg: 'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300',
    activeBorder: 'border-orange-300 dark:border-orange-500/50',
    activeLip: 'shadow-[0_3px_0_#fdba74] dark:shadow-[0_3px_0_#7c2d12]',
  },
  {
    id: 'alat',
    label: 'Alat',
    icon: Wrench,
    activeBg: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300',
    activeBorder: 'border-sky-300 dark:border-sky-500/50',
    activeLip: 'shadow-[0_3px_0_#7dd3fc] dark:shadow-[0_3px_0_#0c4a6e]',
  },
  {
    id: 'tersimpan',
    label: 'Tersimpan',
    icon: Bookmark,
    activeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
    activeBorder: 'border-amber-300 dark:border-amber-500/50',
    activeLip: 'shadow-[0_3px_0_#fcd34d] dark:shadow-[0_3px_0_#78350f]',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('beranda');
  const [activeSubject, setActiveSubject] = useState<SubjectId>('matematika');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [latihanSubject, setLatihanSubject] = useState<SubjectId>('matematika');
  const [activeTool, setActiveTool] = useState<ToolTab>('kalkulator');
  const [formulaQuery, setFormulaQuery] = useState('');
  const [elementNum, setElementNum] = useState<number | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const isOnline = useOnlineStatus();
  const pwa = usePWAInstall();
  const {
    chapterMap,
    availableUpdate,
    updateStatus,
    showUpdateBanner,
    toast,
    dismissBanner,
    dismissToast,
    applyUpdate,
  } = useContent();
  const {
    progress,
    activeStreak,
    markChapterOpened,
    toggleCompleted,
    toggleBookmark,
    recordQuestionAnswer,
    recordExamResult,
    resetProgress,
  } = useProgress();

  // Ctrl+K / Cmd+K shortcut for global search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigateTab = (tab: NavTab) => {
    setActiveTab(tab);
    setActiveChapterId(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openChapter = (chapterId: string) => {
    const ch = chapterMap[chapterId];
    if (!ch) return;
    setActiveSubject(ch.subjectId);
    setActiveChapterId(chapterId);
    markChapterOpened(chapterId);
  };

  const openSubjectMateri = (subjectId: SubjectId) => {
    setActiveSubject(subjectId);
    setActiveChapterId(null);
    setActiveTab('materi');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openLatihan = (subjectId?: SubjectId) => {
    if (subjectId) setLatihanSubject(subjectId);
    setActiveChapterId(null);
    setActiveTab('latihan');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openTool = (tool: ToolTab) => {
    setActiveTool(tool);
    setActiveChapterId(null);
    setActiveTab('alat');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleInstallClick = async () => {
    if (pwa.canNativeInstall) {
      await pwa.install();
    } else {
      setInstallModalOpen(true);
    }
  };

  const activeChapter = activeChapterId ? chapterMap[activeChapterId] : null;
  const viewKey = activeChapter ? `chapter-${activeChapter.id}` : `tab-${activeTab}`;
  const isHomePath = activeTab === 'beranda' && !activeChapter;

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 dark:bg-[#131F24] dark:text-slate-100 flex overflow-x-hidden">
      {/* Desktop Playful Navigation Rail (light-first, chunky active buttons) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[248px] lg:fixed lg:inset-y-0 lg:left-0 bg-white dark:bg-[#16242B] border-r-2 border-slate-200 dark:border-[#253842] p-4 z-30">
        <button
          type="button"
          onClick={() => navigateTab('beranda')}
          className="flex items-center gap-2.5 px-2 py-2 text-left rounded-2xl hover:bg-slate-100 dark:hover:bg-[#1F323B] chunky-press"
        >
          <img
            src="/icon.svg"
            alt=""
            className="w-9 h-9 rounded-xl shrink-0 border-2 border-blue-200 dark:border-blue-500/40"
            aria-hidden="true"
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-blue-600 dark:text-blue-400 whitespace-nowrap">
            Alca Saintek
          </span>
        </button>

        {/* Search trigger */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="mt-4 w-full min-h-[44px] px-3 chunky-surface-btn text-slate-500 dark:text-slate-300 text-sm font-semibold flex items-center justify-between gap-2"
        >
          <span className="flex items-center gap-2 whitespace-nowrap min-w-0">
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Cari materi...</span>
          </span>
          <kbd className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-md border border-slate-200 dark:border-[#2C424E] text-slate-400 whitespace-nowrap shrink-0 leading-none">
            Ctrl K
          </kbd>
        </button>

        {/* Primary nav */}
        <nav className="mt-5 flex-1 space-y-2" aria-label="Navigasi utama">
          {NAV_ITEMS.map(({ id, label, icon: Icon, activeBg, activeBorder, activeLip }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigateTab(id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full min-h-[48px] px-3.5 rounded-2xl border-2 flex items-center gap-3 font-display text-[15px] font-extrabold tracking-tight whitespace-nowrap chunky-press ${
                  active
                    ? `${activeBg} ${activeBorder} ${activeLip}`
                    : 'border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1F323B]'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.5 : 2.1} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom utility actions */}
        <div className="pt-4 border-t-2 border-slate-100 dark:border-[#253842] space-y-2">
          {!pwa.isInstalled && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#2563EB] text-white border-2 border-[#1D4ED8] chunky-btn lip-blue text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Install aplikasi</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            className="w-full min-h-[42px] px-3 rounded-2xl border-2 border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1F323B] text-sm font-bold flex items-center gap-2.5 chunky-press whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>Mode Terang</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
                <span>Mode Gelap</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[248px]">
        {/* Mobile Sticky Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 h-[56px] px-3.5 bg-white/92 dark:bg-[#16242B]/92 backdrop-blur-md border-b-2 border-slate-200 dark:border-[#253842] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigateTab('beranda')}
            className="flex items-center gap-2 shrink-0 whitespace-nowrap chunky-press"
          >
            <img
              src="/icon.svg"
              alt=""
              className="w-8 h-8 rounded-xl shrink-0 border-2 border-blue-200 dark:border-blue-500/40"
              aria-hidden="true"
            />
            <span className="font-display text-[17px] font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
              Alca Saintek
            </span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari materi dan rumus"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border-2 border-slate-200 dark:border-[#2C424E] bg-slate-50 dark:bg-[#1B2B33] text-slate-600 dark:text-slate-200 chunky-press"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={2.4} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border-2 border-slate-200 dark:border-[#2C424E] bg-slate-50 dark:bg-[#1B2B33] text-slate-600 dark:text-slate-200 chunky-press"
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px] text-amber-400" strokeWidth={2.4} />
              ) : (
                <Moon className="w-[18px] h-[18px]" strokeWidth={2.4} />
              )}
            </button>
          </div>
        </header>

        {/* Subtle offline banner */}
        {!isOnline && (
          <div className="bg-amber-100 dark:bg-amber-950/70 border-b-2 border-amber-300 dark:border-amber-700/80 px-4 py-2 text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center justify-center gap-2">
            <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kamu sedang offline. Materi tersimpan tetap bisa dibuka.</span>
          </div>
        )}

        {/* Compact content update banner */}
        {showUpdateBanner && availableUpdate && (
          <div
            role="status"
            className="bg-blue-100 dark:bg-blue-950/80 border-b-2 border-blue-300 dark:border-blue-700 px-4 py-2.5 flex items-center justify-between gap-3"
          >
            <div className="text-xs sm:text-sm text-blue-950 dark:text-blue-100 min-w-0">
              <span className="font-extrabold">Materi baru tersedia</span>
              <span className="font-semibold text-blue-800/80 dark:text-blue-200/80">
                {' '}· versi {availableUpdate.version}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={updateStatus === 'updating'}
                onClick={() => void applyUpdate()}
                className="min-h-[38px] px-3.5 rounded-xl bg-[#2563EB] text-white border-2 border-[#1D4ED8] chunky-btn lip-blue disabled:opacity-60 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                {updateStatus === 'updating' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {updateStatus === 'updating' ? 'Mengunduh...' : 'Update'}
              </button>
              <button
                type="button"
                onClick={dismissBanner}
                aria-label="Tutup pemberitahuan update"
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-blue-800 dark:text-blue-200 hover:bg-blue-200/60 dark:hover:bg-blue-900/50 chunky-press"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Content */}
        <main
          className={`flex-1 w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-7 pb-28 lg:pb-12 ${
            isHomePath ? 'max-w-[980px]' : 'max-w-[880px]'
          }`}
        >
          <div key={viewKey} className="animate-page-enter">
            {activeChapter ? (
              <ChapterDetailView
                chapter={activeChapter}
                isCompleted={progress.completedChapters.includes(activeChapter.id)}
                isBookmarked={progress.bookmarkedChapters.includes(activeChapter.id)}
                onBack={() => setActiveChapterId(null)}
                onToggleComplete={toggleCompleted}
                onToggleBookmark={toggleBookmark}
                onOpenChapter={openChapter}
                onStartQuiz={openLatihan}
              />
            ) : activeTab === 'beranda' ? (
              <HomeView
                activeSubject={activeSubject}
                onChangeSubject={setActiveSubject}
                progress={progress}
                activeStreak={activeStreak}
                onSelectSubject={openSubjectMateri}
                onOpenChapter={openChapter}
                onOpenLatihan={openLatihan}
                onOpenTool={openTool}
                onOpenSearch={() => setSearchOpen(true)}
              />
            ) : activeTab === 'materi' ? (
              <MateriView
                activeSubject={activeSubject}
                onChangeSubject={setActiveSubject}
                progress={progress}
                onOpenChapter={openChapter}
                onToggleBookmark={toggleBookmark}
              />
            ) : activeTab === 'latihan' ? (
              <LatihanView
                initialSubject={latihanSubject}
                progress={progress}
                onRecordAnswer={recordQuestionAnswer}
                onRecordExam={recordExamResult}
                onOpenChapter={openChapter}
              />
            ) : activeTab === 'alat' ? (
              <AlatView
                activeTool={activeTool}
                onChangeTool={setActiveTool}
                initialFormulaQuery={formulaQuery}
                initialElementNumber={elementNum}
                onOpenChapter={openChapter}
              />
            ) : (
              <TersimpanView
                progress={progress}
                onOpenChapter={openChapter}
                onToggleBookmark={toggleBookmark}
                onResetProgress={resetProgress}
                onStartQuiz={openLatihan}
                onOpenMateri={() => navigateTab('beranda')}
              />
            )}
          </div>

          {/* Clean Footer */}
          <footer className="mt-14 pt-6 border-t-2 border-slate-200/80 dark:border-[#253842] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <div className="leading-relaxed">
              <span className="font-display font-extrabold text-slate-700 dark:text-slate-200">
                Alca Saintek
              </span>
              <span aria-hidden="true"> · </span>
              <span className="font-semibold">Creator: Alca</span>
              <span aria-hidden="true"> · </span>
              <span>Tanpa login, progress tersimpan di perangkatmu.</span>
            </div>
            {!pwa.isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 font-extrabold text-blue-700 dark:text-blue-400 hover:underline self-start sm:self-auto whitespace-nowrap min-h-[36px]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Install aplikasi
              </button>
            )}
          </footer>
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation — bold playful chunky tiles + safe-area */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#16242B]/95 backdrop-blur-md border-t-2 border-slate-200 dark:border-[#253842] pb-safe"
        aria-label="Navigasi bawah"
      >
        <div className="grid grid-cols-5 h-[68px] items-center px-1.5 gap-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon, activeBg, activeBorder, activeLip }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigateTab(id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[54px] rounded-2xl flex flex-col items-center justify-center gap-0.5 border-2 chunky-press ${
                  active
                    ? `${activeBg} ${activeBorder} ${activeLip} font-extrabold`
                    : 'border-transparent text-slate-500 dark:text-slate-400 font-bold'
                }`}
              >
                <Icon className="w-[21px] h-[21px]" strokeWidth={active ? 2.5 : 2} aria-hidden="true" />
                <span className="text-[10px] leading-none whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modals */}
      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenChapter={openChapter}
        onOpenFormula={(q) => {
          setFormulaQuery(q);
          openTool('rumus');
        }}
        onOpenElement={(num) => {
          setElementNum(num);
          openTool('periodik');
        }}
      />

      <InstallAppModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        canNativeInstall={pwa.canNativeInstall}
        isIOS={pwa.isIOS}
        isInstalled={pwa.isInstalled}
        onNativeInstall={pwa.install}
      />

      {/* Toast notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 lg:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 sm:max-w-sm animate-banner-up"
        >
          <div
            className={`rounded-2xl px-4 py-3 border-2 text-sm font-bold flex items-start gap-2.5 ${
              toast.type === 'success'
                ? 'bg-emerald-600 text-white border-emerald-700 shadow-[0_4px_0_#15803d]'
                : 'bg-red-600 text-white border-red-700 shadow-[0_4px_0_#991b1b]'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Tutup notifikasi"
              className="opacity-80 hover:opacity-100 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
