import { Component } from '@angular/core';
import { SegmentedNavComponent } from '../../shared/components/segmented-nav-component/segmented-nav-component';
import { FooterComponent } from '../home-page/components/footer-component/footer-component';
import { HeroProfileComponent } from './components/hero-profile-component/hero-profile-component';
import { AboutMeComponent } from './components/about-me-component/about-me-component';

@Component({
  selector: 'app-about-page',
  imports: [SegmentedNavComponent, FooterComponent, HeroProfileComponent, AboutMeComponent],
  templateUrl: './about-page.html',
  styleUrl: './about-page.css',
})
export class AboutPage {}
