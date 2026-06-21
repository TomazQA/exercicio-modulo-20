const { encontrarIndices } = require('./indice');

describe('Índices do maior e menor valor', () => {
    test('deve encontrar os índices corretos', () => {

        const resultado = encontrarIndices([
            10,
            -3,
            25,
            7,
            0,
            12
        ]);

        expect(resultado).toEqual({
            iMaior: 2,
            iMenor: 1
        });

    });
});