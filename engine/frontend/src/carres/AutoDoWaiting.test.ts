import { describe, expect, it } from 'vitest';
import { reasonOf } from './AutoDoWaiting';

describe('why a Delivery Order has not opened by itself', () => {
  it('turns the door code into a plain word and keeps its sentence', () => {
    expect(reasonOf('short_stock: Stock not enough at the selected warehouse for 1 line.')).toEqual({
      word: 'Short in the warehouse', detail: 'Stock not enough at the selected warehouse for 1 line.',
    });
    expect(reasonOf('items_not_ready')).toEqual({ word: 'Goods not ready', detail: null });
  });
  it('an unknown code or none still says something', () => {
    expect(reasonOf('http_503: down')).toEqual({ word: 'Could not open', detail: 'down' });
    expect(reasonOf(null)).toEqual({ word: 'Could not open', detail: null });
  });
});
