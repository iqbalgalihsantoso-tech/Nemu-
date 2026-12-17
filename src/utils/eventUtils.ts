import { EventCategory, EventStatus } from '../types';

export const EVENT_CATEGORIES: EventCategory[] = [
  'Live Music',
  'Promo Spesial',
  'Entertainment',
  'Gathering',
  'Workshop',
  'Festival',
  'Competition',
  'Anniversary',
  'Grand Opening',
  'Lainnya',
];

export const EVENT_STATUS_LABELS: Record<EventStatus, { label: string; badgeClass: string }> = {
  draft: { label: 'Draft', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200' },
  pending: { label: 'Menunggu Persetujuan', badgeClass: 'bg-amber-50 text-amber-700 border-amber-200' },
  published: { label: 'Dipublikasikan', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  rejected: { label: 'Ditolak', badgeClass: 'bg-red-50 text-red-700 border-red-200' },
  completed: { label: 'Selesai', badgeClass: 'bg-slate-100 text-slate-600 border-slate-200' },
  cancelled: { label: 'Dibatalkan', badgeClass: 'bg-rose-50 text-rose-700 border-rose-200' },
};

export function formatEventDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatEventTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

export function formatTicketPrice(type: 'gratis' | 'berbayar', price: number): string {
  if (type === 'gratis' || price <= 0) return 'Gratis';
  return `Rp ${price.toLocaleString('id-ID')}`;
}
