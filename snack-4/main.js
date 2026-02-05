const oddNumbers = [];

for (let i=0; i < 6; i++){
    const number = Number(prompt('type a number'))
    if (number % 2 !== 0) {
        oddNumbers.push(number);
    }
        
    
}

console.log(oddNumbers);