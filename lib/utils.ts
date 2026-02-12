import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines class names using clsx and tailwind-merge
 * Useful for conditional Tailwind classes with proper conflict resolution
 * 
 * @param inputs - Class values to combine
 * @returns Merged class string
 * 
 * @example
 * cn("px-4 py-2", isActive && "bg-blue-500", "px-6") // "px-6 py-2 bg-blue-500"
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Converts ISO 8601 date string to human-readable format
 * 
 * @param isoDate - ISO date string (e.g., "2024-11-15")
 * @returns Formatted date string (e.g., "November 15, 2024")
 * 
 * @example
 * formatDate("2024-11-15") // "November 15, 2024"
 * formatDate("2024-01-01") // "January 1, 2024"
 */
export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  
  return date.toLocaleDateString('en-US', options);
}

/**
 * Estimates reading time for a given text
 * Uses average reading speed of 200 words per minute
 * 
 * @param text - Text content to analyze
 * @returns Formatted read time string (e.g., "5 min read")
 * 
 * @example
 * calculateReadTime("Lorem ipsum...") // "3 min read"
 */
export function calculateReadTime(text: string): string {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  
  return `${minutes} min read`;
}

/**
 * Extracts YouTube video ID from various URL formats
 * Supports standard watch URLs and shortened youtu.be links
 * 
 * @param url - YouTube URL
 * @returns Video ID if found, null otherwise
 * 
 * @example
 * getYouTubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ") // "dQw4w9WgXcQ"
 * getYouTubeId("https://youtu.be/dQw4w9WgXcQ") // "dQw4w9WgXcQ"
 * getYouTubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=30s") // "dQw4w9WgXcQ"
 */
export function getYouTubeId(url: string): string | null {
  try {
    const urlObj = new URL(url);
    
    // Handle youtube.com/watch?v=VIDEO_ID format
    if (urlObj.hostname.includes('youtube.com')) {
      return urlObj.searchParams.get('v');
    }
    
    // Handle youtu.be/VIDEO_ID format
    if (urlObj.hostname === 'youtu.be') {
      return urlObj.pathname.slice(1);
    }
    
    return null;
  } catch (error) {
    // Invalid URL
    return null;
  }
}