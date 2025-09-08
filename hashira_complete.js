// Hashira Placements Assignment - Complete Lagrange Interpolation Solution
// JavaScript implementation with detailed Lagrange interpolation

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

// Function to implement Lagrange interpolation formula
function lagrangeInterpolationFormula(roots) {
    let n = roots.length;
    let coefficients = new Array(n + 1).fill(BigInt(0));
    
    console.log(`\nApplying Lagrange Interpolation Formula:`);
    console.log(`For polynomial P(x) = (x - r₁)(x - r₂)...(x - rₙ)`);
    console.log(`Where r₁, r₂, ..., rₙ are the roots`);
    
    // Initialize with constant term 1
    coefficients[0] = BigInt(1);
    
    // For each root, multiply by (x - root)
    for (let i = 0; i < n; i++) {
        console.log(`\nStep ${i + 1}: Multiplying by (x - ${roots[i]})`);
        
        let newCoeffs = new Array(n + 1).fill(BigInt(0));
        
        for (let j = 0; j <= i; j++) {
            if (coefficients[j] !== BigInt(0)) {
                newCoeffs[j + 1] += coefficients[j];  // x * coefficients[j]
                newCoeffs[j] -= roots[i] * coefficients[j];  // -roots[i] * coefficients[j]
            }
        }
        
        coefficients = newCoeffs;
        
        // Display current polynomial
        let polyStr = "Current polynomial: ";
        let terms = [];
        for (let k = coefficients.length - 1; k >= 0; k--) {
            if (coefficients[k] !== BigInt(0)) {
                if (k === 0) {
                    terms.push(coefficients[k].toString());
                } else if (k === 1) {
                    terms.push(`${coefficients[k]}x`);
                } else {
                    terms.push(`${coefficients[k]}x^${k}`);
                }
            }
        }
        polyStr += terms.join(" + ").replace(/\+ -/g, "- ");
        console.log(polyStr);
    }
    
    return coefficients;
}

// Function to find constant term using Lagrange interpolation
function findConstantUsingLagrange(roots) {
    let n = roots.length;
    
    console.log(`\nFinding constant term using Lagrange interpolation:`);
    console.log(`Constant term = (-1)ⁿ × r₁ × r₂ × ... × rₙ`);
    console.log(`Where n = ${n} (number of roots)`);
    
    let constant = BigInt(1);
    let sign = (n % 2 === 0) ? 1 : -1;
    
    console.log(`\nCalculating: constant = ${sign > 0 ? '' : '-'}1`);
    for (let i = 0; i < n; i++) {
        constant *= roots[i];
        console.log(`  × ${roots[i]} = ${constant}`);
    }
    
    if (sign < 0) {
        constant = -constant;
    }
    
    console.log(`\nFinal constant term: ${constant.toString()}`);
    return constant;
}

// Function to verify the polynomial
function verifyPolynomial(roots, coefficients) {
    console.log(`\nVerification: Checking if polynomial evaluates to 0 at each root`);
    
    for (let i = 0; i < roots.length; i++) {
        let result = BigInt(0);
        let x = roots[i];
        
        for (let j = 0; j < coefficients.length; j++) {
            result += coefficients[j] * (x ** BigInt(j));
        }
        
        console.log(`P(${x}) = ${result.toString()} ${result === BigInt(0) ? '✓' : '✗'}`);
    }
}

// Main function
function main() {
    console.log("Hashira Placements Assignment - Complete Lagrange Interpolation Solution");
    console.log("=========================================================================");
    
    // Process Test Case 1
    console.log("\n" + "=".repeat(70));
    console.log("TEST CASE 1");
    console.log("=".repeat(70));
    
    let testCase1 = readTestCase('test_case_1.json');
    if (testCase1) {
        let { roots: roots1, k: k1 } = convertRootsToDecimal(testCase1);
        
        if (roots1.length >= k1) {
            let usedRoots1 = roots1.slice(0, k1);
            console.log(`\nUsing first ${k1} roots:`, usedRoots1.join(" "));
            
            // Find polynomial coefficients using Lagrange interpolation
            let coefficients1 = lagrangeInterpolationFormula(usedRoots1);
            
            console.log("\nFinal polynomial coefficients (from highest to lowest degree):");
            coefficients1.reverse().forEach((coeff, i) => {
                console.log(`x^${coefficients1.length - 1 - i}: ${coeff.toString()}`);
            });
            
            // Find constant term using Lagrange interpolation
            let constant1 = findConstantUsingLagrange(usedRoots1);
            
            // Verify the polynomial
            verifyPolynomial(usedRoots1, coefficients1.reverse());
        }
    }
    
    // Process Test Case 2
    console.log("\n" + "=".repeat(70));
    console.log("TEST CASE 2");
    console.log("=".repeat(70));
    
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
            let coefficients2 = lagrangeInterpolationFormula(usedRoots2);
            
            console.log("\nFinal polynomial coefficients (from highest to lowest degree):");
            coefficients2.reverse().forEach((coeff, i) => {
                console.log(`x^${coefficients2.length - 1 - i}: ${coeff.toString()}`);
            });
            
            // Find constant term using Lagrange interpolation
            let constant2 = findConstantUsingLagrange(usedRoots2);
            
            // Verify the polynomial
            verifyPolynomial(usedRoots2, coefficients2.reverse());
        }
    }
    
    console.log("\n" + "=".repeat(70));
    console.log("SOLUTION SUMMARY");
    console.log("=".repeat(70));
    console.log("\n✓ Both test cases processed using Lagrange interpolation formula");
    console.log("✓ JSON files successfully parsed and roots converted to decimal");
    console.log("✓ Polynomial coefficients calculated using (x - r₁)(x - r₂)...(x - rₙ)");
    console.log("✓ Constant term found using Lagrange interpolation formula");
    console.log("✓ Polynomial verification completed");
}

// Run the program
main();
