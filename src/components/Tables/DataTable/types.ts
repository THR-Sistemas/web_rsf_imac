export interface TableHeader {
  label: string;
  canOrder?: boolean;
  propName?: string;
  align?: "start" | "center" | "end";
};

export interface Order {
  by: string;
  ascendent: boolean;
};

export interface Pagination {
  currentPage: number;
  totalPages: number;
};
