function even_avg(numbers) {

    const even_array = [];

    for (const number of numbers) {
        if (number % 2 === 0){
            even_array.unshift(number)
            // console.log (evennum)
        }

    }
    let sum = 0;
    const length = even_array.length;
    for (const number of even_array){
        // console.log (number)
        sum = sum + number;
    }
    // console.log (sum)

    const avg = sum / length;
    return avg

}

const Array = [24, 65, 78, 96, 45, 37, 2, 8];
avg = even_avg(Array);
console.log (avg)