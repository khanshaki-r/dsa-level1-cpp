#include <iostream>
using namespace std;

int factorial(int n) {
    int fact = 1;
    for (int i = 1; i <= n; i++) {
        fact = fact * i;
    }
    return fact;
}

int nCr(int n, int r) {
    int nFact = factorial(n);
    int rFact = factorial(r);
    int nmrFact = factorial(n - r);
    return nFact / (rFact * nmrFact);
}

int main() {
    int n, r;
    cin >> n >> r;
    int ans = nCr(n, r);
    cout << ans << "\n";
    return 0;
}
