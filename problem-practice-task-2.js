//  find how many time 5 repeat in the array

function findRepeat (givenArr){
    let count = 0;
    const find = 5;
    for (const Number of givenArr){
        if (find === Number){
            count++
        }
    }
    return count
}

const numbers = [5,6,11,12,98, 5];
count = findRepeat (numbers);
// console.log ('5 is repeated', count, 'time in this array')



function findNumber (arr){
    const find = 25;
    let count = 0;
    for (const nums of arr){
        if (find === nums){
            count++
        }
    }
    return count
}

const givenNumbers = [5,6,11,12,98, 5]
const findNum = findNumber (givenNumbers)
console.log (findNum)