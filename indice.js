const arr = [10, -3, 25, 7, 0, 12];
let iMaior = 0, iMenor = 0;

arr.forEach((v, i) => {
    if (v > arr[iMaior]) iMaior = i;
    if (v < arr[iMenor]) iMenor = i;
});

console.log(iMaior, iMenor);
