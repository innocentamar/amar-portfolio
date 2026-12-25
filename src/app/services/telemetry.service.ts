import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface DatabaseTelemetry {
  connected: boolean;
  provider: string;
  latencyMs: number;
}

export interface RateLimitingTelemetry {
  contactPolicy: string;
  visitorPolicy: string;
  playgroundPolicy: string;
}

export interface HealthTelemetryResponse {
  status: string;
  serverTime: string;
  runtime?: string;
  environment?: string;
  uptimeSeconds?: number;
  database?: DatabaseTelemetry;
  rateLimiting?: RateLimitingTelemetry;
  emailTransport?: string;
  clientRttMs?: number;
  errorMessage?: string;
}

export interface PlaygroundCallResult {
  id: number;
  method: 'GET' | 'POST';
  endpoint: string;
  status: number;
  clientRttMs: number;
  retryAfterSeconds?: number;
  body: any;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class TelemetryService {
  private readonly apiBase = environment.apiUrl;
  private callCounter = 0;

  private openSubject = new BehaviorSubject<boolean>(false);
  private snapshotSubject = new BehaviorSubject<HealthTelemetryResponse | null>(null);

  isOpen$ = this.openSubject.asObservable();
  snapshot$ = this.snapshotSubject.asObservable();

  constructor(private http: HttpClient) {}

  get isOpen(): boolean {
    return this.openSubject.value;
  }

  open(): void {
    this.openSubject.next(true);
  }

  close(): void {
    this.openSubject.next(false);
  }

  toggle(): void {
    this.openSubject.next(!this.openSubject.value);
  }

  fetchHealthTelemetry(): Observable<HealthTelemetryResponse> {
    const startedAt = performance.now();
    return this.http.get<HealthTelemetryResponse>(`${this.apiBase}/health`).pipe(
      map((res) => ({
        ...res,
        clientRttMs: Math.round(performance.now() - startedAt)
      })),
      tap((snapshot) => this.snapshotSubject.next(snapshot)),
      catchError((err: HttpErrorResponse) => {
        const offlineSnapshot: HealthTelemetryResponse = {
          status: 'Offline',
          serverTime: new Date().toISOString(),
          clientRttMs: Math.round(performance.now() - startedAt),
          errorMessage: err.message || 'Could not reach Portfolio API'
        };
        this.snapshotSubject.next(offlineSnapshot);
        return of(offlineSnapshot);
      })
    );
  }

  pingPlayground(): Observable<PlaygroundCallResult> {
    const startedAt = performance.now();
    return this.http.get<any>(`${this.apiBase}/playground/ping`, { observe: 'response' }).pipe(
      map((res) => ({
        id: ++this.callCounter,
        method: 'GET' as const,
        endpoint: '/api/playground/ping',
        status: res.status,
        clientRttMs: Math.round(performance.now() - startedAt),
        body: res.body,
        timestamp: new Date().toLocaleTimeString()
      })),
      catchError((err: HttpErrorResponse) =>
        of(this.mapErrorResult('GET', '/api/playground/ping', err, startedAt))
      )
    );
  }

  runDryRunValidation(payload: {
    name: string;
    email: string;
    message: string;
  }): Observable<PlaygroundCallResult> {
    const startedAt = performance.now();
    return this.http
      .post<any>(`${this.apiBase}/playground/validate`, payload, { observe: 'response' })
      .pipe(
        map((res) => ({
          id: ++this.callCounter,
          method: 'POST' as const,
          endpoint: '/api/playground/validate',
          status: res.status,
          clientRttMs: Math.round(performance.now() - startedAt),
          body: res.body,
          timestamp: new Date().toLocaleTimeString()
        })),
        catchError((err: HttpErrorResponse) =>
          of(this.mapErrorResult('POST', '/api/playground/validate', err, startedAt))
        )
      );
  }

  private mapErrorResult(
    method: 'GET' | 'POST',
    endpoint: string,
    err: HttpErrorResponse,
    startedAt: number
  ): PlaygroundCallResult {
    const headerRetry = Number(err.headers?.get('Retry-After'));
    const bodyRetry = Number(err.error?.retryAfterSeconds);
    const retryAfterSeconds =
      Number.isFinite(bodyRetry) && bodyRetry > 0
        ? bodyRetry
        : Number.isFinite(headerRetry) && headerRetry > 0
          ? headerRetry
          : undefined;

    return {
      id: ++this.callCounter,
      method,
      endpoint,
      status: err.status || 0,
      clientRttMs: Math.round(performance.now() - startedAt),
      retryAfterSeconds,
      body: err.error || { message: err.message || 'Request failed' },
      timestamp: new Date().toLocaleTimeString()
    };
  }
}
