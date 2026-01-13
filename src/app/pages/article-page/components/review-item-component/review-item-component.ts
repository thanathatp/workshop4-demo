import { Component } from '@angular/core';
import { Review } from './types';
import { Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AvatarModule } from 'primeng/avatar';
import { RatingModule } from 'primeng/rating';

@Component({
  selector: 'app-review-item-component',
  imports: [AvatarModule, RatingModule, FormsModule],
  templateUrl: './review-item-component.html',
  styleUrl: './review-item-component.css',
})
export class ReviewItemComponent {
  @Input() review: Review = {
    username: '',
    rating: 0,
    comment: '',
  };
}
