import { Component, OnDestroy } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ContactService } from 'src/app/services/contact.service';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from 'src/app/services/translation.service';

function trimmedMinLength(min: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const val = (control.value || '').toString().trim();
    if (!val.length) {
      return null; // Handled by Validators.required
    }
    return val.length < min ? { trimmedMin: { requiredLength: min, actualLength: val.length } } : null;
  };
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnDestroy {
  contactForm: FormGroup;
  isSending = false;
  emailCopied = false;
  showPhone = false;

  rateLimitSeconds = 0;
  private rateLimitTimer?: ReturnType<typeof setInterval>;

  readonly contactEmail = 'amarsharma.de@gmail.com';
  readonly contactPhone = '+49 179 7080263';

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private toastr: ToastrService,
    public i18n: TranslationService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, trimmedMinLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      message: ['', [Validators.required, trimmedMinLength(10), Validators.maxLength(1000)]]
    });
  }

  get name() {
    return this.contactForm.get('name');
  }

  get email() {
    return this.contactForm.get('email');
  }

  get message() {
    return this.contactForm.get('message');
  }

  get messageLength(): number {
    return ((this.message?.value || '') as string).trim().length;
  }

  copyEmail(): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(this.contactEmail);
    }
    this.emailCopied = true;
    setTimeout(() => {
      this.emailCopied = false;
    }, 2000);
  }

  revealPhone(): void {
    this.showPhone = true;
  }

  private startRateLimitCountdown(seconds: number): void {
    if (this.rateLimitTimer) {
      clearInterval(this.rateLimitTimer);
    }
    this.rateLimitSeconds = Math.max(1, seconds);
    this.rateLimitTimer = setInterval(() => {
      this.rateLimitSeconds--;
      if (this.rateLimitSeconds <= 0 && this.rateLimitTimer) {
        clearInterval(this.rateLimitTimer);
        this.rateLimitTimer = undefined;
      }
    }, 1000);
  }

  private getFirstClientValidationMessage(): string {
    const c = this.i18n.t.contactSection;
    if (this.name?.errors) {
      if (this.name.errors['required']) return c.nameRequired;
      if (this.name.errors['trimmedMin']) return c.nameMinLength;
      if (this.name.errors['maxlength']) return c.nameMaxLength;
    }
    if (this.email?.errors) {
      if (this.email.errors['required']) return c.emailRequired;
      if (this.email.errors['email']) return c.emailInvalid;
    }
    if (this.message?.errors) {
      if (this.message.errors['required']) return c.messageRequired;
      if (this.message.errors['trimmedMin']) return c.messageMinLength;
      if (this.message.errors['maxlength']) return c.messageMaxLength;
    }
    return c.fixFormWarning;
  }

  onSubmit(): void {
    if (this.rateLimitSeconds > 0) {
      this.toastr.warning(`${this.i18n.t.contactSection.rateLimitMsg} (${this.rateLimitSeconds}s)`, '');
      return;
    }

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.toastr.warning(this.getFirstClientValidationMessage(), '');
      return;
    }

    this.isSending = true;
    const payload = {
      name: (this.name?.value || '').trim(),
      email: (this.email?.value || '').trim(),
      message: (this.message?.value || '').trim()
    };

    this.contactService.sendMessage(payload).subscribe({
      next: (res: any) => {
        this.isSending = false;
        if (res?.emailSent === false) {
          this.toastr.warning(this.i18n.t.contactSection.savedNoEmailMsg, '');
          this.contactForm.reset();
        } else if (res?.message === 'Message received successfully') {
          this.toastr.success(this.i18n.t.contactSection.successMsg, '');
          this.contactForm.reset();
        } else {
          this.toastr.warning(this.i18n.t.contactSection.unexpectedMsg, '');
        }
      },
      error: (err) => {
        this.isSending = false;
        if (err.status === 0) {
          this.toastr.error(this.i18n.t.contactSection.apiOfflineMsg, '');
        } else if (err.status === 429) {
          const wait = Number(err.error?.retryAfterSeconds) || 60;
          this.startRateLimitCountdown(wait);
          this.toastr.warning(err.error?.message || this.i18n.t.contactSection.rateLimitMsg, '');
        } else if (err.status === 400 && err.error?.errors) {
          const errors = err.error.errors;
          const firstKey = Object.keys(errors)[0];
          const firstError = errors[firstKey][0];
          this.toastr.warning(firstError, '');
        } else {
          this.toastr.error(err.error?.message || this.i18n.t.contactSection.errorMsg, '');
        }
      }
    });
  }

  ngOnDestroy(): void {
    if (this.rateLimitTimer) {
      clearInterval(this.rateLimitTimer);
    }
  }
}
