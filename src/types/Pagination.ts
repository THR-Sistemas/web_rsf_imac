export interface IPaginate<T> {
  forEach(arg0: (institution: any) => void): unknown;
  count: number;
  next: string;
  previous: string;
  results: T[];
}
