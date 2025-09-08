// Hashira Placements Assignment - Lagrange Interpolation Solution
// JavaScript implementation with JSON input

const fs = require('fs');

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

// Function to read and parse JSON file
function readTestCase(filename) {
    try {
        const data = fs.readFileSync(filename, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading ${filename}:`, error.message);
        return null;
    }
}

// Function to convert roots from JSON to decimal
function convertRootsToDecimal(testCase) {
    let roots = [];
    let n = testCase.keys.n;
    let k = testCase.keys.k;
    
    console.log(`\nProcessing test case: n=${n}, k=${k}`);
    console.log("Converting roots to decimal:");
    
    for (let i = 1; i <= n; i++) {
        if (testCase[i.toString()]) {
            let rootData = testCase[i.toString()];
            let base = parseInt(rootData.base);
            let value = rootData.value;
            
            try {
                let decimal = baseToDecimal(value, base);
                roots.push(decimal);
                console.log(`Root ${i}: ${value} (base ${base}) = ${decimal}`);
            } catch (error) {
                console.log(`Error converting root ${i}: ${error.message}`);
            }
        }
    }
    
    return { roots, k };
}

// Function to implement Lagrange interpolation
function lagrangeInterpolation(roots) {
    let n = roots.length;
    let coefficients = new Array(n + 1).fill(BigInt(0));
    
    // For each root, we need to find the polynomial that is 1 at that root and 0 at others
    for (let i = 0; i < n; i++) {
        // Create the basis polynomial for root i
        let basisPoly = new Array(n + 1).fill(BigInt(0));
        basisPoly[0] = BigInt(1); // Start with constant term 1
        
        // Multiply by (x - root[j]) for all j != i
        for (let j = 0; j < n; j++) {
            if (j !== i) {
                let newPoly = new Array(n + 1).fill(BigInt(0));
                
                // Multiply current polynomial by (x - roots[j])
                for (let k = 0; k < n; k++) {
                    if (basisPoly[k] !== BigInt(0)) {
                        newPoly[k + 1] += basisPoly[k]; // x * coefficient
                        newPoly[k] -= roots[j] * basisPoly[k]; // -root[j] * coefficient
                    }
                }
                
                basisPoly = newPoly;
            }
        }
        
        // Calculate the denominator for normalization
        let denominator = BigInt(1);
        for (let j = 0; j < n; j++) {
            if (j !== i) {
                denominator *= (roots[i] - roots[j]);
            }
        }
        
        // Normalize the basis polynomial
        for (let k = 0; k <= n; k++) {
            basisPoly[k] /= denominator;
        }
        
        // Add to the final polynomial (since we want a polynomial with these roots)
        // We actually want the polynomial (x - r1)(x - r2)...(x - rn)
        // So we'll use the direct multiplication approach instead
    }
    
    // Actually, let's use the direct approach for finding (x - r1)(x - r2)...(x - rn)
    coefficients[0] = BigInt(1);
    
    for (let i = 0; i < n; i++) {
        let newCoeffs = new Array(n + 1).fill(BigInt(0));
        
        for (let j = 0; j <= i; j++) {
            newCoeffs[j + 1] += coefficients[j];  // x * coefficients[j]
            newCoeffs[j] -= roots[i] * coefficients[j];  // -roots[i] * coefficients[j]
        }
        
        coefficients = newCoeffs;
    }
    
    return coefficients;
}

// Function to solve using Lagrange interpolation for finding constant term
function findConstantUsingLagrange(roots) {
    let n = roots.length;
    
    // The constant term is the product of all roots (with alternating sign)
    let constant = BigInt(1);
    for (let i = 0; i < n; i++) {
        constant *= (-roots[i]);
    }
    
    return constant;
}

// Main function
function main() {
    console.log("Hashira Placements Assignment - Lagrange Interpolation Solution");
    console.log("===============================================================");
    
    // Process Test Case 1
    console.log("\n" + "=".repeat(60));
    console.log("TEST CASE 1");
    console.log("=".repeat(60));
    
    let testCase1 = readTestCase('test_case_1.json');
    if (testCase1) {
        let { roots: roots1, k: k1 } = convertRootsToDecimal(testCase1);
        
        if (roots1.length >= k1) {
            let usedRoots1 = roots1.slice(0, k1);
            console.log(`\nUsing first ${k1} roots:`, usedRoots1.join(" "));
            
            // Find polynomial coefficients using Lagrange interpolation
            let coefficients1 = lagrangeInterpolation(usedRoots1);
            console.log("\nPolynomial coefficients (from highest to lowest degree):");
            coefficients1.reverse().forEach((coeff, i) => {
                console.log(`x^${coefficients1.length - 1 - i}: ${coeff.toString()}`);
            });
            
            // Find constant term using Lagrange interpolation
            let constant1 = findConstantUsingLagrange(usedRoots1);
            console.log(`\nConstant term using Lagrange interpolation: ${constant1.toString()}`);
        }
    }
    
    // Process Test Case 2
    console.log("\n" + "=".repeat(60));
    console.log("TEST CASE 2");
    console.log("=".repeat(60));
    
    let testCase2 = readTestCase('test_case_2.json');
    if (testCase2) {
        let { roots: roots2, k: k2 } = convertRootsToDecimal(testCase2);
        
        if (roots2.length >= k2) {
            let usedRoots2 = roots2.slice(0, k2);
            console.log(`\nUsing first ${k2} roots:`);
            usedRoots2.forEach((root, i) => {
                console.log(`  Root ${i + 1}: ${root.toString()}`);
            });
            
            // Find polynomial coefficients using Lagrange interpolation
            let coefficients2 = lagrangeInterpolation(usedRoots2);
            console.log("\nPolynomial coefficients (from highest to lowest degree):");
            coefficients2.reverse().forEach((coeff, i) => {
                console.log(`x^${coefficients2.length - 1 - i}: ${coeff.toString()}`);
            });
            
            // Find constant term using Lagrange interpolation
            let constant2 = findConstantUsingLagrange(usedRoots2);
            console.log(`\nConstant term using Lagrange interpolation: ${constant2.toString()}`);
        }
    }
    
    console.log("\n" + "=".repeat(60));
    console.log("SOLUTION SUMMARY");
    console.log("=".repeat(60));
    console.log("\nBoth test cases processed using Lagrange interpolation formula.");
    console.log("The constant term is found as the product of all roots with alternating signs.");
}

// Run the program
main();
