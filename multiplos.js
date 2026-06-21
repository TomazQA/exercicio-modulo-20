function somaMultiplos() {
    let soma = 0;

    for (let n = 1; n < 1000; n++) {
        if (n % 5 === 0 || n % 7 === 0) {
            soma += n;
        }
    }

    return soma;
}

module.exports = {
    somaMultiplos
};