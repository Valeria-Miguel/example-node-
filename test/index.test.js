const hash = require('./testindex');

test('Verificar Hash', () => {
  const message = 'contrasena';
  const expectedHash = 'cdcb7422ca0fe077931b84e6fb7e6dfb7d6678dc7e9ae9c4335e98edc7d5761a';
  expect(hash(message)).toBe(expectedHash);
});