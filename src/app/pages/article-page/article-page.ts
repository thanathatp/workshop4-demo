import { Component, inject, OnInit, signal, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SegmentedNavComponent } from '../../shared/components/segmented-nav-component/segmented-nav-component';
import { ReviewItemComponent } from './components/review-item-component/review-item-component';
import { WriteReviewComponent } from './components/write-review-component/write-review-component';
import { ReviewSummaryComponent } from './components/review-summary-component/review-summary-component';
import { ArticleService } from './article-service';
import { Review } from './components/review-item-component/types';
import { ReviewSummary } from './components/review-summary-component/types';

@Component({
  selector: 'app-article-page',
  imports: [
    CommonModule,
    SegmentedNavComponent,
    ReviewItemComponent,
    WriteReviewComponent,
    ReviewSummaryComponent,
  ],
  templateUrl: './article-page.html',
  styleUrl: './article-page.css',
})
export class ArticlePage implements OnInit {
  private readonly reviewService = inject(ArticleService);
  reviews = signal<Review[]>([]);
  reviewSummary = signal<ReviewSummary>({
    avgRating: 0,
    percent5Star: 0,
    percent4Star: 0,
    percent3Star: 0,
    percent2Star: 0,
    percent1Star: 0,
    totalReviews: 0,
  });

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    this.reviewService.getReviews().subscribe((reviews) => {
      console.log('Loaded reviews:', this.reviews);
      this.reviews.set(reviews);

      this.reviewSummary.set(this.calculateReviewSummary(reviews));
    });
  }

  private calculateReviewSummary(reviews: Review[]): ReviewSummary {
    const totalReviews = reviews.length;
    if (totalReviews === 0) {
      return {
        avgRating: 0,
        percent5Star: 0,
        percent4Star: 0,
        percent3Star: 0,
        percent2Star: 0,
        percent1Star: 0,
        totalReviews: 0,
      };
    }

    const ratings = reviews.map((review) => review.rating);
    const avgRating = ratings.reduce((sum, rating) => sum + rating, 0) / totalReviews;

    const countByRating = ratings.reduce((acc, rating) => {
      acc[rating] = (acc[rating] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);

    return {
      avgRating,
      percent5Star: Math.floor(((countByRating[5] || 0) / totalReviews) * 100),
      percent4Star: Math.floor(((countByRating[4] || 0) / totalReviews) * 100),
      percent3Star: Math.floor(((countByRating[3] || 0) / totalReviews) * 100),
      percent2Star: Math.floor(((countByRating[2] || 0) / totalReviews) * 100),
      percent1Star: Math.floor(((countByRating[1] || 0) / totalReviews) * 100),
      totalReviews,
    };
  }
}
