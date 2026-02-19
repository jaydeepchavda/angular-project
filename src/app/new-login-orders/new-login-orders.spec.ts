import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewLoginOrders } from './new-login-orders';

describe('NewLoginOrders', () => {
  let component: NewLoginOrders;
  let fixture: ComponentFixture<NewLoginOrders>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewLoginOrders]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewLoginOrders);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
