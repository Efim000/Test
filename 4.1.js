function delayMessage(message, delayMs, callback) {
    setTimeout(function() {
        console.log(message);
        callback();
    }, delayMs);
}