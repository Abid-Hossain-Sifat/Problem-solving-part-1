function rndmNumber (min, max){
    const rndm = (Math.random() * (max - min + 1) +min).toFixed(0);
    console.log (rndm)
}

const rndmMin = 10;
const rndmMax = 20;
const rndmNum =rndmNumber (rndmMin, rndmMax);