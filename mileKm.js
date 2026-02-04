function milesToKm(miles) {
    // console.log (miles)
    const km = 1.609344;
    const mile = miles * km
    console.log(mile.toFixed(2))
}


const distanceInMiles = 685;
milesToKm(distanceInMiles)


function kmToMiles(km) {
    const kilom = 0.6213711922;
    // console.log (km)
    const miles = (km * kilom).toFixed(2);
    return miles
}


const distanceInKm = 56;
miles = kmToMiles(distanceInKm);
console.log(miles);