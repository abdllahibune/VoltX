import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMRU(amount: number) {
  return new Intl.NumberFormat('ar-MR', {
    style: 'currency',
    currency: 'MRU',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatMRO(amount: number) {
  return new Intl.NumberFormat('ar-MR', {
    style: 'currency',
    currency: 'MRO',
    minimumFractionDigits: 0,
  }).format(amount * 100);
}
