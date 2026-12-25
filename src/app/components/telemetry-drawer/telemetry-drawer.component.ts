import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { concatMap, from, Subscription } from 'rxjs';
import { LangCode } from 'src/app/data/translations';
import {
  HealthTelemetryResponse,
  PlaygroundCallResult,
  TelemetryService
} from 'src/app/services/telemetry.service';
import { TranslationService } from 'src/app/services/translation.service';

interface DrawerCopy {
  title: string;
  subtitle: string;
  refreshBtn: string;
  refreshing: string;
  apiStatusLabel: string;
  dbLabel: string;
  runtimeLabel: string;
  transportLabel: string;
  connected: string;
  disconnected: string;
  rateSectionTitle: string;
  rateSectionDesc: string;
  singlePingBtn: string;
  burstTestBtn: string;
  burstRunning: string;
  clearLogsBtn: string;
  validationSectionTitle: string;
  validationSectionDesc: string;
  presetValid: string;
  presetShort: string;
  presetXss: string;
  nameLabel: string;
  emailLabel: string;
  messageLabel: string;
  runValidateBtn: string;
  running: string;
  latestJsonTitle: string;
  emptyJson: string;
}

const DRAWER_COPY: Record<LangCode, DrawerCopy> = {
  en: {
    title: 'Live .NET 10 Telemetry & API Lab',
    subtitle: 'Inspect live Render API latency, Neon PostgreSQL connectivity, rate limiting, and validation.',
    refreshBtn: 'Refresh Telemetry',
    refreshing: 'Probing...',
    apiStatusLabel: 'API & RTT',
    dbLabel: 'Neon PostgreSQL',
    runtimeLabel: '.NET Runtime',
    transportLabel: 'Mail Transport',
    connected: 'Connected',
    disconnected: 'Unavailable',
    rateSectionTitle: '1. Live Rate-Limiter Sandbox (6 req / 30s)',
    rateSectionDesc: 'Send single pings or trigger an 8x burst against GET /api/playground/ping to watch 429 protection live.',
    singlePingBtn: 'Send Ping',
    burstTestBtn: 'Burst Test (8x)',
    burstRunning: 'Bursting...',
    clearLogsBtn: 'Clear',
    validationSectionTitle: '2. Dry-Run Validation & XSS Preview',
    validationSectionDesc: 'Tests POST /api/playground/validate without writing to the database or sending any email.',
    presetValid: 'Valid Recruiter',
    presetShort: 'Too Short',
    presetXss: 'XSS Input',
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    runValidateBtn: 'Run Dry-Run Validation',
    running: 'Testing...',
    latestJsonTitle: 'Latest Live JSON Response',
    emptyJson: 'Run any probe or request above to inspect the live response payload.'
  },
  de: {
    title: 'Live .NET 10 Telemetrie & API-Labor',
    subtitle: 'Prüfen Sie Render-API-Latenz, Neon-PostgreSQL-Verbindung, Rate-Limiting und Validierung live.',
    refreshBtn: 'Telemetrie aktualisieren',
    refreshing: 'Prüfe...',
    apiStatusLabel: 'API & Latenz',
    dbLabel: 'Neon PostgreSQL',
    runtimeLabel: '.NET-Laufzeit',
    transportLabel: 'E-Mail-Transport',
    connected: 'Verbunden',
    disconnected: 'Nicht verfügbar',
    rateSectionTitle: '1. Live Rate-Limiter Sandbox (6 Anfragen / 30s)',
    rateSectionDesc: 'Einzel-Ping oder 8x Burst-Test auf GET /api/playground/ping senden, um HTTP 429 live zu sehen.',
    singlePingBtn: 'Ping senden',
    burstTestBtn: 'Burst-Test (8x)',
    burstRunning: 'Läuft...',
    clearLogsBtn: 'Leeren',
    validationSectionTitle: '2. Dry-Run Validierung & XSS-Vorschau',
    validationSectionDesc: 'Testet POST /api/playground/validate ohne Datenbank-Eintrag oder E-Mail-Versand.',
    presetValid: 'Gültig',
    presetShort: 'Zu kurz',
    presetXss: 'XSS-Eingabe',
    nameLabel: 'Name',
    emailLabel: 'E-Mail',
    messageLabel: 'Nachricht',
    runValidateBtn: 'Validierung testen',
    running: 'Teste...',
    latestJsonTitle: 'Letzte Live-JSON-Antwort',
    emptyJson: 'Starten Sie oben einen Test, um die echte API-Antwort anzuzeigen.'
  },
  hi: {
    title: 'लाइव .NET 10 टेलीमेट्री और API लैब',
    subtitle: 'लाइव Render API लेटेंसी, Neon PostgreSQL कनेक्शन, रेट-लिमिटिंग और वैलिडेशन यहाँ टेस्ट करें।',
    refreshBtn: 'टेलीमेट्री रिफ्रेश करें',
    refreshing: 'जाँच जारी...',
    apiStatusLabel: 'API व RTT',
    dbLabel: 'Neon PostgreSQL',
    runtimeLabel: '.NET रनटाइम',
    transportLabel: 'ईमेल ट्रांसपोर्ट',
    connected: 'कनेक्टेड',
    disconnected: 'उपलब्ध नहीं',
    rateSectionTitle: '1. लाइव रेट-लिमिटर सैंडबॉक्स (6 req / 30s)',
    rateSectionDesc: 'HTTP 429 प्रोटेक्शन लाइव देखने के लिए सिंगल पिंग या 8x बर्स्ट टेस्ट चलाएं।',
    singlePingBtn: 'पिंग भेजें',
    burstTestBtn: 'बर्स्ट टेस्ट (8x)',
    burstRunning: 'चल रहा है...',
    clearLogsBtn: 'साफ़ करें',
    validationSectionTitle: '2. ड्राई-रन वैलिडेशन व XSS प्रीव्यू',
    validationSectionDesc: 'बिना डेटाबेस में सेव किए या ईमेल भेजे POST /api/playground/validate टेस्ट करें।',
    presetValid: 'मान्य इनपुट',
    presetShort: 'बहुत छोटा',
    presetXss: 'XSS टेस्ट',
    nameLabel: 'नाम',
    emailLabel: 'ईमेल',
    messageLabel: 'संदेश',
    runValidateBtn: 'ड्राई-रन वैलिडेशन चलाएं',
    running: 'टेस्ट जारी...',
    latestJsonTitle: 'ताज़ा लाइव JSON रिस्पॉन्स',
    emptyJson: 'लाइव रिस्पॉन्स देखने के लिए ऊपर कोई टेस्ट चलाएं।'
  }
};

