import { Component } from '@angular/core';
import { TechStackSliderComponent } from '../tech-stack-slider-component/tech-stack-slider-component';
import { SocialInfoComponent } from '../social-info-component/social-info-component';

import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero-profile-component',
  imports: [TechStackSliderComponent, SocialInfoComponent, RouterModule],
  templateUrl: './hero-profile-component.html',
  styleUrl: './hero-profile-component.css',
})
export class HeroProfileComponent {}
