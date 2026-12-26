#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;

    for (int i = 0; i < t; i++) {
        int n;
        cin >> n;

        bool isPrime = n >= 2;
        for (int div = 2; div * div <= n; div++) {
            if (n % div == 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            cout << "prime" << "\n";
        } else {
            cout << "not prime" << "\n";
        }
    }
    return 0;
}
