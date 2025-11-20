// utils.js

// Removed TypeScript type imports (type ClassValue)
import { clsx } from "clsx"; 
import { twMerge } from "tailwind-merge";

// Removed TypeScript type annotation for function arguments
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}