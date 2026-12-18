import { Component } from '@angular/core';
import { SkillGroup } from 'src/app/data/translations';
import { TranslationService } from 'src/app/services/translation.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  selectedCategory = 'all';
  readonly ringRadius = 32;
  readonly ringCircumference = 2 * Math.PI * 32;

  constructor(public i18n: TranslationService) {}

  get visibleGroups(): SkillGroup[] {
    const groups = this.i18n.t.skillsSection.groups;
    if (this.selectedCategory === 'all') {
      return groups;
    }
    return groups.filter((g) => g.id === this.selectedCategory);
  }

  getCoreSkills(group: SkillGroup) {
    return group.skills.filter((s) => s.highlight);
  }

  getDashOffset(level: number): number {
    return this.ringCircumference - (level / 100) * this.ringCircumference;
  }

  selectCategory(id: string): void {
    this.selectedCategory = id;
  }
}
