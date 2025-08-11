const friends = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];
function smallestName(stringArry){
    if(Array.isArray(stringArry) === false){
        return 'please give a string Array'
    }
    let samllest = stringArry[0];
    for (const name of friends) {
        if(samllest.length > name.length){
            samllest = name;    
        }
    }
    return samllest
}

let result = smallestName(friends);
console.log(result);
