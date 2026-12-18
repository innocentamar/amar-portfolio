import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, of } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface CountryVisitCount {
  country: string;
  count: number;
}

export interface VisitorStatsResponse {
  totalVisits: number;
  lastVisitAt?: string | null;
  city?: string;
  country?: string;
  countries?: CountryVisitCount[];
}

@Injectable({
  providedIn: 'root'
})
export class VisitorService {
  private readonly baseUrl = `${environment.apiUrl}/visitors`;
  private readonly sessionKey = 'amar_portfolio_counted';

  private countSubject = new BehaviorSubject<number | null>(null);
  private countriesSubject = new BehaviorSubject<CountryVisitCount[]>([]);
  private trackingStarted = false;

  count$ = this.countSubject.asObservable();
  countries$ = this.countriesSubject.asObservable();

  constructor(private http: HttpClient) {}

  private applyResponse(res: VisitorStatsResponse | null): void {
    if (!res || typeof res.totalVisits !== 'number') {
      return;
    }
    this.countSubject.next(res.totalVisits);
    this.countriesSubject.next(Array.isArray(res.countries) ? res.countries : []);
  }

  /**
   * Counts a visit after 1 second per browser session and loads per-country breakdown.
   */
  initLiveCounter(): void {
    if (this.trackingStarted) {
      return;
    }
    this.trackingStarted = true;

    const alreadyCounted = sessionStorage.getItem(this.sessionKey) === '1';

    if (alreadyCounted) {
      this.http
        .get<VisitorStatsResponse>(this.baseUrl)
        .pipe(catchError(() => of(null)))
        .subscribe((res) => this.applyResponse(res));
      return;
    }

    setTimeout(() => {
      this.http
        .post<VisitorStatsResponse>(`${this.baseUrl}/hit`, {})
        .pipe(catchError(() => of(null)))
        .subscribe((res) => {
          if (res && typeof res.totalVisits === 'number') {
            sessionStorage.setItem(this.sessionKey, '1');
            this.applyResponse(res);
          }
        });
    }, 1000);
  }
}
