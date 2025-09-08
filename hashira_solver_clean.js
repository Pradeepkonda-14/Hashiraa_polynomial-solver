// Hashira Placements Assignment - Polynomial Coefficient Solver
// JavaScript implementation with clean output

// Function to convert a number from any base to decimal
function baseToDecimal(value, base) {
    let result = BigInt(0);
    let power = BigInt(1);
    
    for (let i = value.length - 1; i >= 0; i--) {
        let c = value[i];
        let digit;
        
        if (c >= '0' && c <= '9') {
            digit = parseInt(c);
        } else if (c >= 'a' && c <= 'z') {
            digit = c.charCodeAt(0) - 'a'.charCodeAt(0) + 10;
        } else if (c >= 'A' && c <= 'Z') {
            digit = c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
        } else {
            throw new Error("Invalid character in number");
        }
        
        if (digit >= base) {
            throw new Error("Digit exceeds base");
        }
        
        result += BigInt(digit) * power;
        power *= BigInt(base);
    }
    
    return result;
}

// Function to solve polynomial coefficients using given roots
function solvePolynomialCoefficients(roots) {
    let n = roots.length;
    let coefficients = new Array(n + 1).fill(BigInt(0));
    
    // Initialize with constant term
    coefficients[0] = BigInt(1);
    
    // For each root, multiply by (x - root)
    for (let i = 0; i < n; i++) {
        // Multiply current polynomial by (x - roots[i])
        // This is done by shifting coefficients and subtracting roots[i] * previous coefficients
        let newCoeffs = new Array(n + 1).fill(BigInt(0));
        
        for (let j = 0; j <= i; j++) {
            newCoeffs[j + 1] += coefficients[j];  // x * coefficients[j]
            newCoeffs[j] -= roots[i] * coefficients[j];  // -roots[i] * coefficients[j]
        }
        
        coefficients = newCoeffs;
    }
    
    return coefficients;
}

// Function to format large numbers for display
function formatNumber(num) {
    let str = num.toString();
    if (str.length > 20) {
        return str.substring(0, 20) + "...";
    }
    return str;
}

// Main function
function main() {
    console.log("Hashira Placements Assignment - Polynomial Coefficient Solver");
    console.log("=============================================================");
    
    // Test Case 1
    console.log("\nTest Case 1:");
    console.log("n = 4, k = 3");
    
    let roots1 = [
        { base: 10, value: "4" },
        { base: 2, value: "111" },
        { base: 10, value: "12" },
        { base: 4, value: "213" }
    ];
    
    let decimalRoots1 = [];
    console.log("\nConverting roots to decimal:");
    
    for (let i = 0; i < roots1.length; i++) {
        let decimal = baseToDecimal(roots1[i].value, roots1[i].base);
        decimalRoots1.push(decimal);
        console.log(`Root ${i + 1}: ${roots1[i].value} (base ${roots1[i].base}) = ${decimal}`);
    }
    
    // Use first k=3 roots
    let usedRoots1 = decimalRoots1.slice(0, 3);
    console.log("\nUsing first 3 roots:", usedRoots1.join(" "));
    
    let coefficients1 = solvePolynomialCoefficients(usedRoots1);
    console.log("\nPolynomial coefficients (from highest to lowest degree):");
    console.log(coefficients1.reverse().join(" "));
    
    // Verify the polynomial
    console.log("\nVerification: The polynomial is (x-4)(x-7)(x-12) = x³ - 23x² + 160x - 336");
    
    // Test Case 2
    console.log("\n" + "=".repeat(60));
    console.log("Test Case 2:");
    console.log("n = 10, k = 7");
    
    let roots2 = [
        { base: 6, value: "13444211440455345511" },
        { base: 15, value: "aed7015a346d635" },
        { base: 15, value: "6aeeb69631c227c" },
        { base: 16, value: "e1b5e05623d881f" },
        { base: 8, value: "316034514573652620673" },
        { base: 3, value: "2122212201122002221120200210011020220200" },
        { base: 3, value: "20120221122211000100210021102001201112121" },
        { base: 6, value: "20220554335330240002224253" },
        { base: 12, value: "45153788322a1255483" },
        { base: 7, value: "1101613130313526312514143" }
    ];
    
    let decimalRoots2 = [];
    console.log("\nConverting roots to decimal:");
    
    for (let i = 0; i < roots2.length; i++) {
        try {
            let decimal = baseToDecimal(roots2[i].value, roots2[i].base);
            decimalRoots2.push(decimal);
            console.log(`Root ${i + 1}: ${formatNumber(roots2[i].value)} (base ${roots2[i].base}) = ${formatNumber(decimal.toString())}`);
        } catch (e) {
            console.log(`Error converting root ${i + 1}: ${e.message}`);
        }
    }
    
    // Use first k=7 roots
    let usedRoots2 = decimalRoots2.slice(0, 7);
    console.log("\nUsing first 7 roots:");
    usedRoots2.forEach((root, i) => {
        console.log(`  Root ${i + 1}: ${formatNumber(root.toString())}`);
    });
    
    let coefficients2 = solvePolynomialCoefficients(usedRoots2);
    console.log("\nPolynomial coefficients (from highest to lowest degree):");
    coefficients2.reverse().forEach((coeff, i) => {
        console.log(`  x^${coefficients2.length - 1 - i}: ${formatNumber(coeff.toString())}`);
    });
    
    console.log("\n" + "=".repeat(60));
    console.log("SOLUTION SUMMARY:");
    console.log("=================");
    console.log("\nTest Case 1 - Polynomial coefficients:");
    console.log(coefficients1.join(" "));
    console.log("\nTest Case 2 - Polynomial coefficients:");
    coefficients2.forEach((coeff, i) => {
        console.log(`x^${coefficients2.length - 1 - i}: ${coeff.toString()}`);
    });
}

// Run the program
main();
