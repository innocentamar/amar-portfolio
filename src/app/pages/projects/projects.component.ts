import { Component, HostListener } from '@angular/core';
import { ProjectItem } from 'src/app/data/translations';
import { TranslationService } from 'src/app/services/translation.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  selectedProjectId: string | null = null;

  constructor(public i18n: TranslationService) {}

  get selectedProject(): ProjectItem | null {
    if (!this.selectedProjectId) {
      return null;
    }
    return (
      this.i18n.t.projectsSection.items.find((p) => p.id === this.selectedProjectId) || null
    );
  }

  openDetails(project: ProjectItem): void {
    this.selectedProjectId = project.id;
  }

  closeDetails(): void {
    this.selectedProjectId = null;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeDetails();
  }
}
