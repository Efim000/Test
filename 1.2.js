function averageOfArray(arr) {
    
    if (arr.length === 0) {
        return 0;
    }
    
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }
    
  
    let average = sum / arr.length;
    

    let roundedAverage = Number(average.toFixed(2));
    
    return roundedAverage;
}