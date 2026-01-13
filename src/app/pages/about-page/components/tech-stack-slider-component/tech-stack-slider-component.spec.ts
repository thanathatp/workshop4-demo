import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechStackSliderComponent } from './tech-stack-slider-component';

describe('TechStackSliderComponent', () => {
  let component: TechStackSliderComponent;
  let fixture: ComponentFixture<TechStackSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechStackSliderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechStackSliderComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
