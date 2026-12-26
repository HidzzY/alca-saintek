import { CheckCircle2, Download, Share, Smartphone, X } from 'lucide-react';

interface InstallAppModalProps {
  open: boolean;
  onClose: () => void;
  canNativeInstall: boolean;
  isIOS: boolean;
  isInstalled: boolean;
  onNativeInstall: () => Promise<boolean>;
}

export function InstallAppModal({
  open,
  onClose,
  canNativeInstall,
  isIOS,
  isInstalled,
  onNativeInstall,
}: InstallAppModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xl pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="Ikon Alca Saintek"
              className="w-11 h-11 rounded-xl shrink-0"
            />
            <div>
              <h2
                id="install-modal-title"
                className="text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                Install Alca Saintek
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pasang di layar utama biar bisa dibuka seperti aplikasi biasa
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            aria-label="Tutup petunjuk install"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-slate-700 dark:text-slate-300">
          {isInstalled ? (
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 text-green-900 dark:text-green-200">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-green-600 dark:text-green-400" />
              <p>Alca Saintek sudah terpasang di perangkatmu. Kamu bisa langsung membukanya dari layar utama.</p>
            </div>
          ) : canNativeInstall ? (
            <>
              <p>
                Browser ini mendukung pemasangan langsung. Setelah terpasang, materi dan alat bantu tetap bisa dibuka bahkan saat sinyal kurang stabil.
              </p>
              <button
                type="button"
                onClick={async () => {
                  const ok = await onNativeInstall();
                  if (ok) onClose();
                }}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                Pasang sekarang
              </button>
            </>
          ) : isIOS ? (
            <div className="space-y-3">
              <p className="text-slate-600 dark:text-slate-400">
                Di iPhone atau iPad (Safari), ikuti 3 langkah singkat ini:
              </p>
              <ol className="space-y-2.5 text-sm">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5 w-4 shrink-0">1.</span>
                  <span>
                    Ketuk ikon <strong className="font-semibold text-slate-900 dark:text-white inline-flex items-center gap-1">Bagikan <Share className="w-3.5 h-3.5" /></strong> di bagian bawah atau atas Safari.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5 w-4 shrink-0">2.</span>
                  <span>
                    Gulir menu ke bawah lalu pilih <strong className="font-semibold text-slate-900 dark:text-white">Tambah ke Layar Utama</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5 w-4 shrink-0">3.</span>
                  <span>
                    Ketuk <strong className="font-semibold text-slate-900 dark:text-white">Tambah</strong> di pojok kanan atas.
                  </span>
                </li>
              </ol>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-slate-600 dark:text-slate-400 flex items-start gap-2">
                <Smartphone className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Cara memasang di HP Android (Chrome) atau komputer:</span>
              </p>
              <ol className="space-y-2.5 text-sm">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5 w-4 shrink-0">1.</span>
                  <span>
                    Di Android Chrome, ketuk tombol titik tiga di pojok kanan atas browser.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5 w-4 shrink-0">2.</span>
                  <span>
                    Pilih <strong className="font-semibold text-slate-900 dark:text-white">Install aplikasi</strong> atau <strong className="font-semibold text-slate-900 dark:text-white">Tambahkan ke layar utama</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5 w-4 shrink-0">3.</span>
                  <span>
                    Di laptop (Chrome/Edge), klik ikon install kecil di ujung kanan kolom alamat URL.
                  </span>
                </li>
              </ol>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium text-sm transition-colors"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
