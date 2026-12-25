import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from 'src/environments/environment';
import { TelemetryService } from './telemetry.service';

describe('TelemetryService', () => {
  let service: TelemetryService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(TelemetryService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should toggle drawer open state', () => {
    expect(service.isOpen).toBeFalse();
    service.open();
    expect(service.isOpen).toBeTrue();
    service.close();
    expect(service.isOpen).toBeFalse();
  });

  it('should capture health telemetry and database info', () => {
    let result: any;
    service.fetchHealthTelemetry().subscribe((res) => (result = res));

    const req = httpMock.expectOne(`${environment.apiUrl}/health`);
    expect(req.request.method).toBe('GET');
    req.flush({
      status: 'Online',
      serverTime: '2026-12-25T21:15:00Z',
      runtime: '.NET 10.0.0',
      database: { connected: true, provider: 'Neon PostgreSQL', latencyMs: 5.2 }
    });

    expect(result.status).toBe('Online');
    expect(result.database.connected).toBeTrue();
    expect(typeof result.clientRttMs).toBe('number');
  });

  it('should map 429 rate-limit error with retryAfterSeconds on pingPlayground', () => {
    let result: any;
    service.pingPlayground().subscribe((res) => (result = res));

    const req = httpMock.expectOne(`${environment.apiUrl}/playground/ping`);
    req.flush(
      { message: 'Too many requests', retryAfterSeconds: 30 },
      { status: 429, statusText: 'Too Many Requests' }
    );

    expect(result.status).toBe(429);
    expect(result.retryAfterSeconds).toBe(30);
  });
});
