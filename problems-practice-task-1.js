function calTOfah (caltemp){
    const fahrenheit = (caltemp * 9/5) + 32;
    return fahrenheit
}

const todaytemp = 28;   //celsius
const tempAtFahrenheit = calTOfah (todaytemp);
console.log (todaytemp, "Degree celsius is", tempAtFahrenheit, 'Degree fahrenheit');