import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserLC } from './user-lc';

describe('UserLC', () => {
  let component: UserLC;
  let fixture: ComponentFixture<UserLC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserLC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserLC);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
