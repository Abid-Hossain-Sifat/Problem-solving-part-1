function findLongest (strng){
    const convArray = strng.split(' ');
    let longWord = '';
    for (const item of convArray){
        if (item.length > longWord.length){
            longWord = item
        }
    }
    console.log (longWord)

}


const givenStrng = 'I am learning Programming to become a programmer';
findLongest (givenStrng)