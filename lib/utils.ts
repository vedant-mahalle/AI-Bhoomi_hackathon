import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats AI response text by cleaning up markdown and special characters
 * Converts markdown to clean, human-readable text
 */
export function formatAIResponse(text: string): string {
  if (!text) return text
  
  let formatted = text
  
  // Remove markdown bold (**text** or __text__)
  formatted = formatted.replace(/\*\*([^*]+)\*\*/g, '$1')
  formatted = formatted.replace(/__([^_]+)__/g, '$1')
  
  // Remove markdown italic (*text* or _text_)
  formatted = formatted.replace(/\*([^*]+)\*/g, '$1')
  formatted = formatted.replace(/_([^_]+)_/g, '$1')
  
  // Remove markdown headers (# ## ### etc.)
  formatted = formatted.replace(/^#{1,6}\s+/gm, '')
  
  // Convert markdown bullet points to clean bullets
  formatted = formatted.replace(/^\s*[-*+]\s+/gm, '• ')
  
  // Convert numbered lists with periods to clean format
  formatted = formatted.replace(/^\s*(\d+)\.\s+/gm, '$1. ')
  
  // Remove markdown links [text](url) -> text
  formatted = formatted.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  
  // Remove markdown code blocks ```code``` or `code`
  formatted = formatted.replace(/```[\s\S]*?```/g, (match) => {
    return match.replace(/```\w*\n?/g, '').trim()
  })
  formatted = formatted.replace(/`([^`]+)`/g, '$1')
  
  // Remove markdown blockquotes
  formatted = formatted.replace(/^>\s+/gm, '')
  
  // Remove horizontal rules (---, ***, ___)
  formatted = formatted.replace(/^[-*_]{3,}\s*$/gm, '')
  
  // Clean up excessive special characters
  formatted = formatted.replace(/[\/\\]{2,}/g, ' ')
  
  // Remove stray asterisks and underscores
  formatted = formatted.replace(/(?<!\w)\*+(?!\w)/g, '')
  formatted = formatted.replace(/(?<!\w)_+(?!\w)/g, '')
  
  // Clean up multiple newlines (max 2)
  formatted = formatted.replace(/\n{3,}/g, '\n\n')
  
  // Clean up multiple spaces
  formatted = formatted.replace(/  +/g, ' ')
  
  // Trim whitespace from each line
  formatted = formatted.split('\n').map(line => line.trim()).join('\n')
  
  return formatted.trim()
}
