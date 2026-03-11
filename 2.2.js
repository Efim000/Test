function swapKeysAndValues(obj) {
    let newObj = {};
    
    for (let key in obj) {
        let value = obj[key];
        
        newObj[value] = key;
    }
    
    return newObj;
}