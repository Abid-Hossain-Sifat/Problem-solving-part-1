function gmToKg(gm) {
    // console.log (gm)
    const kg = parseInt(gm / 1000)
    const leftgm = gm % 1000
    const result = kg + "Kg " + leftgm + "Gram"
    return result
    // console.log (kg)
}


const potatogm = 1600;
result = gmToKg(potatogm);
console.log(result)