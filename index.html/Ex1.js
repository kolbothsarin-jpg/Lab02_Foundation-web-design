function transformToObjects(listOfNumbers) {
    let result = [];
    for (let i = 0; i < listOfNumbers.length; i++){
        result.push({ val: listOfNumbers[i] }); 
    }
    return result;
}
console.log(transformToObjects([1, 2, 3]));
console.log(transformToObjects([44]));