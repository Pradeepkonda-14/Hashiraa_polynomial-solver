import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.math.BigInteger;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class HashiraLagrange {

    private static class TestCase {
        int n;
        int k;
        // map of numeric key -> pair(base, value)
        Map<Integer, Root> rootsByKey = new HashMap<>();
    }

    private static class Root {
        int base;
        String value;
        Root(int base, String value) { this.base = base; this.value = value; }
    }

    public static void main(String[] args) {
        String file1 = "test_case_1.json";
        String file2 = "test_case_2.json";
        if (args != null && args.length >= 1) {
            file1 = args[0];
        }
        if (args != null && args.length >= 2) {
            file2 = args[1];
        }

        System.out.println("Hashira Placements Assignment - Java Solution (BigInteger)\n" +
                "==============================================================");

        runForFile("TEST CASE 1", file1);
        runForFile("TEST CASE 2", file2);
    }

    private static void runForFile(String title, String path) {
        System.out.println("\n" + repeat('=', 70));
        System.out.println(title);
        System.out.println(repeat('=', 70));
        try {
            TestCase tc = parseTestCase(path);
            System.out.println("Processing test case: n=" + tc.n + ", k=" + tc.k);
            List<Integer> keys = new ArrayList<>(tc.rootsByKey.keySet());
            Collections.sort(keys);

            List<BigInteger> decimalRoots = new ArrayList<>();
            System.out.println("Converting roots to decimal:");
            for (Integer key : keys) {
                Root r = tc.rootsByKey.get(key);
                BigInteger dec = baseToBigInteger(r.value, r.base);
                decimalRoots.add(dec);
                System.out.println("Root " + key + ": " + r.value + " (base " + r.base + ") = " + dec);
            }

            if (tc.k > decimalRoots.size()) {
                System.out.println("Not enough roots to proceed.");
                return;
            }

            List<BigInteger> used = new ArrayList<>(decimalRoots.subList(0, tc.k));
            System.out.println("\nUsing first " + tc.k + " roots: " + joinBig(used, " "));

            // Degree = k - 1; coefficients array length = k
            List<BigInteger> coeffs = multiplyOutPolynomial(used);
            System.out.println("\nPolynomial coefficients (from highest to lowest degree):");
            for (int i = coeffs.size() - 1; i >= 0; i--) {
                System.out.println("x^" + i + ": " + coeffs.get(i));
            }

            BigInteger constant = computeConstantTerm(used);
            System.out.println("\nConstant term using Lagrange logic: " + constant);

            // Quick verification at used roots
            System.out.println("\nVerification at used roots:");
            for (BigInteger root : used) {
                BigInteger p = evaluateAt(coeffs, root);
                System.out.println("P(" + root + ") = " + p + (p.equals(BigInteger.ZERO) ? " ✓" : " ✗"));
            }
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }
    }

    private static BigInteger evaluateAt(List<BigInteger> coeffs, BigInteger x) {
        BigInteger sum = BigInteger.ZERO;
        BigInteger xp = BigInteger.ONE;
        for (int i = 0; i < coeffs.size(); i++) {
            sum = sum.add(coeffs.get(i).multiply(xp));
            xp = xp.multiply(x);
        }
        return sum;
    }

    private static String repeat(char c, int count) {
        StringBuilder sb = new StringBuilder(count);
        for (int i = 0; i < count; i++) sb.append(c);
        return sb.toString();
    }

    private static String joinBig(List<BigInteger> list, String sep) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < list.size(); i++) {
            if (i > 0) sb.append(sep);
            sb.append(list.get(i).toString());
        }
        return sb.toString();
    }

    private static List<BigInteger> multiplyOutPolynomial(List<BigInteger> roots) {
        int n = roots.size();
        List<BigInteger> coeffs = new ArrayList<>(Collections.nCopies(n + 1, BigInteger.ZERO));
        coeffs.set(0, BigInteger.ONE); // constant for start
        for (int i = 0; i < n; i++) {
            List<BigInteger> next = new ArrayList<>(Collections.nCopies(n + 1, BigInteger.ZERO));
            for (int j = 0; j <= i; j++) {
                BigInteger c = coeffs.get(j);
                if (!c.equals(BigInteger.ZERO)) {
                    // x * c
                    next.set(j + 1, next.get(j + 1).add(c));
                    // -root * c
                    next.set(j, next.get(j).subtract(roots.get(i).multiply(c)));
                }
            }
            coeffs = next;
        }
        return coeffs;
    }

    private static BigInteger computeConstantTerm(List<BigInteger> roots) {
        BigInteger prod = BigInteger.ONE;
        for (BigInteger r : roots) {
            prod = prod.multiply(r);
        }
        // constant = (-1)^(degree) * product(roots) where degree = roots.size()
        if ((roots.size() % 2) == 1) {
            prod = prod.negate();
        }
        return prod;
    }

    private static BigInteger baseToBigInteger(String value, int base) {
        BigInteger result = BigInteger.ZERO;
        BigInteger b = BigInteger.valueOf(base);
        for (int i = 0; i < value.length(); i++) {
            char ch = value.charAt(i);
            int digit;
            if (ch >= '0' && ch <= '9') digit = ch - '0';
            else if (ch >= 'a' && ch <= 'z') digit = 10 + (ch - 'a');
            else if (ch >= 'A' && ch <= 'Z') digit = 10 + (ch - 'A');
            else throw new IllegalArgumentException("Invalid character: " + ch);
            if (digit >= base) throw new IllegalArgumentException("Digit exceeds base: " + digit + ">=" + base);
            result = result.multiply(b).add(BigInteger.valueOf(digit));
        }
        return result;
    }

    // Minimal JSON parser tailored to the given schema, without external libs
    private static TestCase parseTestCase(String path) throws IOException {
        String json = readAll(path);
        TestCase tc = new TestCase();

        // extract n and k
        tc.n = extractInt(json, "\"n\"\s*:\s*(\\d+)");
        tc.k = extractInt(json, "\"k\"\s*:\s*(\\d+)");

        // extract entries of the form "<num>": { "base": "<b>", "value": "<v>" }
        Pattern entry = Pattern.compile("\"(\\d+)\"\s*:\s*\\{\\s*\"base\"\s*:\s*\"(\\w+)\"\\s*,\\s*\"value\"\s*:\s*\"(.*?)\"\\s*}"
                , Pattern.DOTALL);
        Matcher m = entry.matcher(json);
        while (m.find()) {
            int key = Integer.parseInt(m.group(1));
            int base = Integer.parseInt(m.group(2));
            String value = m.group(3);
            tc.rootsByKey.put(key, new Root(base, value));
        }

        return tc;
    }

    private static int extractInt(String text, String regex) {
        Matcher m = Pattern.compile(regex).matcher(text);
        if (m.find()) {
            return Integer.parseInt(m.group(1));
        }
        throw new IllegalArgumentException("Failed to parse int with regex: " + regex);
    }

    private static String readAll(String path) throws IOException {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader br = new BufferedReader(new FileReader(path))) {
            String line;
            while ((line = br.readLine()) != null) {
                sb.append(line).append('\n');
            }
        }
        return sb.toString();
    }
}


