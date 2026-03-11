function splitEvenOdd(arr) {
    
    let evenNumbers = [];
    let oddNumbers = [];
    
    
    for (let i = 0; i < arr.length; i++) {
        
        if (arr[i] % 2 === 0) {
            
            evenNumbers.push(arr[i]);
        } else {
            
            oddNumbers.push(arr[i]);
        }
    }
    
    
    let result = evenNumbers.concat(oddNumbers);
    
    
    return result;
}