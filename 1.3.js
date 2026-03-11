function censorWord(str, word) {

    let lowerStr = str.toLowerCase();
    let lowerWord = word.toLowerCase();
    let result = "";
    
    for (let i = 0; i < str.length; i++) {

        let found = true;
        
        for (let j = 0; j < word.length; j++) {
            if (lowerStr[i + j] !== lowerWord[j]) {
                found = false;
                break;
            }
        }
        
     
        if (found) {
            result += "[ЦЕНЗУРА]";
            i += word.length - 1;
        } else {
            result += str[i]; 
        }
    }
    
    return result;
}