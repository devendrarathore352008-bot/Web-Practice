// function addition(...numbers){
//     let total = 0;
//     for(let num of numbers){
//         total += num;
//     }
//     return total;
// }

// console.log(addition(1,2,3,4,5,6,7,8,9,10));


// multiplication function using arrow function

const multi = (...numbers) =>{
    let total = 1;
    for(let num of numbers){
        total *= num;
    }
    return total;
}
console.log(multi(5,5,6,8))


const sub = (...numbers)=>{
    let total = numbers[0];
    let i = 1;
    if(numbers.length===0)
        return 0;
    while(i < numbers.length){
        total -= numbers[i];
    i++;}
    return total;
}

console.log(sub(5-5))