import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { TextareaHTMLAttributes } from 'react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  maxRows?: number;
};
