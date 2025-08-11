const heights = [167, 190, 120, 165, 137];
function lowest(numbers){
    let lowest = numbers[0];
    for (const number of numbers) {
        if(lowest > number){
            lowest = number;
        };
        
    }
    return lowest
}

let result = lowest(heights);
console.log(result);
