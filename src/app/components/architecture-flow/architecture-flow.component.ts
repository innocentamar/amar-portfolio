import { Component } from '@angular/core';
import { TranslationService } from 'src/app/services/translation.service';

@Component({
  selector: 'app-architecture-flow',
  templateUrl: './architecture-flow.component.html',
  styleUrls: ['./architecture-flow.component.css']
})
export class ArchitectureFlowComponent {
  mode: 'optimized' | 'legacy' = 'optimized';
  selectedStepId = 'api';

  constructor(public i18n: TranslationService) {}

  get selectedStep() {
    const steps = this.i18n.t.architecture.steps;
    return steps.find((s) => s.id === this.selectedStepId) || steps[0];
  }

  setMode(mode: 'optimized' | 'legacy'): void {
    this.mode = mode;
  }

  selectStep(id: string): void {
    this.selectedStepId = id;
  }
}
