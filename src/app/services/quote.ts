import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Quote, QuoteResponse, QuoteRequest } from '../../interfaces/quote';

@Injectable({ providedIn: 'root' })
export class QuoteService {
  private http = inject(HttpClient);
  private url = 'https://dummyjson.com/quotes';

  // GET ALL
  getQuotes(): Observable<QuoteResponse> {
    return this.http.get<QuoteResponse>(this.url);
  }

  // POST (Create)
  addQuote(data: QuoteRequest): Observable<Quote> {
    return this.http.post<Quote>(`${this.url}/add`, data);
  }

  // PUT (Update)
  updateQuote(id: number, data: QuoteRequest): Observable<Quote> {
    return this.http.put<Quote>(`${this.url}/${id}`, data);
  }

  // DELETE
  deleteQuote(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}