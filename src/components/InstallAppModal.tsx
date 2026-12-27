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
        className="w-full sm:max-w-md rounded-t-[24px] sm:rounded-[24px] bg-white dark:bg-[#1B2B33] border-2 border-slate-200 dark:border-[#2C424E] p-5 sm:p-6 shadow-[0_8px_0_rgba(15,23,42,0.2)] pb-safe animate-banner-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="Ikon Alca Saintek"
              className="w-12 h-12 rounded-2xl shrink-0 border-2 border-blue-200 dark:border-blue-500/40"
            />
            <div>
              <h2
                id="install-modal-title"
                className="font-display text-lg font-black text-slate-900 dark:text-slate-100"
              >
                Install Alca Saintek
              </h2>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Pasang di layar utama biar bisa dibuka seperti aplikasi biasa
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border-2 border-slate-200 dark:border-[#2C424E] text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#22353f] chunky-press"
            aria-label="Tutup petunjuk install"
          >
            <X className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm font-medium text-slate-700 dark:text-slate-300">
          {isInstalled ? (
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border-2 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 font-bold">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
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
                className="w-full min-h-[48px] flex items-center justify-center gap-2 rounded-2xl bg-[#2563EB] text-white border-2 border-[#1D4ED8] chunky-btn lip-blue font-display font-black text-sm"
              >
                <Download className="w-4 h-4" strokeWidth={2.5} />
                Pasang sekarang
              </button>
            </>
          ) : isIOS ? (
            <div className="space-y-3">
              <p className="text-slate-600 dark:text-slate-400 font-bold">
                Di iPhone atau iPad (Safari), ikuti 3 langkah singkat ini:
              </p>
              <ol className="space-y-2.5 text-sm">
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs font-black text-blue-600 mt-0.5 w-4 shrink-0">1.</span>
                  <span>
                    Ketuk ikon <strong className="font-extrabold text-slate-900 dark:text-white inline-flex items-center gap-1">Bagikan <Share className="w-3.5 h-3.5" /></strong> di bagian bawah atau atas Safari.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs font-black text-blue-600 mt-0.5 w-4 shrink-0">2.</span>
                  <span>
                    Gulir menu ke bawah lalu pilih <strong className="font-extrabold text-slate-900 dark:text-white">Tambah ke Layar Utama</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs font-black text-blue-600 mt-0.5 w-4 shrink-0">3.</span>
                  <span>
                    Ketuk <strong className="font-extrabold text-slate-900 dark:text-white">Tambah</strong> di pojok kanan atas.
                  </span>
                </li>
              </ol>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-slate-600 dark:text-slate-400 font-bold flex items-start gap-2">
                <Smartphone className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Cara memasang di HP Android (Chrome) atau komputer:</span>
              </p>
              <ol className="space-y-2.5 text-sm">
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs font-black text-blue-600 mt-0.5 w-4 shrink-0">1.</span>
                  <span>
                    Di Android Chrome, ketuk tombol titik tiga di pojok kanan atas browser.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs font-black text-blue-600 mt-0.5 w-4 shrink-0">2.</span>
                  <span>
                    Pilih <strong className="font-extrabold text-slate-900 dark:text-white">Install aplikasi</strong> atau <strong className="font-extrabold text-slate-900 dark:text-white">Tambahkan ke layar utama</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display text-xs font-black text-blue-600 mt-0.5 w-4 shrink-0">3.</span>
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
          className="chunky-surface-btn mt-5 w-full min-h-[46px] font-display font-extrabold text-sm"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
