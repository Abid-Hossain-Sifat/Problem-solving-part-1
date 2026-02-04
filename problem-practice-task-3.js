function countVowels (words){
    let count = 0;
    for (const word of words){
        const lowercase = word.toLowerCase()
        if (lowercase === 'a' || lowercase === 'e' || lowercase === 'i' || lowercase=== 'o' || lowercase === 'u'){
            count++
        }

    }
    return count
}


const strng = 'I am learning Programming to become a programmer'
count = countVowels (strng)
console.log ('Vowel have in this string', count)