function filterStrings(arr, minLength) {
    return arr.filter(function(str) {
        return str.length >= minLength;
    });
}