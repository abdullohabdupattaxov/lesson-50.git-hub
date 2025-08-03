let sonlar = [2, 4, 9, 10, 45, 67, 8, 90];
console.log(sonlar, ',1,2,2,34,45,5,56,5,34 ');



let juftSonlar = sonlar.filter(function(son) {
    return son % 2 === 0;
});


console.log(juftSonlar, '1,2,2,3,2,,2,12,1,2,3,3,44,');
