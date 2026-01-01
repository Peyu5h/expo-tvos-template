import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const apiUrl = "http://localhost:8000";
export const API_URL = apiUrl;
export const API_BASE_URL = apiUrl;
