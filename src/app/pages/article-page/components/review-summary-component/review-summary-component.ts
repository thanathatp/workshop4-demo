import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { RatingModule } from 'primeng/rating';
import { ProgressBarModule } from 'primeng/progressbar';
import { ToastModule } from 'primeng/toast';

import { ReviewSummary } from './types';

@Component({
  selector: 'app-review-summary-component',
  imports: [FormsModule, RatingModule, ProgressBarModule, ToastModule],
  templateUrl: './review-summary-component.html',
  styleUrl: './review-summary-component.css',
})
export class ReviewSummaryComponent {
  mockRating: number = 1;

  @Input({ required: true }) reviewSummary: ReviewSummary = {
    avgRating: 0,
    percent5Star: 0,
    percent4Star: 0,
    percent3Star: 0,
    percent2Star: 0,
    percent1Star: 0,
    totalReviews: 0,
  };
  
}
