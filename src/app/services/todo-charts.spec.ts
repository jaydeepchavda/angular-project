import { TestBed } from '@angular/core/testing';

import { TodoCharts } from './todo-charts';

describe('TodoCharts', () => {
  let service: TodoCharts;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoCharts);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
