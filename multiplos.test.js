const { somaMultiplos } = require('./multiplos');

describe('Soma dos múltiplos', () => {
    test('deve retornar o valor correto', () => {
        expect(somaMultiplos()).toBe(156361);
    });
});