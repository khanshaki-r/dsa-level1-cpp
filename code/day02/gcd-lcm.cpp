#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    int dividend = a;
    int divisor = b;
    while (dividend % divisor != 0) {
        int rem = dividend % divisor;
        dividend = divisor;
        divisor = rem;
    }
    int gcd = divisor;
    long long lcm = (long long)a * b / gcd;

    cout << gcd << "\n";
    cout << lcm << "\n";
    return 0;
}
