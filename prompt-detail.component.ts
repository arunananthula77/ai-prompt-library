import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PromptDetail, PromptService } from '../../services/prompt.service';

@Component({
  selector: 'app-prompt-detail',
  templateUrl: './prompt-detail.component.html',
  styleUrls: ['./prompt-detail.component.css'],
})
export class PromptDetailComponent implements OnInit {
  prompt: PromptDetail | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private promptService: PromptService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.promptService.getPrompt(id).subscribe({
      next: (data) => { this.prompt = data; this.loading = false; },
      error: (err) => { this.error = err.status === 404 ? 'Prompt not found.' : 'Failed to load prompt.'; this.loading = false; },
    });
  }

  goBack(): void { this.router.navigate(['/prompts']); }
  getComplexityLabel(c: number): string { if (c <= 3) return 'LOW'; if (c <= 6) return 'MID'; return 'HIGH'; }
  getComplexityClass(c: number): string { if (c <= 3) return 'badge-low'; if (c <= 6) return 'badge-mid'; return 'badge-high'; }
  formatDate(dateStr: string): string { return new Date(dateStr).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  getComplexityWidth(c: number): string { return (c / 10 * 100) + '%'; }
}
