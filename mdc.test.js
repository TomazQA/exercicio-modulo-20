const { mdc } = require('./mdc');

describe('MDC', () => {
    test('deve retornar 6 para 48 e 18', () => {
        expect(mdc(48, 18)).toBe(6);
    });
});