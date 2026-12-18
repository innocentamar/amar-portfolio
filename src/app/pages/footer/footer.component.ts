import { Component } from '@angular/core';
import { TranslationService } from 'src/app/services/translation.service';
import { VisitorService } from 'src/app/services/visitor.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  constructor(
    public i18n: TranslationService,
    public visitorService: VisitorService
  ) {}
}
