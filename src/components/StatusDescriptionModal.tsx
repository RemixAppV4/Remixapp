import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRightLeft,
  CircleSlash,
  FileText,
  Save,
  Wrench,
  X,
} from 'lucide-react';
import {
  FIELD_LIMITS,
  type InventoryItem,
  type InventoryStatus,
} from '../types/inventory';
import { AssetImage } from './AssetImage';
import { useNotification } from './NotificationProvider';
import { StatusIndicator } from './StatusIndicator';
import {
  handleTitleCaseCompositionEnd,
  handleTitleCaseInput,
  toTitleCase,
} from '../utils/textCase';

interface StatusDescriptionModalProps {
  item: InventoryItem | null;
  targetStatus?: InventoryStatus;
  onClose: () => void;
  onConfirm: (
    item: InventoryItem,
    targetStatus: InventoryStatus,
    keterangan: string,
  ) => Promise<void>;
}

function getStatusVisualConfig(status: string) {
  const clean = status.trim().toLowerCase();
  if (clean.includes('hilang')) {
    return {
      Icon: CircleSlash,
      badgeBg:
        'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800/70',
      buttonClass:
        'bg-rose-600 hover:bg-rose-700 focus-visible:ring-rose-500/30 dark:bg-rose-600 dark:hover:bg-rose-500',
      placeholder:
        'Contoh: Unit dilaporkan hilang di pos jaga lantai 2 pada 19 Nov, sudah dicek di area parkir dan ruang radio...',
      helperText:
        'Jelaskan kronologi kehilangan, lokasi terakhir unit terlihat, atau catatan laporan.',
    };
  }
  if (clean.includes('rusak')) {
    return {
      Icon: AlertTriangle,
      badgeBg:
        'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-950/60 dark:text-red-300 dark:ring-red-800/70',
      buttonClass:
        'bg-red-600 hover:bg-red-700 focus-visible:ring-red-500/30 dark:bg-red-600 dark:hover:bg-red-500',
      placeholder:
        'Contoh: Layar LCD retak dan tombol PTT macet, baterai tidak bisa mengisi daya (rusak berat)...',
      helperText:
        'Jelaskan bagian komponen yang rusak, tingkat kerusakan, atau kondisi fisik terkini.',
    };
  }
  if (clean.includes('pindah')) {
    return {
      Icon: ArrowRightLeft,
      badgeBg:
        'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-800/70',
      buttonClass:
        'bg-indigo-600 hover:bg-indigo-700 focus-visible:ring-indigo-500/30 dark:bg-indigo-600 dark:hover:bg-indigo-500',
      placeholder:
        'Contoh: Unit dipindahkan ke Gudang Cabang Utama / Ruang Server Lantai 3 untuk penataan ulang...',
      helperText:
        'Jelaskan tujuan pemindahan, unit penanggung jawab baru, atau alasan perpindahan.',
    };
  }
  return {
    Icon: Wrench,
    badgeBg:
      'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/70',
    buttonClass:
      'bg-amber-600 hover:bg-amber-700 focus-visible:ring-amber-500/30 dark:bg-amber-600 dark:hover:bg-amber-500',
    placeholder:
      'Contoh: Dikirim ke teknisi / vendor untuk penggantian konektor antena dan kalibrasi audio...',
    helperText:
      'Jelaskan keluhan / kendala perbaikan, tempat servis, atau estimasi selesai.',
  };
}

