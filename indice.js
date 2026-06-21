function encontrarIndices(arr) {
    let iMaior = 0;
    let iMenor = 0;

    arr.forEach((v, i) => {
        if (v > arr[iMaior]) iMaior = i;
        if (v < arr[iMenor]) iMenor = i;
    });

    return {
        iMaior,
        iMenor
    };
}

module.exports = {
    encontrarIndices
};