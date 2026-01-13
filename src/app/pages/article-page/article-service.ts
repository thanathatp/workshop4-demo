import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Review } from './components/review-item-component/types';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private readonly API_URL = environment.apiUrl;
  private readonly API_KEY = environment.apiKey;
  private readonly headers = new HttpHeaders({
    apikey: this.API_KEY,
    Authorization: `Bearer ${this.API_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal',
  });

  private readonly http = inject(HttpClient);

  insertReview(review: Review): Observable<any> {
    return this.http.post(this.API_URL, review, {
      headers: this.headers,
    });
  }

  getReviews(): Observable<Review[]> {
    return this.http.get<Review[]>(this.API_URL, {
      headers: this.headers,
      params: {
        select: 'username,rating,comment',
        order: 'created_at.desc',
      },
    });
  }
}
