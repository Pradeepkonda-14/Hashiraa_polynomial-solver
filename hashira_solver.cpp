#include <iostream>
#include <vector>
#include <string>
#include <map>
#include <algorithm>
#include <cmath>
#include <iomanip>

using namespace std;

// Function to convert a number from any base to decimal
long long baseToDecimal(const string& value, int base) {
    long long result = 0;
    long long power = 1;
    
    for (int i = value.length() - 1; i >= 0; i--) {
        char c = value[i];
        int digit;
        
        if (c >= '0' && c <= '9') {
            digit = c - '0';
        } else if (c >= 'a' && c <= 'z') {
            digit = c - 'a' + 10;
        } else if (c >= 'A' && c <= 'Z') {
            digit = c - 'A' + 10;
        } else {
            throw invalid_argument("Invalid character in number");
        }
        
        if (digit >= base) {
            throw invalid_argument("Digit exceeds base");
        }
        
        result += digit * power;
        power *= base;
    }
    
    return result;
}

// Function to solve polynomial coefficients using given roots
vector<long long> solvePolynomialCoefficients(const vector<long long>& roots) {
    int n = roots.size();
    vector<long long> coefficients(n + 1, 0);
    
    // Initialize with constant term
    coefficients[0] = 1;
    
    // For each root, multiply by (x - root)
    for (int i = 0; i < n; i++) {
        // Multiply current polynomial by (x - roots[i])
        // This is done by shifting coefficients and subtracting roots[i] * previous coefficients
        vector<long long> newCoeffs(n + 1, 0);
        
        for (int j = 0; j <= i; j++) {
            newCoeffs[j + 1] += coefficients[j];  // x * coefficients[j]
            newCoeffs[j] -= roots[i] * coefficients[j];  // -roots[i] * coefficients[j]
        }
        
        coefficients = newCoeffs;
    }
    
    return coefficients;
}

int main() {
    cout << "Hashira Placements Assignment - Polynomial Coefficient Solver" << endl;
    cout << "=============================================================" << endl;
    
    // Test Case 1
    cout << "\nTest Case 1:" << endl;
    cout << "n = 4, k = 3" << endl;
    
    map<int, pair<int, string>> roots1;
    roots1[1] = {10, "4"};
    roots1[2] = {2, "111"};
    roots1[3] = {10, "12"};
    roots1[6] = {4, "213"};
    
    vector<long long> decimalRoots1;
    cout << "Converting roots to decimal:" << endl;
    
    for (auto& root : roots1) {
        long long decimal = baseToDecimal(root.second.second, root.second.first);
        decimalRoots1.push_back(decimal);
        cout << "Root " << root.first << ": " << root.second.second 
             << " (base " << root.second.first << ") = " << decimal << endl;
    }
    
    // Use first k=3 roots
    vector<long long> usedRoots1(decimalRoots1.begin(), decimalRoots1.begin() + 3);
    cout << "\nUsing first 3 roots: ";
    for (long long root : usedRoots1) {
        cout << root << " ";
    }
    cout << endl;
    
    vector<long long> coefficients1 = solvePolynomialCoefficients(usedRoots1);
    cout << "Polynomial coefficients (from highest to lowest degree): ";
    for (int i = coefficients1.size() - 1; i >= 0; i--) {
        cout << coefficients1[i];
        if (i > 0) cout << " ";
    }
    cout << endl;
    
    // Test Case 2
    cout << "\n" << string(50, '=') << endl;
    cout << "Test Case 2:" << endl;
    cout << "n = 10, k = 7" << endl;
    
    map<int, pair<int, string>> roots2;
    roots2[1] = {6, "13444211440455345511"};
    roots2[2] = {15, "aed7015a346d635"};
    roots2[3] = {15, "6aeeb69631c227c"};
    roots2[4] = {16, "e1b5e05623d881f"};
    roots2[5] = {8, "316034514573652620673"};
    roots2[6] = {3, "2122212201122002221120200210011020220200"};
    roots2[7] = {3, "20120221122211000100210021102001201112121"};
    roots2[8] = {6, "20220554335330240002224253"};
    roots2[9] = {12, "45153788322a1255483"};
    roots2[10] = {7, "1101613130313526312514143"};
    
    vector<long long> decimalRoots2;
    cout << "Converting roots to decimal:" << endl;
    
    for (auto& root : roots2) {
        try {
            long long decimal = baseToDecimal(root.second.second, root.second.first);
            decimalRoots2.push_back(decimal);
            cout << "Root " << root.first << ": " << root.second.second 
                 << " (base " << root.second.first << ") = " << decimal << endl;
        } catch (const exception& e) {
            cout << "Error converting root " << root.first << ": " << e.what() << endl;
        }
    }
    
    // Use first k=7 roots
    vector<long long> usedRoots2(decimalRoots2.begin(), decimalRoots2.begin() + 7);
    cout << "\nUsing first 7 roots: ";
    for (long long root : usedRoots2) {
        cout << root << " ";
    }
    cout << endl;
    
    vector<long long> coefficients2 = solvePolynomialCoefficients(usedRoots2);
    cout << "Polynomial coefficients (from highest to lowest degree): ";
    for (int i = coefficients2.size() - 1; i >= 0; i--) {
        cout << coefficients2[i];
        if (i > 0) cout << " ";
    }
    cout << endl;
    
    return 0;
}
