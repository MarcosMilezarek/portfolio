export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter((item) => typeof item === 'string').join(' ');
}
