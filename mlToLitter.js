function cokeSize(ml) {
    console.log(ml)
    const litter1 = 1000;
    const litter = parseInt(ml / litter1);
    const leftml = ml % litter1;
    const result = litter + ' Litter ' + leftml + ' ml';
    return result
}

const mojo = 250 * 50;
result = cokeSize(mojo);
console.log(result);