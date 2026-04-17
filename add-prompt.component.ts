import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PromptService } from '../../services/prompt.service';

@Component({
  selector: 'app-add-prompt',
  templateUrl: './add-prompt.component.html',
  styleUrls: ['./add-prompt.component.css'],
})
export class AddPromptComponent {
  promptForm: FormGroup;
  submitting = false;
  submitError = '';
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private promptService: PromptService,
    private router: Router
  ) {
    this.promptForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
      content: ['', [Validators.required, Validators.minLength(20)]],
      complexity: [5, [Validators.required, Validators.min(1), Validators.max(10)]],
    });
  }

  get title() { return this.promptForm.get('title')!; }
  get content() { return this.promptForm.get('content')!; }
  get complexity() { return this.promptForm.get('complexity')!; }

  getTitleError(): string {
    if (this.title.hasError('required')) return 'Title is required.';
    if (this.title.hasError('minlength')) return 'Title must be at least 3 characters.';
    if (this.title.hasError('maxlength')) return 'Title must be under 255 characters.';
    return '';
  }

  getContentError(): string {
    if (this.content.hasError('required')) return 'Content is required.';
    if (this.content.hasError('minlength')) return 'Content must be at least 20 characters.';
    return '';
  }

  getComplexityError(): string {
    if (this.complexity.hasError('required')) return 'Complexity is required.';
    if (this.complexity.hasError('min') || this.complexity.hasError('max')) return 'Complexity must be between 1 and 10.';
    return '';
  }

  onSubmit(): void {
    this.submitted = true;
    this.submitError = '';

    if (this.promptForm.invalid) return;

    this.submitting = true;
    this.promptService.createPrompt(this.promptForm.value).subscribe({
      next: (prompt) => {
        this.router.navigate(['/prompts', prompt.id]);
      },
      error: (err) => {
        this.submitting = false;
        if (err.error?.errors) {
          const msgs = Object.values(err.error.errors).join(' ');
          this.submitError = msgs;
        } else {
          this.submitError = 'Failed to create prompt. Please try again.';
        }
      },
    });
  }

  isFieldInvalid(field: 'title' | 'content' | 'complexity'): boolean {
    const control = this.promptForm.get(field)!;
    return control.invalid && (control.dirty || control.touched || this.submitted);
  }

  getComplexityLabel(val: number): string {
    if (val <= 3) return 'Low';
    if (val <= 6) return 'Medium';
    return 'High';
  }
}