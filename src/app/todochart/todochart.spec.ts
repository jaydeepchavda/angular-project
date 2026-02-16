import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todochart } from './todochart';

describe('Todochart', () => {
  let component: Todochart;
  let fixture: ComponentFixture<Todochart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Todochart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todochart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
