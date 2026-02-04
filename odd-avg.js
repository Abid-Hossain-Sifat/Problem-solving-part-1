function odd_avg(numbers) {
    let sum = 0;
    const oddArray = [];
    for (const number of numbers) {
        // console.log (number)
        if (number % 2 === 1) {
            oddArray.unshift(number)
            // const oddarrey = oddnum.unsh
            

        }
    }
    // console.log(oddArray)
    console.log ('Length of odd array:', oddArray.length)
    for (const i of oddArray){
        // console.log (i)
        sum = sum + i
    }
    console.log ('Sum of odd number:',sum)
    const avg = sum / oddArray.length
    return avg
}

const Numb = [21, 28, 65, 89, 45, 36, 78]
avg = odd_avg(Numb);
console.log ('Average of this arrey odd number is:', avg)