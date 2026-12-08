import add from './math.js';

test('Adding two numbers', () => {
    expect(add(1, 2)).toBe(3);
});