export interface Quote {
  id: number;
  quote: string;
  author: string;
}

export interface QuoteResponse {
  quotes: Quote[];
  total: number;
  skip: number;
  limit: number;
  authorSize: number;
}

// For POST: We don't send the ID
export interface QuoteRequest {
  quote: string;
  author: string;
}
