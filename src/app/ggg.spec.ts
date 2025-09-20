import { TestBed } from '@angular/core/testing';

import { Ggg } from './ggg';

describe('Ggg', () => {
  let service: Ggg;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Ggg);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
