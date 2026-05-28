import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: string): string {
  if (price.includes('от')) {
    return `от ${price.replace('от ', '')} ₽`;
  }
  if (price.includes('-')) {
    return `${price} ₽`;
  }
  return `${price} ₽`;
}

export function generateStars(rating: number): string {
  return '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '☆' : '');
}