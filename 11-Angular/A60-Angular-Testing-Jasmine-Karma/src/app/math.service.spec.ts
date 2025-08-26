import { TestBed } from '@angular/core/testing';

import { MathService } from './math.service';

describe('MathService', () => {
  let service: MathService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MathService);
  });

  it('ahould add two numbers correctly',() => {
    expect(service.add(10, 5)).toBe(15);
  });

  it('should subtract two numbers correctly', () => {
    expect(service.subtract(5, 3)).toBe(2);
  });     
  it('should multiply two numbers correctly', () => {
    expect(service.multiply(5, 10)).toBe(50);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
