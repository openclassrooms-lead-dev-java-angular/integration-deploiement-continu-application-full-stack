import { isDevMode } from '@angular/core';
import { API_BASE_URL } from './config';

describe('API_BASE_URL', () => {
  it('should use localhost in development mode', () => {
    if (isDevMode()) {
      expect(API_BASE_URL).toBe('http://localhost:8080');
    }
  });

  it('should not use localhost in production mode', () => {
    if (!isDevMode()) {
      expect(API_BASE_URL).toBe('');
    }
  })
});
