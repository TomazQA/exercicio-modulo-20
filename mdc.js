
function mdc(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
        const r = a % b;
        a = b;
        b = r;
    }
    return a;
}


console.log("MDC de 48 e 18 =", mdc(48, 18));
