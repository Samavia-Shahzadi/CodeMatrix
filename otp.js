// One-Time Pad (Mathematical Modulo 26 addition/subtraction matching manual notes)
function otpEncrypt(text, key) {
    let t = text.toUpperCase();
    let k = key.toUpperCase();
    let result = "";
    
    for (let i = 0; i < t.length; i++) {
        let tChar = t.charCodeAt(i);
        let kChar = k.charCodeAt(i % k.length);
        
        if (tChar >= 65 && tChar <= 90 && kChar >= 65 && kChar <= 90) {
            let pVal = tChar - 65;
            let kVal = kChar - 65;
            let cVal = (pVal + kVal) % 26;
            result += String.fromCharCode(cVal + 65);
        } else {
            result += t[i]; // Keep spaces or symbols as they are
        }
    }
    return result;
}

function otpDecrypt(text, key) {
    let t = text.toUpperCase();
    let k = key.toUpperCase();
    let result = "";
    
    for (let i = 0; i < t.length; i++) {
        let tChar = t.charCodeAt(i);
        let kChar = k.charCodeAt(i % k.length);
        
        if (tChar >= 65 && tChar <= 90 && kChar >= 65 && kChar <= 90) {
            let cVal = tChar - 65;
            let kVal = kChar - 65;
            let pVal = (cVal - kVal) % 26;
            if (pVal < 0) pVal += 26; // Handle negative modulo like notes (+26)
            result += String.fromCharCode(pVal + 65);
        } else {
            result += t[i];
        }
    }
    return result;
}