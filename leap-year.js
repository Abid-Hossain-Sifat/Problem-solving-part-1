// simple calculation but not true in every calculate


function isLeapYear(year) {
    // console.log (year)
    if (isLeapYear % 4 === 0) {
        return true
    }
    return false
}


const isLip = isLeapYear(2022)
console.log(isLip)



// 2nd way


function leapyear(year) {
    if (year % 100 !== 0 && year % 4 === 0) {
        return true
    } else {
        return false
    }
}

const year1 = 2020;
const lipi = leapyear(year1);
console.log(lipi)


// 3rd way 

function Islipi(year0) {
    if (year0 % 100 !== 0 && year0 % 4 === 0) {
        return ('Its a leap year')

    } else if (year0 % 100 === 0 && year0 % 400 === 0) {
        return ('Its a leap year')
    } else {
        return ('Its not a leap year')
    }
}

const ileap1 = Islipi (2090);
const ileap2 = Islipi (2100);
const ileap3 = Islipi (2150);
const ileap4 = Islipi (2800);

console.log (ileap1, ileap2, ileap3, ileap4);