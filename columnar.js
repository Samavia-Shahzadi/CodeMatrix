function columnarEncrypt(text, key) {
    let cleanText = text; // Keeping spaces as per notes
    let k = key.toUpperCase();
    let colCount = k.length;
    let rowCount = Math.ceil(cleanText.length / colCount);
    let grid = Array.from({ length: rowCount }, () => Array(colCount).fill(' '));
    
    let index = 0;
    for (let r = 0; r < rowCount; r++) {
        for (let c = 0; c < colCount; c++) {
            if (index < cleanText.length) {
                grid[r][c] = cleanText[index++];
            } else {
                grid[r][c] = '_'; // Padding for empty spaces like notes
            }
        }
    }

    // Sort columns alphabetically based on key (e.g., HACK -> A, C, H, K)
    let keyIndices = k.split('').map((char, idx) => ({ char, index: idx }))
                      .sort((a, b) => a.char.localeCompare(b.char));

    let ciphertext = "";
    for (let item of keyIndices) {
        let c = item.index;
        for (let r = 0; r < rowCount; r++) {
            ciphertext += grid[r][c];
        }
    }
    return ciphertext;
}

function columnarDecrypt(text, key) {
    let cText = text;
    let k = key.toUpperCase();
    let colCount = k.length;
    let rowCount = Math.ceil(cText.length / colCount);
    let keyIndices = k.split('').map((char, idx) => ({ char, index: idx }))
                      .sort((a, b) => a.char.localeCompare(b.char));

    let grid = Array.from({ length: rowCount }, () => Array(colCount).fill(' '));
    let indexText = 0;

    for (let item of keyIndices) {
        let c = item.index;
        for (let r = 0; r < rowCount; r++) {
            if (indexText < cText.length) {
                grid[r][c] = cText[indexText++];
            }
        }
    }

    let plaintext = "";
    for (let r = 0; r < rowCount; r++) {
        for (let c = 0; c < colCount; c++) {
            plaintext += grid[r][c];
        }
    }
    return plaintext;
}