@Component({
  selector: 'app-telemetry-drawer',
  templateUrl: './telemetry-drawer.component.html',
  styleUrls: ['./telemetry-drawer.component.css']
})
export class TelemetryDrawerComponent implements OnInit, OnDestroy {
  isOpen = false;
  isProbing = false;
  isBursting = false;
  isValidating = false;

  telemetry: HealthTelemetryResponse | null = null;
  callLogs: PlaygroundCallResult[] = [];
  latestPayloadText = '';

  dryName = 'Berlin Tech Lead';
  dryEmail = 'hiring.team@example.de';
  dryMessage = 'Interested in discussing .NET Core and Angular full-stack opportunities in Berlin.';

  private subs = new Subscription();

  constructor(
    public telemetryService: TelemetryService,
    public i18n: TranslationService
  ) {}

  get copy(): DrawerCopy {
    return DRAWER_COPY[this.i18n.currentLang] || DRAWER_COPY.en;
  }

  ngOnInit(): void {
    this.subs.add(
      this.telemetryService.isOpen$.subscribe((open) => {
        this.isOpen = open;
        if (open && !this.telemetry) {
          this.refreshTelemetry();
        }
      })
    );

    this.subs.add(
      this.telemetryService.snapshot$.subscribe((snap) => {
        if (snap) {
          this.telemetry = snap;
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen) {
      this.close();
    }
  }

  close(): void {
    this.telemetryService.close();
  }

  refreshTelemetry(): void {
    if (this.isProbing) {
      return;
    }
    this.isProbing = true;
    this.telemetryService.fetchHealthTelemetry().subscribe((snap) => {
      this.isProbing = false;
      this.latestPayloadText = JSON.stringify(snap, null, 2);
    });
  }

  sendSinglePing(): void {
    this.telemetryService.pingPlayground().subscribe((res) => {
      this.recordCall(res);
    });
  }

  runBurstTest(): void {
    if (this.isBursting) {
      return;
    }
    this.isBursting = true;
    const indices = [1, 2, 3, 4, 5, 6, 7, 8];

    from(indices)
      .pipe(concatMap(() => this.telemetryService.pingPlayground()))
      .subscribe({
        next: (res) => this.recordCall(res),
        complete: () => {
          this.isBursting = false;
        },
        error: () => {
          this.isBursting = false;
        }
      });
  }

  clearLogs(): void {
    this.callLogs = [];
  }

  applyPreset(preset: 'valid' | 'short' | 'xss'): void {
    if (preset === 'valid') {
      this.dryName = 'Berlin Tech Lead';
      this.dryEmail = 'hiring.team@example.de';
      this.dryMessage =
        'Interested in discussing .NET Core and Angular full-stack opportunities in Berlin.';
      return;
    }
    if (preset === 'short') {
      this.dryName = 'A';
      this.dryEmail = 'not-an-email';
      this.dryMessage = 'Hi';
      return;
    }
    this.dryName = '<b>Recruiter</b>';
    this.dryEmail = 'security.audit@example.de';
    this.dryMessage = '<script>alert("xss")</script> Testing API encoding & length checks.';
  }

  runDryRunValidation(): void {
    if (this.isValidating) {
      return;
    }
    this.isValidating = true;
    this.telemetryService
      .runDryRunValidation({
        name: this.dryName,
        email: this.dryEmail,
        message: this.dryMessage
      })
      .subscribe((res) => {
        this.isValidating = false;
        this.recordCall(res);
      });
  }

  private recordCall(res: PlaygroundCallResult): void {
    this.callLogs = [res, ...this.callLogs].slice(0, 12);
    this.latestPayloadText = JSON.stringify(res.body, null, 2);
  }
}
