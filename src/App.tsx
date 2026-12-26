import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Home,
  Loader2,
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

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'materi', label: 'Materi', icon: BookOpen },
  { id: 'latihan', label: 'Latihan', icon: ClipboardCheck },
  { id: 'alat', label: 'Alat', icon: Wrench },
  { id: 'tersimpan', label: 'Tersimpan', icon: Bookmark },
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
    setActiveTab('materi');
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

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900 dark:bg-[#0B1120] dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 z-30">
        <button
          type="button"
          onClick={() => navigateTab('beranda')}
          className="flex items-center gap-2.5 px-2 py-1.5 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <img
            src="/icon.svg"
            alt=""
            className="w-8 h-8 rounded-lg shrink-0"
            aria-hidden="true"
          />
          <span className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap">
            Alca Saintek
          </span>
        </button>

        {/* Search trigger */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="mt-4 w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-500 dark:text-slate-400 text-sm flex items-center justify-between gap-2 transition-colors"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Cari materi...</span>
          </span>
          <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-400">
            Ctrl K
          </kbd>
        </button>

        {/* Primary nav */}
        <nav className="mt-5 flex-1 space-y-1" aria-label="Navigasi utama">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigateTab(id)}
                className={`w-full min-h-[44px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar bottom actions */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
          {!pwa.isInstalled && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="w-full min-h-[42px] px-3 rounded-xl border border-blue-200 dark:border-blue-800/80 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-sm font-medium flex items-center gap-2.5 transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Install aplikasi</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            className="w-full min-h-[42px] px-3 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium flex items-center gap-2.5 transition-colors whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Mode Terang</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Mode Gelap</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Mobile Sticky Top Header (compact 52px) */}
        <header className="lg:hidden sticky top-0 z-30 h-[52px] px-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTab('beranda')}
            className="flex items-center gap-2 shrink-0 whitespace-nowrap"
          >
            <img src="/icon.svg" alt="" className="w-7 h-7 rounded-md shrink-0" aria-hidden="true" />
            <span className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Alca Saintek
            </span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari materi dan rumus"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Subtle offline banner */}
        {!isOnline && (
          <div className="bg-amber-100 dark:bg-amber-950/70 border-b border-amber-200 dark:border-amber-800 px-4 py-2 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-center gap-2">
            <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Kamu sedang offline. Materi yang sudah tersimpan tetap bisa dibuka.</span>
          </div>
        )}

        {/* Compact content update banner */}
        {showUpdateBanner && availableUpdate && (
          <div
            role="status"
            className="bg-blue-50 dark:bg-blue-950/60 border-b border-blue-200 dark:border-blue-800 px-4 py-2.5 flex items-center justify-between gap-3"
          >
            <div className="text-xs sm:text-sm text-blue-950 dark:text-blue-100 min-w-0">
              <span className="font-semibold">Materi baru tersedia</span>
              <span className="text-blue-800/80 dark:text-blue-200/80">
                {' '}· versi {availableUpdate.version}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={updateStatus === 'updating'}
                onClick={() => void applyUpdate()}
                className="min-h-[34px] px-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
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
                className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Content */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-8 pb-24 lg:pb-10">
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
            />
          )}

          {/* Clean Footer */}
          <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <div>
              <span className="font-semibold text-slate-700 dark:text-slate-300">Alca Saintek</span>
              <span aria-hidden="true"> · </span>
              <span>Creator: Alca</span>
              <span aria-hidden="true"> · </span>
              <span>Belajar tanpa login, progress tersimpan di perangkatmu.</span>
            </div>
            {!pwa.isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 font-medium text-blue-700 dark:text-blue-400 hover:underline self-start sm:self-auto whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Install aplikasi
              </button>
            )}
          </footer>
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation (compact 58px + safe area) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe"
        aria-label="Navigasi bawah"
      >
        <div className="grid grid-cols-5 h-[58px] items-center">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigateTab(id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active
                    ? 'text-blue-700 dark:text-blue-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.3 : 1.8} aria-hidden="true" />
                <span className="text-[10px] leading-tight whitespace-nowrap">{label}</span>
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

      {/* Toast notification for update result */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 sm:max-w-sm"
        >
          <div
            className={`rounded-xl px-4 py-3 shadow-lg border text-sm flex items-start gap-2.5 ${
              toast.type === 'success'
                ? 'bg-slate-900 text-white border-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:border-slate-300'
                : 'bg-red-600 text-white border-red-500'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-green-400 dark:text-green-600" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Tutup notifikasi"
              className="opacity-75 hover:opacity-100 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
