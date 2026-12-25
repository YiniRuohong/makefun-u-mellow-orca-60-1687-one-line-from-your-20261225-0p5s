// Tiny formatting helpers for console output.

export function label(tag: string): string {
  return `[${tag.toUpperCase()}]`;
}

export function count(n: number, unit = "chars"): string {
  return `${n} ${unit}`;
}

export function quote(text: string): string {
  return `"${text}"`;
}