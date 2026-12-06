// Helper: Modulo 26 (handles negative numbers properly)
function mod26(n) {
    return ((n % 26) + 26) % 26;
}

// Helper: Modular Multiplicative Inverse of a under mod 26
function modInverse26(a) {
    a = mod26(a);
    for (let x = 1; x < 26; x++) {
        if ((a * x) % 26 === 1) return x;
    }
    return -1; // Inverse does not exist
}

// Parse key input (supports comma-separated numbers like "1,5,3,7" or letters like "HILL")
function parseHillKey(keyInput) {
    let nums = [];
    if (keyInput.includes(',')) {
        nums = keyInput.split(',').map(n => mod26(parseInt(n.trim()) || 0));
    } else {
        let cleanKey = keyInput.replace(/[^A-Z]/gi, '').toUpperCase();
        for (let i = 0; i < cleanKey.length; i++) {
            nums.push(cleanKey.charCodeAt(i) - 65);
        }
    }

    if (nums.length === 9) {
        return {
            size: 3,
            matrix: [
                [nums[0], nums[1], nums[2]],
                [nums[3], nums[4], nums[5]],
                [nums[6], nums[7], nums[8]]
            ]
        };
    } else if (nums.length === 4) {
        return {
            size: 2,
            matrix: [
                [nums[0], nums[1]],
                [nums[2], nums[3]]
            ]
        };
    } else {
        // Default 2x2 matrix from your notes [[1, 5], [3, 7]]
        return {
            size: 2,
            matrix: [[1, 5], [3, 7]]
        };
    }
}

// Inverse matrix for 2x2 and 3x3 under Mod 26
function getInverseMatrix(matrix, size) {
    if (size === 2) {
        let det = mod26(matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]);
        let invDet = modInverse26(det);
        if (invDet === -1) return null;

        return [
            [mod26(matrix[1][1] * invDet), mod26(-matrix[0][1] * invDet)],
            [mod26(-matrix[1][0] * invDet), mod26(matrix[0][0] * invDet)]
        ];
    } else if (size === 3) {
        let m = matrix;
        let det = m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
                - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
                + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
        det = mod26(det);
        let invDet = modInverse26(det);
        if (invDet === -1) return null;

        // Adjugate matrix (transpose of cofactor matrix)
        let adj = [
            [
                (m[1][1] * m[2][2] - m[1][2] * m[2][1]),
                -(m[0][1] * m[2][2] - m[0][2] * m[2][1]),
                (m[0][1] * m[1][2] - m[0][2] * m[1][1])
            ],
            [
                -(m[1][0] * m[2][2] - m[1][2] * m[2][0]),
                (m[0][0] * m[2][2] - m[0][2] * m[2][0]),
                -(m[0][0] * m[1][2] - m[0][2] * m[1][0])
            ],
            [
                (m[1][0] * m[2][1] - m[1][1] * m[2][0]),
                -(m[0][0] * m[2][1] - m[0][1] * m[2][0]),
                (m[0][0] * m[1][1] - m[0][1] * m[1][0])
            ]
        ];

        return adj.map(row => row.map(val => mod26(val * invDet)));
    }
    return null;
}

// Main Hill Cipher Function (Supports both Encrypt & Decrypt, 2x2 & 3x3)
function hillCipher(text, keyInput, decrypt = false) {
    let cleanText = text.replace(/[^A-Z]/gi, '').toUpperCase();
    if (!cleanText) return "ERROR: Enter valid A-Z letters!";

    let { size, matrix } = parseHillKey(keyInput);

    // Pad text with 'X' so length is divisible by matrix size (2 or 3)
    while (cleanText.length % size !== 0) {
        cleanText += 'X';
    }

    let activeMatrix = matrix;
    if (decrypt) {
        activeMatrix = getInverseMatrix(matrix, size);
        if (!activeMatrix) {
            return `ERROR: Is ${size}x${size} key ka inverse mod 26 mein exist nahi karta! Koi aur key try karein.`;
        }
    }

    let result = "";
    for (let i = 0; i < cleanText.length; i += size) {
        let block = [];
        for (let j = 0; j < size; j++) {
            block.push(cleanText.charCodeAt(i + j) - 65);
        }

        for (let r = 0; r < size; r++) {
            let sum = 0;
            for (let c = 0; c < size; c++) {
                sum += activeMatrix[r][c] * block[c];
            }
            result += String.fromCharCode(mod26(sum) + 65);
        }
    }

    return result;
}