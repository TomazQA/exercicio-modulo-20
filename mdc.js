function mdc(a, b) {
    b = Math.abs(b);

    while (b !== 0) {
        const r = a % b;
        a = b;
        b = r;
    }

    return a;
}

module.exports = {
    mdc
};