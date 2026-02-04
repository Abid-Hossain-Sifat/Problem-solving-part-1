function inchToFeet(height) {
    // console.log(height)
    const feet = height / 12;
    const inch = height % 12;
    const result = parseInt(feet) + 'ft' + inch + 'inch'
    // console.log(result)
    return result
}



const tableinch = 87;
const tableHeightFeet = inchToFeet(tableinch);
// console.log (tableHeightFeet)






