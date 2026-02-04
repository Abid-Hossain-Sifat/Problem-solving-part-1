const names = ['Abid', 'Alif', 'Noman', 'Alif', 'Sajjad', 'Shujon', 'Noman', 'Safir', 'Abid'];
const numbers = [6, 11, 7, 11, 11, 94, 7, 25, 11]



function noDuplicate(arr) {
    const no_rep = [];
    for (const name of names) {
        if (no_rep.includes(name) === false) {
            no_rep.push(name)
        }
    }
    return no_rep
}
no_rep = noDuplicate(names);
console.log(no_rep)




function noDuplicate(arr) {
    const no_rep = [];
    for (const number of arr) {
        if (no_rep.includes(number) === false) {
            no_rep.push(number)
        }
    }
    return no_rep
}
no_rep = noDuplicate(numbers);
console.log(no_rep)