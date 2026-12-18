import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { TranslationService } from 'src/app/services/translation.service';

interface SkillRule {
  label: string;
  patterns: RegExp[];
  proof: string;
}

export interface MatchResult {
  score: number;
  matched: string[];
  additionalStrengths: string[];
  proofs: string[];
}

const CV_SKILL_RULES: SkillRule[] = [
  {
    label: 'C#',
    patterns: [/\bc#\b/i, /\bcsharp\b/i],
    proof: '3.5+ yrs C# backend engineering across Sulzer IoT & banking APIs'
  },
  {
    label: 'ASP.NET Core / .NET',
    patterns: [/\basp\.net\b/i, /\b\.net\b/i, /\bdotnet\b/i],
    proof: 'Cut ASP.NET Core API latency by ~75% at Wipro / Sulzer'
  },
  {
    label: 'Web API / RESTful APIs',
    patterns: [/\brest(ful)?\s*apis?\b/i, /\bweb\s*api\b/i, /\bschnittstellen\b/i],
    proof: 'Designed 40+ production RESTful Web APIs for L&T Dart Financial System'
  },
  {
    label: 'Angular (14+)',
    patterns: [/\bangular\b/i],
    proof: 'Built live telemetry dashboards (Sulzer BlueBox) & responsive banking UIs'
  },
  {
    label: 'TypeScript & JavaScript',
    patterns: [/\btypescript\b/i, /\bjavascript\b/i, /\bes6\b/i],
    proof: 'Component-driven Angular + TypeScript UIs with RxJS & NgRx'
  },
  {
    label: 'SQL Server & T-SQL',
    patterns: [/\bsql\s*server\b/i, /\bt-sql\b/i, /\bsql\b/i, /\bdatenbank\b/i],
    proof: 'Refactored T-SQL stored procedures & clustered indexes (+25% throughput)'
  },
  {
    label: 'Entity Framework Core & Dapper',
    patterns: [/\bentity\s*framework\b/i, /\bef\s*core\b/i, /\bdapper\b/i, /\blinq\b/i],
    proof: 'High-performance data access with EF Core, Dapper, ADO.NET & LINQ'
  },
  {
    label: 'Microsoft Azure',
    patterns: [/\bazure\b/i, /\bcloud\b/i],
    proof: '99.9% uptime across Azure App Services, Blob Storage, Containers & Azure SQL'
  },
  {
    label: 'Docker & Kubernetes',
    patterns: [/\bdocker\b/i, /\bkubernetes\b/i, /\bk8s\b/i, /\bcontainer\b/i],
    proof: 'Isolated distributed failures across Docker & Azure Container Instances'
  },
  {
    label: 'CI/CD (GitHub Actions / Jenkins / Azure DevOps)',
    patterns: [/\bci\/cd\b/i, /\bgithub\s*actions\b/i, /\bjenkins\b/i, /\bazure\s*devops\b/i],
    proof: 'Automated build, test, and deployment workflows with CI/CD pipelines'
  },
  {
    label: 'Microservices & Clean Architecture',
    patterns: [/\bmicroservices?\b/i, /\bclean\s*architecture\b/i, /\bsolid\b/i, /\bcqrs\b/i],
    proof: 'Re-architected REST & microservice serialization pipelines (-75% latency)'
  },
  {
    label: 'OAuth 2.0 & JWT',
    patterns: [/\boauth\b/i, /\bjwt\b/i, /\bsicherheit\b/i, /\bsecurity\b/i],
    proof: 'Implemented OAuth 2.0, JWT role authorization & zero-AI compliance'
  },
  {
    label: 'RxJS & NgRx',
    patterns: [/\brxjs\b/i, /\bngrx\b/i, /\bstate\s*management\b/i],
    proof: 'Reactive Angular state management and async stream handling'
  },
  {
    label: 'Testing (xUnit / NUnit / Moq / Postman)',
    patterns: [/\bxunit\b/i, /\bnunit\b/i, /\bmoq\b/i, /\bunit\s*test/i, /\bpostman\b/i],
    proof: 'Automated unit/integration test suites and API contract verification'
  },
  {
    label: 'Swagger / OpenAPI',
    patterns: [/\bswagger\b/i, /\bopenapi\b/i],
    proof: 'Documented and versioned REST contracts with Swagger / OpenAPI'
  },
  {
    label: 'Agile / Scrum / DACH Collaboration',
    patterns: [/\bagile\b/i, /\bscrum\b/i, /\bjira\b/i, /\bconfluence\b/i, /\bberlin\b/i, /\bgermany\b/i, /\bdeutschland\b/i],
    proof: 'Worked directly with 10+ Swiss & Indian stakeholders; based in Berlin'
  }
];

const EXTRA_TECH_TOKENS = [
  'python', 'java', 'spring boot', 'react', 'vue', 'aws', 'gcp', 'terraform',
  'graphql', 'kafka', 'redis', 'mongodb', 'postgresql', 'go', 'rust'
];

@Component({
  selector: 'app-job-matcher',
  templateUrl: './job-matcher.component.html',
  styleUrls: ['./job-matcher.component.css']
})
export class JobMatcherComponent {
  jdControl = new FormControl('');
  result: MatchResult | null = null;
  showEmptyWarning = false;

  constructor(public i18n: TranslationService) {}

  useSample(text: string): void {
    this.jdControl.setValue(text);
    this.showEmptyWarning = false;
    this.analyze();
  }

  clear(): void {
    this.jdControl.setValue('');
    this.result = null;
    this.showEmptyWarning = false;
  }

  analyze(): void {
    const raw = (this.jdControl.value || '').trim();
    if (!raw) {
      this.showEmptyWarning = true;
      this.result = null;
      return;
    }
    this.showEmptyWarning = false;

    const matchedRules = CV_SKILL_RULES.filter((rule) =>
      rule.patterns.some((rx) => rx.test(raw))
    );
    const matched = matchedRules.map((r) => r.label);
    const proofs = matchedRules.slice(0, 4).map((r) => r.proof);

    // Check extra tech tokens mentioned in JD that are outside core CV list
    const lower = raw.toLowerCase();
    const extraAsked = EXTRA_TECH_TOKENS.filter((token) =>
      new RegExp(`\\b${token.replace('.', '\\.')}\\b`, 'i').test(lower)
    );

    const totalDetected = matched.length + extraAsked.length;
    let score = 0;

    if (matched.length === 0 && extraAsked.length === 0) {
      score = 65;
    } else if (totalDetected > 0) {
      const ratio = matched.length / totalDetected;
      const depthBonus = Math.min(matched.length * 2, 14);
      score = Math.round(Math.min(98, Math.max(52, ratio * 84 + depthBonus)));
    }

    const additionalStrengths = CV_SKILL_RULES
      .filter((r) => !matched.includes(r.label))
      .slice(0, 6)
      .map((r) => r.label);

    if (proofs.length === 0) {
      proofs.push(
        '3.5+ yrs Full Stack .NET & Angular experience across Sulzer (Switzerland) & FinTech',
        'German Chancenkarte (Legal Work Rights in Berlin • 2-Week Trial Allowed)'
      );
    }

    this.result = {
      score,
      matched,
      additionalStrengths,
      proofs
    };
  }
}