export function StatusDescriptionModal({
  item,
  targetStatus = 'Perbaikan',
  onClose,
  onConfirm,
}: StatusDescriptionModalProps) {
  const { notifyWarning, notifyError } = useNotification();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [keterangan, setKeterangan] = useState('');
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!item) return;
    setKeterangan(item.keterangan?.trim() || '');
    setTouched(false);
    const timer = window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [item, targetStatus]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, submitting, onClose]);

  const visual = getStatusVisualConfig(targetStatus);
  const StatusIcon = visual.Icon;
  const trimmedKeterangan = keterangan.trim();
  const hasEmptyError = touched && trimmedKeterangan.length === 0;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!item) return;
    setTouched(true);

    if (!trimmedKeterangan) {
      notifyWarning(
        'Keterangan Barang Wajib Diisi',
        `Masukkan keterangan atau deskripsi kondisi barang untuk status "${targetStatus}".`,
        {
          onDismiss: () => textareaRef.current?.focus(),
        },
      );
      textareaRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await onConfirm(item, targetStatus, toTitleCase(trimmedKeterangan));
      onClose();
    } catch (err) {
      notifyError(
        'Gagal Memperbarui Status',
        err instanceof Error
          ? err.message
          : `Gagal mengubah status barang menjadi ${targetStatus}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const modalContent = (
    <AnimatePresence>
      {item && (
      <motion.div
        key="status-desc-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-xs sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="status-desc-title"
        onClick={() => {
          if (!submitting) onClose();
        }}
      >
        <motion.div
          key="status-desc-panel"
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${visual.badgeBg}`}
              >
                <StatusIcon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2
                  id="status-desc-title"
                  className="truncate font-display text-base font-semibold text-slate-900 dark:text-white"
                >
                  Keterangan Barang — Status {targetStatus}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Isi keterangan / deskripsi kondisi barang (tanpa input gambar).
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={submitting}
              onClick={onClose}
              className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Tutup modal keterangan"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Form Body */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col overflow-y-auto p-5 space-y-4"
          >
            {/* Item Summary Card */}
            <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <AssetImage
                src={item.gambar}
                alt={item.namaBarang}
                className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {item.namaBarang}
                </p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {item.modelBarang || '—'} ·{' '}
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                    SN: {item.snBarang}
                  </span>
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <StatusIndicator status={item.statusBarang} />
                  <span className="text-slate-400">→</span>
                  <StatusIndicator status={targetStatus} />
                </div>
              </div>
            </div>

            {/* Keterangan / Deskripsi Barang */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="status-desc-textarea"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>
                    Keterangan / Deskripsi Barang{' '}
                    <span className="text-red-600 dark:text-red-400">*</span>
                  </span>
                </label>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                  {keterangan.length}/{FIELD_LIMITS.keteranganMax}
                </span>
              </div>
              <textarea
                ref={textareaRef}
                id="status-desc-textarea"
                rows={4}
                required
                maxLength={FIELD_LIMITS.keteranganMax}
                value={keterangan}
                onChange={(e) => handleTitleCaseInput(e, setKeterangan)}
                onCompositionEnd={(e) => handleTitleCaseCompositionEnd(e, setKeterangan)}
                onBlur={() => {
                  setKeterangan((prev) => toTitleCase(prev));
                  setTouched(true);
                }}
                placeholder={visual.placeholder}
                aria-invalid={hasEmptyError}
                className={`w-full resize-y rounded-xl border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 ${
                  hasEmptyError
                    ? 'border-red-500 focus:border-red-600 focus:ring-red-500/20 dark:border-red-500/80'
                    : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/15 dark:border-slate-700 dark:focus:border-sky-400 dark:focus:ring-sky-400/20'
                }`}
              />
              {hasEmptyError ? (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  Keterangan / deskripsi barang wajib diisi untuk status {targetStatus}.
                </p>
              ) : (
                <p className="mt-1.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  {visual.helperText}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-2 flex items-center justify-end gap-2.5 border-t border-slate-200 pt-3.5 dark:border-slate-800">
              <button
                type="button"
                disabled={submitting}
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={submitting}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-5 py-2 text-xs font-semibold text-white shadow-md transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 cursor-pointer ${visual.buttonClass}`}
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {submitting
                    ? 'Menyimpan...'
                    : `Simpan Status ${targetStatus}`}
                </span>
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
}
